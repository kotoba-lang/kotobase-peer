// The checks of the .cljk / .kotoba sources of this repository, run by .awai/ci.json (AWAI-4466). No JVM.
//   node .awai/cljk-checks.mts lint
//   node .awai/cljk-checks.mts test --kotoba <checkout> [--with <source directory>]... [--not <namespace>=<reason>]...
//   node .awai/cljk-checks.mts main <namespace> --kotoba <checkout> [--with <source directory>]...
// The Kotoba libraries come from the checkout that the install phase fetches at the commit deps.edn pins.
// kbb finds namespaces in .cljk files only and clj-kondo reads .clj and .cljc files only, so both read a copy
// in the temporary directory with the name they need. The sources themselves are not changed.
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, renameSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { kotoba: { type: "string" }, with: { type: "string", multiple: true, default: [] }, not: { type: "string", multiple: true, default: [] } },
});
const work = mkdtempSync(join(tmpdir(), "cljk-checks-"));
const files = (dir: string) => (readdirSync(dir, { recursive: true }) as string[]).sort();

function copy(dir: string, to: string, extension: (path: string) => string): string {
  cpSync(dir, to, { recursive: true });
  for (const f of files(to)) if (/\.(?:cljk|kotoba)$/.test(f)) renameSync(join(to, f), join(to, f.replace(/\.(?:cljk|kotoba)$/, extension(`${dir}/${f}`))));
  return to;
}

function run(command: string, args: string[]): never {
  const r = spawnSync(command, args, { stdio: "inherit", env: { ...process.env, KBB_NO_STDLIB: "1" } });
  if (r.error) console.error(r.error.message);
  process.exit(r.status ?? 1);
}

/** Runs one file on kbb with the sources, the tests, the --with directories and every Kotoba library in reach. */
function kbb(code: string, sources: string[]): never {
  const lib = resolve(values.kotoba ?? "", "lib");
  const libs = readdirSync(lib).map((d) => join(lib, d, "src")).filter((d) => existsSync(d));
  const file = join(work, "run.cljk");
  writeFileSync(file, code);
  run("kbb", ["--backend", "sci", "--classpath", [...sources, ...libs].join(":"), file]);
}

const [command, name] = positionals;
if (command === "lint") {
  const origins = existsSync("cljk-origin.edn") ? readFileSync("cljk-origin.edn", "utf8") : "";
  const was = new Map([...origins.matchAll(/"([^"]+)"\s+"(\.clj[cs]?)"/g)].map((m) => [m[1]!, m[2]!]));
  const dirs = ["src", "test"].map((d) => copy(d, join(work, d), (path) => was.get(path) ?? ".cljc"));
  if (!dirs.some((d) => files(d).some((f) => /\.clj[cs]?$/.test(f)))) throw new Error("no source to lint");
  run("clj-kondo", ["--lint", ...dirs, "--fail-level", "error"]);
}
const sources = ["src", "test", ...values.with].map((dir, i) => copy(dir, join(work, String(i)), () => ".cljk"));
if (command === "main" && name) kbb(`(ns cljk-main (:require [${name} :as main]))\n(main/-main)\n`, sources);
if (command !== "test") throw new Error("lint, test or main <namespace>");

const found = files(sources[1]!).filter((f) => /_test\.cljk$/.test(f)).map((f) => {
  const ns = /^\(ns\s+([^\s()]+)/m.exec(readFileSync(join(sources[1]!, f), "utf8"))?.[1];
  if (!ns) throw new Error(`test/${f} has no ns form`);
  return ns;
});
const not = new Map(values.not.map((s) => [s.slice(0, s.indexOf("=")), s.slice(s.indexOf("=") + 1)] as const));
for (const [ns, reason] of not) {
  if (!found.includes(ns)) throw new Error(`--not ${ns}: there is no such test namespace`);
  console.log(`not run here: ${ns} (${reason})`);
}
const names = found.filter((n) => !not.has(n));
if (names.length === 0) throw new Error("no test namespace to run");
kbb(`(ns cljk-tests (:require [cljs.test]))
(defmethod cljs.test/report [:cljs.test/default :end-run-tests] [m]
  (println (str "kbb: ${names.length} of ${found.length} namespaces, " (:test m) " tests, " (:pass m) " passed, " (:fail m) " failed, " (:error m) " errors"))
  (.exit js/process (if (and (cljs.test/successful? m) (pos? (:test m))) 0 1)))
${names.map((n) => `(require '${n})`).join("\n")}
(cljs.test/run-tests ${names.map((n) => `'${n}`).join(" ")})
`, sources);

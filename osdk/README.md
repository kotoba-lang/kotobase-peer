<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# kotoba-lang/kotobase-peer — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.kotoba-lang-kotobase-peer-v1`
- **Display Name**: Kotobase Peer Ontology
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kotobasePeerOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kotobasePeerOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DatomRecord` (PK: `datomId`) — A single [e a v t] fact in the kotobase datom model, the canonical unit of assertion.
- `ArrangementIndex` (PK: `arrangementId`) — A hot 4-covering-index arrangement used for query routing and scan operations.
- `CommitChain` (PK: `chainId`) — A content-addressed, verifiable commit chain persisted as tag-42 IPLD links.
- `MaterializedView` (PK: `viewId`) — A derived projection maintained incrementally over the datom store.
- `QueryPlan` (PK: `planId`) — A resolved execution plan for a Datalog query against the arrangement.
- `ObjectStoreSegment` (PK: `segmentId`) — A content-addressed segment in the object store backing the commit chain.

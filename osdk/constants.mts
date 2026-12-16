export const REPO_FULL_NAME = "kotoba-lang/kotobase-peer" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.kotoba-lang-kotobase-peer-v1" as const;
export const ONTOLOGY_NAMESPACE = "kotoba.lang.kotobasepeerontology" as const;
export const ONTOLOGY_API_NAME = "kotobaLangKotobasePeer" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kotobase Peer Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the kotobase-peer embedded Datomic-style library covering datoms, arrangement indexes, content-addressed commit chains, and materialized views." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kotobasePeerOntologyToRepositoryAnchor",
    "fromObject": "DatomRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kotobasePeerOntologyToCanonicalParent",
    "fromObject": "DatomRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/kotobase-peer-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DatomRecord": "datomId",
  "ArrangementIndex": "arrangementId",
  "CommitChain": "chainId",
  "MaterializedView": "viewId",
  "QueryPlan": "planId",
  "ObjectStoreSegment": "segmentId"
} as const;
export const ACTION_BINDINGS = {
  "transact-datom": {
    "objectType": "DatomRecord",
    "primaryKey": "datomId"
  },
  "compact-arrangement": {
    "objectType": "ArrangementIndex",
    "primaryKey": "arrangementId"
  },
  "refresh-materialized-view": {
    "objectType": "MaterializedView",
    "primaryKey": "viewId"
  },
  "invalidate-query-plan-cache": {
    "objectType": "QueryPlan",
    "primaryKey": "planId"
  },
  "garbage-collect-segment": {
    "objectType": "ObjectStoreSegment",
    "primaryKey": "segmentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

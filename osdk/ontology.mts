import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDatomRecord = defineObject({
  apiName: "DatomRecord",
  displayName: "Datom",
  pluralDisplayName: "Datoms",
  description: "A single [e a v t] fact in the kotobase datom model, the canonical unit of assertion.",
  primaryKeyPropertyApiName: "datomId",
  titlePropertyApiName: "datomId",
  implementsInterfaces: interfaceMapping,
  properties: {
    datomId: str(),
    entityId: str(),
    attribute: str(),
    value: str(),
    txTime: int(),
    isRetracted: bool(),
    chainId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArrangementIndex = defineObject({
  apiName: "ArrangementIndex",
  displayName: "Arrangement",
  pluralDisplayName: "Arrangements",
  description: "A hot 4-covering-index arrangement used for query routing and scan operations.",
  primaryKeyPropertyApiName: "arrangementId",
  titlePropertyApiName: "arrangementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    arrangementId: str(),
    indexType: str(),
    segmentCount: int(),
    totalEntries: int(),
    lastCompaction: ts(),
    isCompactionPending: bool(),
    datomId: str(),
    planId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommitChain = defineObject({
  apiName: "CommitChain",
  displayName: "Commit Chain",
  pluralDisplayName: "Commit Chains",
  description: "A content-addressed, verifiable commit chain persisted as tag-42 IPLD links.",
  primaryKeyPropertyApiName: "chainId",
  titlePropertyApiName: "chainId",
  implementsInterfaces: interfaceMapping,
  properties: {
    chainId: str(),
    headCid: str(),
    prevCid: str(),
    commitCount: int(),
    snapshotRoot: str(),
    indexRoot: str(),
    lastCommitTime: ts(),
    viewId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterializedView = defineObject({
  apiName: "MaterializedView",
  displayName: "Materialized View",
  pluralDisplayName: "Materialized Views",
  description: "A derived projection maintained incrementally over the datom store.",
  primaryKeyPropertyApiName: "viewId",
  titlePropertyApiName: "viewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    viewId: str(),
    viewName: str(),
    sourceChainId: str(),
    deltaCount: int(),
    isStale: bool(),
    lastRefreshTime: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQueryPlan = defineObject({
  apiName: "QueryPlan",
  displayName: "Query Plan",
  pluralDisplayName: "Query Plans",
  description: "A resolved execution plan for a Datalog query against the arrangement.",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    queryText: str(),
    estimatedCost: dbl(),
    isCached: bool(),
    scanSourceCount: int(),
    joinStrategy: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objObjectStoreSegment = defineObject({
  apiName: "ObjectStoreSegment",
  displayName: "Object Store Segment",
  pluralDisplayName: "Object Store Segments",
  description: "A content-addressed segment in the object store backing the commit chain.",
  primaryKeyPropertyApiName: "segmentId",
  titlePropertyApiName: "segmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    segmentId: str(),
    byteSize: int(),
    entryCount: int(),
    isOrphaned: bool(),
    createdTime: ts(),
    gcEligibleTime: ts(),
    chainId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDatomBelongsToArrangement = defineLink({
  apiName: "datomBelongsToArrangement",
  one: {
    object: objDatomRecord,
    metadata: {
      apiName: "arrangements",
      displayName: "arrangements",
      pluralDisplayName: "arrangements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArrangementIndex,
    metadata: {
      apiName: "datoms",
      displayName: "datoms",
      pluralDisplayName: "datoms",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "datomId",
});

export const linkCommitChainContainsDatom = defineLink({
  apiName: "commitChainContainsDatom",
  one: {
    object: objCommitChain,
    metadata: {
      apiName: "datoms",
      displayName: "datoms",
      pluralDisplayName: "datoms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomRecord,
    metadata: {
      apiName: "commitChains",
      displayName: "commitChains",
      pluralDisplayName: "commitChains",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "chainId",
});

export const linkMaterializedViewDerivedFromChain = defineLink({
  apiName: "materializedViewDerivedFromChain",
  one: {
    object: objMaterializedView,
    metadata: {
      apiName: "sourceChains",
      displayName: "sourceChains",
      pluralDisplayName: "sourceChains",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommitChain,
    metadata: {
      apiName: "derivedViews",
      displayName: "derivedViews",
      pluralDisplayName: "derivedViews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "viewId",
});

export const linkQueryPlanUsesArrangement = defineLink({
  apiName: "queryPlanUsesArrangement",
  one: {
    object: objQueryPlan,
    metadata: {
      apiName: "arrangements",
      displayName: "arrangements",
      pluralDisplayName: "arrangements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArrangementIndex,
    metadata: {
      apiName: "queryPlans",
      displayName: "queryPlans",
      pluralDisplayName: "queryPlans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkCommitChainStoresSegment = defineLink({
  apiName: "commitChainStoresSegment",
  one: {
    object: objCommitChain,
    metadata: {
      apiName: "segments",
      displayName: "segments",
      pluralDisplayName: "segments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objObjectStoreSegment,
    metadata: {
      apiName: "commitChains",
      displayName: "commitChains",
      pluralDisplayName: "commitChains",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "chainId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kotobasePeerOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kotobasePeerOntologyGovernedRecords",
      displayName: "kotobasePeerOntologyGovernedRecords",
      pluralDisplayName: "kotobasePeerOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kotobasePeerOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kotobasePeerOntologyDomainItems",
      displayName: "kotobasePeerOntologyDomainItems",
      pluralDisplayName: "kotobasePeerOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionTransactDatom = defineCreateObjectAction({
  objectType: objDatomRecord,
  apiName: "transact-datom",
  displayName: "Transact Datom",
  description: "Assert or retract a single datom into the store, advancing the commit chain.",
  status: "active",
  parameterConfiguration: {
    datomId: reqStr(),
    entityId: reqStr(),
    attribute: reqStr(),
    value: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompactArrangement = defineCreateObjectAction({
  objectType: objArrangementIndex,
  apiName: "compact-arrangement",
  displayName: "Compact Arrangement",
  description: "Trigger a compaction of the arrangement to merge segments and reclaim space.",
  status: "active",
  parameterConfiguration: {
    arrangementId: reqStr(),
    indexType: reqStr(),
    segmentCount: reqInt(),
    totalEntries: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshMaterializedView = defineCreateObjectAction({
  objectType: objMaterializedView,
  apiName: "refresh-materialized-view",
  displayName: "Refresh Materialized View",
  description: "Apply pending deltas to bring the materialized view up to date with the source chain.",
  status: "active",
  parameterConfiguration: {
    viewId: reqStr(),
    viewName: reqStr(),
    sourceChainId: reqStr(),
    deltaCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInvalidateQueryPlanCache = defineCreateObjectAction({
  objectType: objQueryPlan,
  apiName: "invalidate-query-plan-cache",
  displayName: "Invalidate Query Plan Cache",
  description: "Remove cached query plans to force re-planning after schema or statistics changes.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    queryText: reqStr(),
    estimatedCost: reqDbl(),
    isCached: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGarbageCollectSegment = defineCreateObjectAction({
  objectType: objObjectStoreSegment,
  apiName: "garbage-collect-segment",
  displayName: "Garbage Collect Segment",
  description: "Remove an orphaned object store segment that is no longer referenced by any commit chain.",
  status: "active",
  parameterConfiguration: {
    segmentId: reqStr(),
    byteSize: reqInt(),
    entryCount: reqInt(),
    isOrphaned: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

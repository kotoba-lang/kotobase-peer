import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DatomRecord } from './DatomRecord.js';
import type { MaterializedView } from './MaterializedView.js';
import type { ObjectStoreSegment } from './ObjectStoreSegment.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CommitChain {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'chainId'
    | 'commitCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'headCid'
    | 'indexRoot'
    | 'lastCommitTime'
    | 'ontologyVerificationState'
    | 'prevCid'
    | 'repositoryAnchorId'
    | 'snapshotRoot'
    | 'updatedAt'
    | 'validationDigest'
    | 'viewId';

  export interface Links {
    readonly datoms: DatomRecord.ObjectSet;
    readonly derivedViews: $SingleLinkAccessor<MaterializedView>;
    readonly segments: ObjectStoreSegment.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChainId'
     */
    readonly chainId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CommitCount'
     */
    readonly commitCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HeadCid'
     */
    readonly headCid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IndexRoot'
     */
    readonly indexRoot: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastCommitTime'
     */
    readonly lastCommitTime: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrevCid'
     */
    readonly prevCid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotRoot'
     */
    readonly snapshotRoot: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ViewId'
     */
    readonly viewId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CommitChain, CommitChain.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CommitChain.Props = keyof CommitChain.Props,
  > = $Osdk.Instance<CommitChain, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CommitChain.Props = keyof CommitChain.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CommitChain extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CommitChain';
  primaryKeyApiName: 'chainId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CommitChain.ObjectSet;
    props: CommitChain.Props;
    linksType: CommitChain.Links;
    strictProps: CommitChain.StrictProps;
    requiredProps: 'chainId';
    apiName: 'CommitChain';
    description: 'A content-addressed, verifiable commit chain persisted as tag-42 IPLD links.';
    displayName: 'Commit Chain';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      datoms: $ObjectMetadata.Link<DatomRecord, true>;
      derivedViews: $ObjectMetadata.Link<MaterializedView, false>;
      segments: $ObjectMetadata.Link<ObjectStoreSegment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'chainId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChainId'
       */
      chainId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommitCount'
       */
      commitCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HeadCid'
       */
      headCid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IndexRoot'
       */
      indexRoot: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastCommitTime'
       */
      lastCommitTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrevCid'
       */
      prevCid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotRoot'
       */
      snapshotRoot: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ViewId'
       */
      viewId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CommitChain';
    status: 'ACTIVE';
    titleProperty: 'chainId';
    type: 'object';
    visibility: undefined;
  };
}

export const CommitChain = {
  type: 'object',
  apiName: 'CommitChain',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'chainId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CommitChain',
  },
} satisfies CommitChain & { internalDoNotUseMetadata: { rid: string } } as CommitChain;

import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CommitChain } from './CommitChain.js';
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

export namespace ObjectStoreSegment {
  export type PropertyKeys =
    | 'byteSize'
    | 'canonicalTargetId'
    | 'chainId'
    | 'createdAt'
    | 'createdTime'
    | 'egressPermitted'
    | 'entryCount'
    | 'executionMode'
    | 'gcEligibleTime'
    | 'governanceStatus'
    | 'isOrphaned'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'segmentId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly commitChains: $SingleLinkAccessor<CommitChain>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ByteSize'
     */
    readonly byteSize: $PropType['integer'] | undefined;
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
    readonly chainId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedTime'
     */
    readonly createdTime: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntryCount'
     */
    readonly entryCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GcEligibleTime'
     */
    readonly gcEligibleTime: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsOrphaned'
     */
    readonly isOrphaned: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SegmentId'
     */
    readonly segmentId: $PropType['string'];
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ObjectStoreSegment, ObjectStoreSegment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ObjectStoreSegment.Props = keyof ObjectStoreSegment.Props,
  > = $Osdk.Instance<ObjectStoreSegment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ObjectStoreSegment.Props = keyof ObjectStoreSegment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ObjectStoreSegment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ObjectStoreSegment';
  primaryKeyApiName: 'segmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ObjectStoreSegment.ObjectSet;
    props: ObjectStoreSegment.Props;
    linksType: ObjectStoreSegment.Links;
    strictProps: ObjectStoreSegment.StrictProps;
    requiredProps: 'segmentId';
    apiName: 'ObjectStoreSegment';
    description: 'A content-addressed segment in the object store backing the commit chain.';
    displayName: 'Object Store Segment';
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
      commitChains: $ObjectMetadata.Link<CommitChain, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'segmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ByteSize'
       */
      byteSize: $PropertyDef<'integer', 'nullable', 'single'>;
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
      chainId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedTime'
       */
      createdTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryCount'
       */
      entryCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GcEligibleTime'
       */
      gcEligibleTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsOrphaned'
       */
      isOrphaned: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SegmentId'
       */
      segmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    };
    rid: 'ri.ObjectStoreSegment';
    status: 'ACTIVE';
    titleProperty: 'segmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const ObjectStoreSegment = {
  type: 'object',
  apiName: 'ObjectStoreSegment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'segmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ObjectStoreSegment',
  },
} satisfies ObjectStoreSegment & { internalDoNotUseMetadata: { rid: string } } as ObjectStoreSegment;

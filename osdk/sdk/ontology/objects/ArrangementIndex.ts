import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DatomRecord } from './DatomRecord.js';
import type { QueryPlan } from './QueryPlan.js';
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

export namespace ArrangementIndex {
  export type PropertyKeys =
    | 'arrangementId'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'datomId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'indexType'
    | 'isCompactionPending'
    | 'lastCompaction'
    | 'ontologyVerificationState'
    | 'planId'
    | 'repositoryAnchorId'
    | 'segmentCount'
    | 'totalEntries'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly datoms: $SingleLinkAccessor<DatomRecord>;
    readonly queryPlans: $SingleLinkAccessor<QueryPlan>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArrangementId'
     */
    readonly arrangementId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DatomId'
     */
    readonly datomId: $PropType['string'] | undefined;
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
     *   display name: 'IndexType'
     */
    readonly indexType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCompactionPending'
     */
    readonly isCompactionPending: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastCompaction'
     */
    readonly lastCompaction: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlanId'
     */
    readonly planId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SegmentCount'
     */
    readonly segmentCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalEntries'
     */
    readonly totalEntries: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ArrangementIndex, ArrangementIndex.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ArrangementIndex.Props = keyof ArrangementIndex.Props,
  > = $Osdk.Instance<ArrangementIndex, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ArrangementIndex.Props = keyof ArrangementIndex.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ArrangementIndex extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ArrangementIndex';
  primaryKeyApiName: 'arrangementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ArrangementIndex.ObjectSet;
    props: ArrangementIndex.Props;
    linksType: ArrangementIndex.Links;
    strictProps: ArrangementIndex.StrictProps;
    requiredProps: 'arrangementId';
    apiName: 'ArrangementIndex';
    description: 'A hot 4-covering-index arrangement used for query routing and scan operations.';
    displayName: 'Arrangement';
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
      datoms: $ObjectMetadata.Link<DatomRecord, false>;
      queryPlans: $ObjectMetadata.Link<QueryPlan, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'arrangementId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArrangementId'
       */
      arrangementId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DatomId'
       */
      datomId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IndexType'
       */
      indexType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCompactionPending'
       */
      isCompactionPending: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastCompaction'
       */
      lastCompaction: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlanId'
       */
      planId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SegmentCount'
       */
      segmentCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalEntries'
       */
      totalEntries: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.ArrangementIndex';
    status: 'ACTIVE';
    titleProperty: 'arrangementId';
    type: 'object';
    visibility: undefined;
  };
}

export const ArrangementIndex = {
  type: 'object',
  apiName: 'ArrangementIndex',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'arrangementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ArrangementIndex',
  },
} satisfies ArrangementIndex & { internalDoNotUseMetadata: { rid: string } } as ArrangementIndex;

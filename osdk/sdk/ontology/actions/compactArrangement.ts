import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compactArrangement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arrangementId: {
      displayName: 'ArrangementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    datomId: {
      displayName: 'DatomId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    indexType: {
      displayName: 'IndexType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompactionPending: {
      displayName: 'IsCompactionPending';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCompaction: {
      displayName: 'LastCompaction';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    segmentCount: {
      displayName: 'SegmentCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalEntries: {
      displayName: 'TotalEntries';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Trigger a compaction of the arrangement to merge segments and reclaim space.
   */
  export interface Params {
    readonly arrangementId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datomId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly indexType: ActionParam.PrimitiveType<'string'>;

    readonly isCompactionPending?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCompaction?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly planId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly segmentCount: ActionParam.PrimitiveType<'integer'>;

    readonly totalEntries: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a compaction of the arrangement to merge segments and reclaim space.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compactArrangement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compactArrangement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a compaction of the arrangement to merge segments and reclaim space.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} arrangementId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [datomId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} indexType
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompactionPending]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCompaction]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [planId]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} segmentCount
 * @param {ActionParam.PrimitiveType<"integer">} totalEntries
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface compactArrangement extends ActionDefinition<compactArrangement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compactArrangement';
    description: 'Trigger a compaction of the arrangement to merge segments and reclaim space.';
    displayName: 'Compact Arrangement';
    modifiedEntities: {
      ArrangementIndex: {
        created: true;
        modified: false;
      };
    };
    parameters: compactArrangement.ParamsDefinition;
    rid: 'ri.action.compact-arrangement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compact-arrangement';

    signatures: compactArrangement.Signatures;
  };
  apiName: 'compactArrangement';
  type: 'action';
  unsanitizedApiName: 'compact-arrangement';
  osdkMetadata: typeof $osdkMetadata;
}

export const compactArrangement: compactArrangement = {
  apiName: 'compactArrangement',
  type: 'action',
  unsanitizedApiName: 'compact-arrangement',
  osdkMetadata: $osdkMetadata,
};

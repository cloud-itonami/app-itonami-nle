import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rejectHdrProject {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    configOwnership: {
      displayName: 'ConfigOwnership';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    inputSpace: {
      displayName: 'InputSpace';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    matrix: {
      displayName: 'Matrix';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    outputPrimaries: {
      displayName: 'OutputPrimaries';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    range: {
      displayName: 'Range';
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
    transferFunction: {
      displayName: 'TransferFunction';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Rejects an HDR project when PQ/HLG transfer lacks bounded mastering luminance, MaxCLL, or MaxFALL metadata.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly configOwnership: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inputSpace: ActionParam.PrimitiveType<'string'>;

    readonly matrix?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly outputPrimaries: ActionParam.PrimitiveType<'string'>;

    readonly range?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly transferFunction?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Rejects an HDR project when PQ/HLG transfer lacks bounded mastering luminance, MaxCLL, or MaxFALL metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rejectHdrProject.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rejectHdrProject.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Rejects an HDR project when PQ/HLG transfer lacks bounded mastering luminance, MaxCLL, or MaxFALL metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} configOwnership
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inputSpace
 * @param {ActionParam.PrimitiveType<"string">} [matrix]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} outputPrimaries
 * @param {ActionParam.PrimitiveType<"string">} [range]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [transferFunction]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rejectHdrProject extends ActionDefinition<rejectHdrProject.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rejectHdrProject';
    description: 'Rejects an HDR project when PQ/HLG transfer lacks bounded mastering luminance, MaxCLL, or MaxFALL metadata.';
    displayName: 'Reject HDR Project';
    modifiedEntities: {
      HdrProject: {
        created: true;
        modified: false;
      };
    };
    parameters: rejectHdrProject.ParamsDefinition;
    rid: 'ri.action.reject-hdr-project';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reject-hdr-project';

    signatures: rejectHdrProject.Signatures;
  };
  apiName: 'rejectHdrProject';
  type: 'action';
  unsanitizedApiName: 'reject-hdr-project';
  osdkMetadata: typeof $osdkMetadata;
}

export const rejectHdrProject: rejectHdrProject = {
  apiName: 'rejectHdrProject',
  type: 'action',
  unsanitizedApiName: 'reject-hdr-project',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitSplineEdit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bezierPath: {
      displayName: 'BezierPath';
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
    handleEndX: {
      displayName: 'HandleEndX';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    handleEndY: {
      displayName: 'HandleEndY';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    handleStartX: {
      displayName: 'HandleStartX';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    handleStartY: {
      displayName: 'HandleStartY';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isEdited: {
      displayName: 'IsEdited';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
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
   * Commits a pointer-driven spline edit by selecting the nearest control handle and mapping canvas coordinates into bounded values.
   */
  export interface Params {
    readonly bezierPath: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handleEndX?: ActionParam.PrimitiveType<'double'> | null;

    readonly handleEndY?: ActionParam.PrimitiveType<'double'> | null;

    readonly handleStartX: ActionParam.PrimitiveType<'double'>;

    readonly handleStartY: ActionParam.PrimitiveType<'double'>;

    readonly isEdited?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Commits a pointer-driven spline edit by selecting the nearest control handle and mapping canvas coordinates into bounded values.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitSplineEdit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitSplineEdit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Commits a pointer-driven spline edit by selecting the nearest control handle and mapping canvas coordinates into bounded values.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bezierPath
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [handleEndX]
 * @param {ActionParam.PrimitiveType<"double">} [handleEndY]
 * @param {ActionParam.PrimitiveType<"double">} handleStartX
 * @param {ActionParam.PrimitiveType<"double">} handleStartY
 * @param {ActionParam.PrimitiveType<"boolean">} [isEdited]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitSplineEdit extends ActionDefinition<commitSplineEdit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitSplineEdit';
    description: 'Commits a pointer-driven spline edit by selecting the nearest control handle and mapping canvas coordinates into bounded values.';
    displayName: 'Commit Spline Edit';
    modifiedEntities: {
      SplineInterval: {
        created: true;
        modified: false;
      };
    };
    parameters: commitSplineEdit.ParamsDefinition;
    rid: 'ri.action.commit-spline-edit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-spline-edit';

    signatures: commitSplineEdit.Signatures;
  };
  apiName: 'commitSplineEdit';
  type: 'action';
  unsanitizedApiName: 'commit-spline-edit';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitSplineEdit: commitSplineEdit = {
  apiName: 'commitSplineEdit',
  type: 'action',
  unsanitizedApiName: 'commit-spline-edit',
  osdkMetadata: $osdkMetadata,
};

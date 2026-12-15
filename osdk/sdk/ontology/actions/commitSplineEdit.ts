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
    handle1X: {
      displayName: 'Handle1X';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    handle1Y: {
      displayName: 'Handle1Y';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    handle2X: {
      displayName: 'Handle2X';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    handle2Y: {
      displayName: 'Handle2Y';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    lastEditedAt: {
      displayName: 'LastEditedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    x1Bounded: {
      displayName: 'X1Bounded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Commits a pointer-driven handle edit, mapping canvas coordinates into bounded timing/value coordinates while preserving x1 <= x2.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handle1X: ActionParam.PrimitiveType<'double'>;

    readonly handle1Y: ActionParam.PrimitiveType<'double'>;

    readonly handle2X: ActionParam.PrimitiveType<'double'>;

    readonly handle2Y?: ActionParam.PrimitiveType<'double'> | null;

    readonly lastEditedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly x1Bounded?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Commits a pointer-driven handle edit, mapping canvas coordinates into bounded timing/value coordinates while preserving x1 <= x2.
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
 * Commits a pointer-driven handle edit, mapping canvas coordinates into bounded timing/value coordinates while preserving x1 <= x2.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} handle1X
 * @param {ActionParam.PrimitiveType<"double">} handle1Y
 * @param {ActionParam.PrimitiveType<"double">} handle2X
 * @param {ActionParam.PrimitiveType<"double">} [handle2Y]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEditedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [x1Bounded]
 */
export interface commitSplineEdit extends ActionDefinition<commitSplineEdit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitSplineEdit';
    description: 'Commits a pointer-driven handle edit, mapping canvas coordinates into bounded timing/value coordinates while preserving x1 <= x2.';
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

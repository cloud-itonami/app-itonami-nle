import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateImfPackage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    compositionRef: {
      displayName: 'CompositionRef';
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
    editRate: {
      displayName: 'EditRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    integrityValidated: {
      displayName: 'IntegrityValidated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validatedAt: {
      displayName: 'ValidatedAt';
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
   * Runs edit rate, asset identity, SHA-256 integrity declaration, and composition reference checks on an IMF package.
   */
  export interface Params {
    readonly compositionRef: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly editRate: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly integrityValidated: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs edit rate, asset identity, SHA-256 integrity declaration, and composition reference checks on an IMF package.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateImfPackage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateImfPackage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs edit rate, asset identity, SHA-256 integrity declaration, and composition reference checks on an IMF package.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} compositionRef
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} editRate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} integrityValidated
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [validatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateImfPackage extends ActionDefinition<validateImfPackage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateImfPackage';
    description: 'Runs edit rate, asset identity, SHA-256 integrity declaration, and composition reference checks on an IMF package.';
    displayName: 'Validate IMF Package';
    modifiedEntities: {
      ImfPackage: {
        created: true;
        modified: false;
      };
    };
    parameters: validateImfPackage.ParamsDefinition;
    rid: 'ri.action.validate-imf-package';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-imf-package';

    signatures: validateImfPackage.Signatures;
  };
  apiName: 'validateImfPackage';
  type: 'action';
  unsanitizedApiName: 'validate-imf-package';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateImfPackage: validateImfPackage = {
  apiName: 'validateImfPackage',
  type: 'action',
  unsanitizedApiName: 'validate-imf-package',
  osdkMetadata: $osdkMetadata,
};

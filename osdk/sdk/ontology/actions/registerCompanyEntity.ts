import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCompanyEntity {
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
    entityName: {
      displayName: 'EntityName';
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
    fiacId: {
      displayName: 'FiacId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incorporationDate: {
      displayName: 'IncorporationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registeredCapitalVt: {
      displayName: 'RegisteredCapitalVt';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    registrationId: {
      displayName: 'RegistrationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationType: {
      displayName: 'RegistrationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tenderId: {
      displayName: 'TenderId';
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
   * Creates or updates a company registration record on the VFSC dual-role registry platform, validating registration type against Companies Act No. 25 of 2012 or International Compani
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fiacId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incorporationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registeredCapitalVt?: ActionParam.PrimitiveType<'double'> | null;

    readonly registrationId: ActionParam.PrimitiveType<'string'>;

    readonly registrationType: ActionParam.PrimitiveType<'string'>;

    readonly tenderId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a company registration record on the VFSC dual-role registry platform, validating registration type against Companies Act No. 25 of 2012 or International Compani
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCompanyEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCompanyEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a company registration record on the VFSC dual-role registry platform, validating registration type against Companies Act No. 25 of 2012 or International Compani
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [fiacId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} incorporationDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"double">} [registeredCapitalVt]
 * @param {ActionParam.PrimitiveType<"string">} registrationId
 * @param {ActionParam.PrimitiveType<"string">} registrationType
 * @param {ActionParam.PrimitiveType<"string">} [tenderId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCompanyEntity extends ActionDefinition<registerCompanyEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCompanyEntity';
    description: 'Creates or updates a company registration record on the VFSC dual-role registry platform, validating registration type against Companies Act No. 25 of 2012 or International Compani';
    displayName: 'Register Company Entity';
    modifiedEntities: {
      CompanyRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCompanyEntity.ParamsDefinition;
    rid: 'ri.action.register-company-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-company-entity';

    signatures: registerCompanyEntity.Signatures;
  };
  apiName: 'registerCompanyEntity';
  type: 'action';
  unsanitizedApiName: 'register-company-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCompanyEntity: registerCompanyEntity = {
  apiName: 'registerCompanyEntity',
  type: 'action',
  unsanitizedApiName: 'register-company-entity',
  osdkMetadata: $osdkMetadata,
};

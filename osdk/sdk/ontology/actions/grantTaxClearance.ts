import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantTaxClearance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificateId: {
      displayName: 'CertificateId';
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
    isCleared: {
      displayName: 'IsCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedDate: {
      displayName: 'IssuedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    outstandingBalanceVt: {
      displayName: 'OutstandingBalanceVt';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    registrationId: {
      displayName: 'RegistrationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    taxpayerId: {
      displayName: 'TaxpayerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxPeriod: {
      displayName: 'TaxPeriod';
      multiplicity: false;
      nullable: false;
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
   * Issues a tax clearance certificate under Tax Administration Act No. 37 of 2018 (s.51) after verifying outstanding balances and filing compliance.
   */
  export interface Params {
    readonly certificateId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly outstandingBalanceVt: ActionParam.PrimitiveType<'double'>;

    readonly registrationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly taxpayerId: ActionParam.PrimitiveType<'string'>;

    readonly taxPeriod: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a tax clearance certificate under Tax Administration Act No. 37 of 2018 (s.51) after verifying outstanding balances and filing compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantTaxClearance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantTaxClearance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a tax clearance certificate under Tax Administration Act No. 37 of 2018 (s.51) after verifying outstanding balances and filing compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} certificateId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCleared]
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedDate]
 * @param {ActionParam.PrimitiveType<"double">} outstandingBalanceVt
 * @param {ActionParam.PrimitiveType<"string">} [registrationId]
 * @param {ActionParam.PrimitiveType<"string">} taxpayerId
 * @param {ActionParam.PrimitiveType<"string">} taxPeriod
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface grantTaxClearance extends ActionDefinition<grantTaxClearance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantTaxClearance';
    description: 'Issues a tax clearance certificate under Tax Administration Act No. 37 of 2018 (s.51) after verifying outstanding balances and filing compliance.';
    displayName: 'Grant Tax Clearance';
    modifiedEntities: {
      TaxClearanceCertificate: {
        created: true;
        modified: false;
      };
    };
    parameters: grantTaxClearance.ParamsDefinition;
    rid: 'ri.action.grant-tax-clearance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-tax-clearance';

    signatures: grantTaxClearance.Signatures;
  };
  apiName: 'grantTaxClearance';
  type: 'action';
  unsanitizedApiName: 'grant-tax-clearance';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantTaxClearance: grantTaxClearance = {
  apiName: 'grantTaxClearance',
  type: 'action',
  unsanitizedApiName: 'grant-tax-clearance',
  osdkMetadata: $osdkMetadata,
};

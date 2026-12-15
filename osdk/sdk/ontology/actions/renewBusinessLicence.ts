import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renewBusinessLicence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualFeeVt: {
      displayName: 'AnnualFeeVt';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    businessActivity: {
      displayName: 'BusinessActivity';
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
    issueDate: {
      displayName: 'IssueDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    licenceClass: {
      displayName: 'LicenceClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    licenceId: {
      displayName: 'LicenceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationId: {
      displayName: 'RegistrationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    renewalDate: {
      displayName: 'RenewalDate';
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
  };

  /**
   * Renews an existing business licence under the Business Licence Act [CAP 249] 2006, recalculating the annual fee and updating the renewal date.
   */
  export interface Params {
    readonly annualFeeVt: ActionParam.PrimitiveType<'double'>;

    readonly businessActivity: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issueDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly licenceClass: ActionParam.PrimitiveType<'string'>;

    readonly licenceId: ActionParam.PrimitiveType<'string'>;

    readonly registrationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly renewalDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Renews an existing business licence under the Business Licence Act [CAP 249] 2006, recalculating the annual fee and updating the renewal date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renewBusinessLicence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renewBusinessLicence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Renews an existing business licence under the Business Licence Act [CAP 249] 2006, recalculating the annual fee and updating the renewal date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} annualFeeVt
 * @param {ActionParam.PrimitiveType<"string">} businessActivity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issueDate]
 * @param {ActionParam.PrimitiveType<"string">} licenceClass
 * @param {ActionParam.PrimitiveType<"string">} licenceId
 * @param {ActionParam.PrimitiveType<"string">} [registrationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [renewalDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renewBusinessLicence extends ActionDefinition<renewBusinessLicence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renewBusinessLicence';
    description: 'Renews an existing business licence under the Business Licence Act [CAP 249] 2006, recalculating the annual fee and updating the renewal date.';
    displayName: 'Renew Business Licence';
    modifiedEntities: {
      BusinessLicence: {
        created: true;
        modified: false;
      };
    };
    parameters: renewBusinessLicence.ParamsDefinition;
    rid: 'ri.action.renew-business-licence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'renew-business-licence';

    signatures: renewBusinessLicence.Signatures;
  };
  apiName: 'renewBusinessLicence';
  type: 'action';
  unsanitizedApiName: 'renew-business-licence';
  osdkMetadata: typeof $osdkMetadata;
}

export const renewBusinessLicence: renewBusinessLicence = {
  apiName: 'renewBusinessLicence',
  type: 'action',
  unsanitizedApiName: 'renew-business-licence',
  osdkMetadata: $osdkMetadata,
};

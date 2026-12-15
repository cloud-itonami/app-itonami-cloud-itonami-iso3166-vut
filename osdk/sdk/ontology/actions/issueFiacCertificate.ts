import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueFiacCertificate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalDate: {
      displayName: 'ApprovalDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    fiacId: {
      displayName: 'FiacId';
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
    investmentSector: {
      displayName: 'InvestmentSector';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    investmentValueVt: {
      displayName: 'InvestmentValueVt';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    investorCountry: {
      displayName: 'InvestorCountry';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    investorName: {
      displayName: 'InvestorName';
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
   * Issues a Foreign Investment Approval Certificate under the Foreign Investment Act, 2019 (Act No. 25 of 2019), validating investor eligibility and sector restrictions.
   */
  export interface Params {
    readonly approvalDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly fiacId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly investmentSector: ActionParam.PrimitiveType<'string'>;

    readonly investmentValueVt?: ActionParam.PrimitiveType<'double'> | null;

    readonly investorCountry: ActionParam.PrimitiveType<'string'>;

    readonly investorName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a Foreign Investment Approval Certificate under the Foreign Investment Act, 2019 (Act No. 25 of 2019), validating investor eligibility and sector restrictions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueFiacCertificate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueFiacCertificate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a Foreign Investment Approval Certificate under the Foreign Investment Act, 2019 (Act No. 25 of 2019), validating investor eligibility and sector restrictions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [approvalDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryDate]
 * @param {ActionParam.PrimitiveType<"string">} fiacId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} investmentSector
 * @param {ActionParam.PrimitiveType<"double">} [investmentValueVt]
 * @param {ActionParam.PrimitiveType<"string">} investorCountry
 * @param {ActionParam.PrimitiveType<"string">} investorName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueFiacCertificate extends ActionDefinition<issueFiacCertificate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueFiacCertificate';
    description: 'Issues a Foreign Investment Approval Certificate under the Foreign Investment Act, 2019 (Act No. 25 of 2019), validating investor eligibility and sector restrictions.';
    displayName: 'Issue FIAC Certificate';
    modifiedEntities: {
      ForeignInvestmentApproval: {
        created: true;
        modified: false;
      };
    };
    parameters: issueFiacCertificate.ParamsDefinition;
    rid: 'ri.action.issue-fiac-certificate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-fiac-certificate';

    signatures: issueFiacCertificate.Signatures;
  };
  apiName: 'issueFiacCertificate';
  type: 'action';
  unsanitizedApiName: 'issue-fiac-certificate';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueFiacCertificate: issueFiacCertificate = {
  apiName: 'issueFiacCertificate',
  type: 'action',
  unsanitizedApiName: 'issue-fiac-certificate',
  osdkMetadata: $osdkMetadata,
};

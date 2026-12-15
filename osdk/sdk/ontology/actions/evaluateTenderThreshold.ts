import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateTenderThreshold {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    closingDate: {
      displayName: 'ClosingDate';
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
    estimatedValueVt: {
      displayName: 'EstimatedValueVt';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    provisionId: {
      displayName: 'ProvisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    routingTrack: {
      displayName: 'RoutingTrack';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tenderId: {
      displayName: 'TenderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tenderTitle: {
      displayName: 'TenderTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    thresholdExceeded: {
      displayName: 'ThresholdExceeded';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Evaluates whether a procurement tender's estimated value exceeds the VT 10,000,000 threshold and sets the routing track accordingly (DIRECT vs BOARD) per s.3(4) and s.3(2)/s.11A(1)
   */
  export interface Params {
    readonly closingDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedValueVt: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly provisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly publicationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly routingTrack?: ActionParam.PrimitiveType<'string'> | null;

    readonly tenderId: ActionParam.PrimitiveType<'string'>;

    readonly tenderTitle: ActionParam.PrimitiveType<'string'>;

    readonly thresholdExceeded: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates whether a procurement tender's estimated value exceeds the VT 10,000,000 threshold and sets the routing track accordingly (DIRECT vs BOARD) per s.3(4) and s.3(2)/s.11A(1)
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateTenderThreshold.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateTenderThreshold.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates whether a procurement tender's estimated value exceeds the VT 10,000,000 threshold and sets the routing track accordingly (DIRECT vs BOARD) per s.3(4) and s.3(2)/s.11A(1)
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [closingDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} estimatedValueVt
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [provisionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [publicationDate]
 * @param {ActionParam.PrimitiveType<"string">} [routingTrack]
 * @param {ActionParam.PrimitiveType<"string">} tenderId
 * @param {ActionParam.PrimitiveType<"string">} tenderTitle
 * @param {ActionParam.PrimitiveType<"boolean">} thresholdExceeded
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateTenderThreshold extends ActionDefinition<evaluateTenderThreshold.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateTenderThreshold';
    description: "Evaluates whether a procurement tender's estimated value exceeds the VT 10,000,000 threshold and sets the routing track accordingly (DIRECT vs BOARD) per s.3(4) and s.3(2)/s.11A(1)";
    displayName: 'Evaluate Tender Threshold';
    modifiedEntities: {
      ProcurementTender: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateTenderThreshold.ParamsDefinition;
    rid: 'ri.action.evaluate-tender-threshold';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-tender-threshold';

    signatures: evaluateTenderThreshold.Signatures;
  };
  apiName: 'evaluateTenderThreshold';
  type: 'action';
  unsanitizedApiName: 'evaluate-tender-threshold';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateTenderThreshold: evaluateTenderThreshold = {
  apiName: 'evaluateTenderThreshold',
  type: 'action',
  unsanitizedApiName: 'evaluate-tender-threshold',
  osdkMetadata: $osdkMetadata,
};

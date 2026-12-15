import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace catalogueStatuteProvision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actName: {
      displayName: 'ActName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    chapterNumber: {
      displayName: 'ChapterNumber';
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
    isAmended: {
      displayName: 'IsAmended';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    provisionId: {
      displayName: 'ProvisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provisionText: {
      displayName: 'ProvisionText';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sectionReference: {
      displayName: 'SectionReference';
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
   * Adds or updates a discrete statutory provision in the statute facts catalogue, linking it to its parent Act and chapter for governance reference.
   */
  export interface Params {
    readonly actName: ActionParam.PrimitiveType<'string'>;

    readonly chapterNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAmended?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly provisionId: ActionParam.PrimitiveType<'string'>;

    readonly provisionText?: ActionParam.PrimitiveType<'string'> | null;

    readonly sectionReference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds or updates a discrete statutory provision in the statute facts catalogue, linking it to its parent Act and chapter for governance reference.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: catalogueStatuteProvision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<catalogueStatuteProvision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds or updates a discrete statutory provision in the statute facts catalogue, linking it to its parent Act and chapter for governance reference.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actName
 * @param {ActionParam.PrimitiveType<"string">} chapterNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAmended]
 * @param {ActionParam.PrimitiveType<"string">} provisionId
 * @param {ActionParam.PrimitiveType<"string">} [provisionText]
 * @param {ActionParam.PrimitiveType<"string">} sectionReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface catalogueStatuteProvision extends ActionDefinition<catalogueStatuteProvision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'catalogueStatuteProvision';
    description: 'Adds or updates a discrete statutory provision in the statute facts catalogue, linking it to its parent Act and chapter for governance reference.';
    displayName: 'Catalogue Statute Provision';
    modifiedEntities: {
      StatuteProvision: {
        created: true;
        modified: false;
      };
    };
    parameters: catalogueStatuteProvision.ParamsDefinition;
    rid: 'ri.action.catalogue-statute-provision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'catalogue-statute-provision';

    signatures: catalogueStatuteProvision.Signatures;
  };
  apiName: 'catalogueStatuteProvision';
  type: 'action';
  unsanitizedApiName: 'catalogue-statute-provision';
  osdkMetadata: typeof $osdkMetadata;
}

export const catalogueStatuteProvision: catalogueStatuteProvision = {
  apiName: 'catalogueStatuteProvision',
  type: 'action',
  unsanitizedApiName: 'catalogue-statute-provision',
  osdkMetadata: $osdkMetadata,
};

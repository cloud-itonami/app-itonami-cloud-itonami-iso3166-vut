import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CompanyRegistration } from './CompanyRegistration.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ForeignInvestmentApproval {
  export type PropertyKeys =
    | 'approvalDate'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expiryDate'
    | 'fiacId'
    | 'governanceStatus'
    | 'investmentSector'
    | 'investmentValueVt'
    | 'investorCountry'
    | 'investorName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly approvalRecords: CompanyRegistration.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApprovalDate'
     */
    readonly approvalDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpiryDate'
     */
    readonly expiryDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FiacId'
     */
    readonly fiacId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InvestmentSector'
     */
    readonly investmentSector: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InvestmentValueVt'
     */
    readonly investmentValueVt: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InvestorCountry'
     */
    readonly investorCountry: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InvestorName'
     */
    readonly investorName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ForeignInvestmentApproval, ForeignInvestmentApproval.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForeignInvestmentApproval.Props = keyof ForeignInvestmentApproval.Props,
  > = $Osdk.Instance<ForeignInvestmentApproval, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForeignInvestmentApproval.Props = keyof ForeignInvestmentApproval.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ForeignInvestmentApproval extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ForeignInvestmentApproval';
  primaryKeyApiName: 'fiacId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ForeignInvestmentApproval.ObjectSet;
    props: ForeignInvestmentApproval.Props;
    linksType: ForeignInvestmentApproval.Links;
    strictProps: ForeignInvestmentApproval.StrictProps;
    requiredProps: 'fiacId';
    apiName: 'ForeignInvestmentApproval';
    description: 'A Foreign Investment Approval Certificate (FIAC) issued by VIPA under the Foreign Investment Act, 2019 (Act No. 25 of 2019).';
    displayName: 'Foreign Investment Approval';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      approvalRecords: $ObjectMetadata.Link<CompanyRegistration, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'fiacId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApprovalDate'
       */
      approvalDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpiryDate'
       */
      expiryDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FiacId'
       */
      fiacId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InvestmentSector'
       */
      investmentSector: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InvestmentValueVt'
       */
      investmentValueVt: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InvestorCountry'
       */
      investorCountry: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InvestorName'
       */
      investorName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ForeignInvestmentApproval';
    status: 'ACTIVE';
    titleProperty: 'fiacId';
    type: 'object';
    visibility: undefined;
  };
}

export const ForeignInvestmentApproval = {
  type: 'object',
  apiName: 'ForeignInvestmentApproval',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'fiacId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ForeignInvestmentApproval',
  },
} satisfies ForeignInvestmentApproval & { internalDoNotUseMetadata: { rid: string } } as ForeignInvestmentApproval;

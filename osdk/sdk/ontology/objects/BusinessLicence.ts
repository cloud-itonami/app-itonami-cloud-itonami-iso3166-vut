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

export namespace BusinessLicence {
  export type PropertyKeys =
    | 'annualFeeVt'
    | 'businessActivity'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'issueDate'
    | 'licenceClass'
    | 'licenceId'
    | 'registrationId'
    | 'renewalDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly licenceRecord: $SingleLinkAccessor<CompanyRegistration>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnnualFeeVt'
     */
    readonly annualFeeVt: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BusinessActivity'
     */
    readonly businessActivity: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssueDate'
     */
    readonly issueDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenceClass'
     */
    readonly licenceClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenceId'
     */
    readonly licenceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RegistrationId'
     */
    readonly registrationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RenewalDate'
     */
    readonly renewalDate: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BusinessLicence, BusinessLicence.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BusinessLicence.Props = keyof BusinessLicence.Props,
  > = $Osdk.Instance<BusinessLicence, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BusinessLicence.Props = keyof BusinessLicence.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BusinessLicence extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BusinessLicence';
  primaryKeyApiName: 'licenceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BusinessLicence.ObjectSet;
    props: BusinessLicence.Props;
    linksType: BusinessLicence.Links;
    strictProps: BusinessLicence.StrictProps;
    requiredProps: 'licenceId';
    apiName: 'BusinessLicence';
    description: 'A business licence issued under the Business Licence Act [CAP 249] 2006 by the Department of Customs and Inland Revenue.';
    displayName: 'Business Licence';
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
      licenceRecord: $ObjectMetadata.Link<CompanyRegistration, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'licenceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnnualFeeVt'
       */
      annualFeeVt: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BusinessActivity'
       */
      businessActivity: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssueDate'
       */
      issueDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenceClass'
       */
      licenceClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenceId'
       */
      licenceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationId'
       */
      registrationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RenewalDate'
       */
      renewalDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.BusinessLicence';
    status: 'ACTIVE';
    titleProperty: 'licenceId';
    type: 'object';
    visibility: undefined;
  };
}

export const BusinessLicence = {
  type: 'object',
  apiName: 'BusinessLicence',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'licenceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BusinessLicence',
  },
} satisfies BusinessLicence & { internalDoNotUseMetadata: { rid: string } } as BusinessLicence;

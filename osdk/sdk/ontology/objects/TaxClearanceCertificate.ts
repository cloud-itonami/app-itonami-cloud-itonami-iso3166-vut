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

export namespace TaxClearanceCertificate {
  export type PropertyKeys =
    | 'certificateId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCleared'
    | 'issuedDate'
    | 'outstandingBalanceVt'
    | 'registrationId'
    | 'taxpayerId'
    | 'taxPeriod'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly clearanceCertificate: $SingleLinkAccessor<CompanyRegistration>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CertificateId'
     */
    readonly certificateId: $PropType['string'];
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
     *   display name: 'IsCleared'
     */
    readonly isCleared: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuedDate'
     */
    readonly issuedDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutstandingBalanceVt'
     */
    readonly outstandingBalanceVt: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationId'
     */
    readonly registrationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaxpayerId'
     */
    readonly taxpayerId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaxPeriod'
     */
    readonly taxPeriod: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TaxClearanceCertificate, TaxClearanceCertificate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxClearanceCertificate.Props = keyof TaxClearanceCertificate.Props,
  > = $Osdk.Instance<TaxClearanceCertificate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaxClearanceCertificate.Props = keyof TaxClearanceCertificate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TaxClearanceCertificate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TaxClearanceCertificate';
  primaryKeyApiName: 'certificateId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TaxClearanceCertificate.ObjectSet;
    props: TaxClearanceCertificate.Props;
    linksType: TaxClearanceCertificate.Links;
    strictProps: TaxClearanceCertificate.StrictProps;
    requiredProps: 'certificateId';
    apiName: 'TaxClearanceCertificate';
    description: 'A tax clearance certificate issued by the Department of Customs and Inland Revenue under Tax Administration Act No. 37 of 2018 (s.51).';
    displayName: 'Tax Clearance Certificate';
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
      clearanceCertificate: $ObjectMetadata.Link<CompanyRegistration, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'certificateId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CertificateId'
       */
      certificateId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsCleared'
       */
      isCleared: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuedDate'
       */
      issuedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutstandingBalanceVt'
       */
      outstandingBalanceVt: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationId'
       */
      registrationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaxpayerId'
       */
      taxpayerId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaxPeriod'
       */
      taxPeriod: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TaxClearanceCertificate';
    status: 'ACTIVE';
    titleProperty: 'certificateId';
    type: 'object';
    visibility: undefined;
  };
}

export const TaxClearanceCertificate = {
  type: 'object',
  apiName: 'TaxClearanceCertificate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'certificateId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TaxClearanceCertificate',
  },
} satisfies TaxClearanceCertificate & { internalDoNotUseMetadata: { rid: string } } as TaxClearanceCertificate;

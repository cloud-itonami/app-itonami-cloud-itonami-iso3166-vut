import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-vut under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProcurementTender = defineObject({
  apiName: "ProcurementTender",
  displayName: "Procurement Tender",
  pluralDisplayName: "Procurement Tenders",
  description: "A public-sector procurement tender tracked under the Government Contracts and Tenders Act [CAP. 245], with value-threshold routing between Director-General direct track and Board t",
  primaryKeyPropertyApiName: "tenderId",
  titlePropertyApiName: "tenderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tenderId: str(),
    tenderTitle: str(),
    estimatedValueVt: dbl(),
    thresholdExceeded: bool(),
    routingTrack: str(),
    publicationDate: ts(),
    closingDate: ts(),
    provisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompanyRegistration = defineObject({
  apiName: "CompanyRegistration",
  displayName: "Company Registration",
  pluralDisplayName: "Company Registrations",
  description: "A company or business registration record held on the VFSC dual-role registry platform, covering both domestic (Companies Act No. 25 of 2012) and international/offshore (Internatio",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    entityName: str(),
    registrationType: str(),
    incorporationDate: ts(),
    isActive: bool(),
    registeredCapitalVt: dbl(),
    tenderId: str(),
    fiacId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objForeignInvestmentApproval = defineObject({
  apiName: "ForeignInvestmentApproval",
  displayName: "Foreign Investment Approval",
  pluralDisplayName: "Foreign Investment Approvals",
  description: "A Foreign Investment Approval Certificate (FIAC) issued by VIPA under the Foreign Investment Act, 2019 (Act No. 25 of 2019).",
  primaryKeyPropertyApiName: "fiacId",
  titlePropertyApiName: "fiacId",
  implementsInterfaces: interfaceMapping,
  properties: {
    fiacId: str(),
    investorName: str(),
    investorCountry: str(),
    investmentSector: str(),
    investmentValueVt: dbl(),
    approvalDate: ts(),
    expiryDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxClearanceCertificate = defineObject({
  apiName: "TaxClearanceCertificate",
  displayName: "Tax Clearance Certificate",
  pluralDisplayName: "Tax Clearance Certificates",
  description: "A tax clearance certificate issued by the Department of Customs and Inland Revenue under Tax Administration Act No. 37 of 2018 (s.51).",
  primaryKeyPropertyApiName: "certificateId",
  titlePropertyApiName: "certificateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    certificateId: str(),
    taxpayerId: str(),
    taxPeriod: str(),
    outstandingBalanceVt: dbl(),
    isCleared: bool(),
    issuedDate: ts(),
    registrationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBusinessLicence = defineObject({
  apiName: "BusinessLicence",
  displayName: "Business Licence",
  pluralDisplayName: "Business Licences",
  description: "A business licence issued under the Business Licence Act [CAP 249] 2006 by the Department of Customs and Inland Revenue.",
  primaryKeyPropertyApiName: "licenceId",
  titlePropertyApiName: "licenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    licenceId: str(),
    licenceClass: str(),
    businessActivity: str(),
    annualFeeVt: dbl(),
    issueDate: ts(),
    renewalDate: ts(),
    registrationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A discrete statutory provision from Vanuatu legislation catalogued in the statute facts module, used as a governance reference for compliance rules.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    actName: str(),
    chapterNumber: str(),
    sectionReference: str(),
    provisionText: str(),
    isAmended: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTenderRequiresRegistration = defineLink({
  apiName: "tenderRequiresRegistration",
  one: {
    object: objProcurementTender,
    metadata: {
      apiName: "tenderRecords",
      displayName: "tenderRecords",
      pluralDisplayName: "tenderRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompanyRegistration,
    metadata: {
      apiName: "registrationRecord",
      displayName: "registrationRecord",
      pluralDisplayName: "registrationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tenderId",
});

export const linkRegistrationRequiresTaxClearance = defineLink({
  apiName: "registrationRequiresTaxClearance",
  one: {
    object: objCompanyRegistration,
    metadata: {
      apiName: "registrationRecords",
      displayName: "registrationRecords",
      pluralDisplayName: "registrationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxClearanceCertificate,
    metadata: {
      apiName: "clearanceCertificate",
      displayName: "clearanceCertificate",
      pluralDisplayName: "clearanceCertificate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registrationId",
});

export const linkRegistrationRequiresLicence = defineLink({
  apiName: "registrationRequiresLicence",
  one: {
    object: objCompanyRegistration,
    metadata: {
      apiName: "registrationRecordsViaRegistrationRequiresLicence",
      displayName: "registrationRecordsViaRegistrationRequiresLicence",
      pluralDisplayName: "registrationRecordsViaRegistrationRequiresLicence",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBusinessLicence,
    metadata: {
      apiName: "licenceRecord",
      displayName: "licenceRecord",
      pluralDisplayName: "licenceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registrationId",
});

export const linkForeignInvestmentRequiresRegistration = defineLink({
  apiName: "foreignInvestmentRequiresRegistration",
  one: {
    object: objForeignInvestmentApproval,
    metadata: {
      apiName: "approvalRecords",
      displayName: "approvalRecords",
      pluralDisplayName: "approvalRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompanyRegistration,
    metadata: {
      apiName: "registrationRecordRef4",
      displayName: "registrationRecordRef4",
      pluralDisplayName: "registrationRecordRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "fiacId",
});

export const linkStatuteGovernsTender = defineLink({
  apiName: "statuteGovernsTender",
  one: {
    object: objStatuteProvision,
    metadata: {
      apiName: "governingProvisions",
      displayName: "governingProvisions",
      pluralDisplayName: "governingProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementTender,
    metadata: {
      apiName: "tenderRecord",
      displayName: "tenderRecord",
      pluralDisplayName: "tenderRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "provisionId",
});

export const actionEvaluateTenderThreshold = defineCreateObjectAction({
  objectType: objProcurementTender,
  apiName: "evaluate-tender-threshold",
  displayName: "Evaluate Tender Threshold",
  description: "Evaluates whether a procurement tender's estimated value exceeds the VT 10,000,000 threshold and sets the routing track accordingly (DIRECT vs BOARD) per s.3(4) and s.3(2)/s.11A(1)",
  status: "active",
  parameterConfiguration: {
    tenderId: reqStr(),
    tenderTitle: reqStr(),
    estimatedValueVt: reqDbl(),
    thresholdExceeded: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCompanyEntity = defineCreateObjectAction({
  objectType: objCompanyRegistration,
  apiName: "register-company-entity",
  displayName: "Register Company Entity",
  description: "Creates or updates a company registration record on the VFSC dual-role registry platform, validating registration type against Companies Act No. 25 of 2012 or International Compani",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    entityName: reqStr(),
    registrationType: reqStr(),
    incorporationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueFiacCertificate = defineCreateObjectAction({
  objectType: objForeignInvestmentApproval,
  apiName: "issue-fiac-certificate",
  displayName: "Issue FIAC Certificate",
  description: "Issues a Foreign Investment Approval Certificate under the Foreign Investment Act, 2019 (Act No. 25 of 2019), validating investor eligibility and sector restrictions.",
  status: "active",
  parameterConfiguration: {
    fiacId: reqStr(),
    investorName: reqStr(),
    investorCountry: reqStr(),
    investmentSector: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantTaxClearance = defineCreateObjectAction({
  objectType: objTaxClearanceCertificate,
  apiName: "grant-tax-clearance",
  displayName: "Grant Tax Clearance",
  description: "Issues a tax clearance certificate under Tax Administration Act No. 37 of 2018 (s.51) after verifying outstanding balances and filing compliance.",
  status: "active",
  parameterConfiguration: {
    certificateId: reqStr(),
    taxpayerId: reqStr(),
    taxPeriod: reqStr(),
    outstandingBalanceVt: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewBusinessLicence = defineCreateObjectAction({
  objectType: objBusinessLicence,
  apiName: "renew-business-licence",
  displayName: "Renew Business Licence",
  description: "Renews an existing business licence under the Business Licence Act [CAP 249] 2006, recalculating the annual fee and updating the renewal date.",
  status: "active",
  parameterConfiguration: {
    licenceId: reqStr(),
    licenceClass: reqStr(),
    businessActivity: reqStr(),
    annualFeeVt: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCatalogueStatuteProvision = defineCreateObjectAction({
  objectType: objStatuteProvision,
  apiName: "catalogue-statute-provision",
  displayName: "Catalogue Statute Provision",
  description: "Adds or updates a discrete statutory provision in the statute facts catalogue, linking it to its parent Act and chapter for governance reference.",
  status: "active",
  parameterConfiguration: {
    provisionId: reqStr(),
    actName: reqStr(),
    chapterNumber: reqStr(),
    sectionReference: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

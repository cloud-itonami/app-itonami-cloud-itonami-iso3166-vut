export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-vut" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.vutmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Vut" as const;
export const ONTOLOGY_DISPLAY_NAME = "Vanuatu Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Vanuatu public-sector market-entry compliance covering procurement thresholds, company registration, foreign investment approval, tax clearance, and business licensing across VFS" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/vut-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementTender": "tenderId",
  "CompanyRegistration": "registrationId",
  "ForeignInvestmentApproval": "fiacId",
  "TaxClearanceCertificate": "certificateId",
  "BusinessLicence": "licenceId",
  "StatuteProvision": "provisionId"
} as const;
export const ACTION_BINDINGS = {
  "evaluate-tender-threshold": {
    "objectType": "ProcurementTender",
    "primaryKey": "tenderId"
  },
  "register-company-entity": {
    "objectType": "CompanyRegistration",
    "primaryKey": "registrationId"
  },
  "issue-fiac-certificate": {
    "objectType": "ForeignInvestmentApproval",
    "primaryKey": "fiacId"
  },
  "grant-tax-clearance": {
    "objectType": "TaxClearanceCertificate",
    "primaryKey": "certificateId"
  },
  "renew-business-licence": {
    "objectType": "BusinessLicence",
    "primaryKey": "licenceId"
  },
  "catalogue-statute-provision": {
    "objectType": "StatuteProvision",
    "primaryKey": "provisionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-gha" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ghamarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Gha" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ghana Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Ghana's public-sector market-entry, procurement compliance, and regional-culture catalog governance under the Itonami blueprint framework." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gha-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ComplianceRegulation": "entityId",
  "MarketEntryApplication": "entityId",
  "RegionalCultureItem": "entityId",
  "GovernorPolicy": "entityId",
  "AuditLedgerEntry": "entityId",
  "PhaseTransition": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-market-entry-application": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "entityId"
  },
  "evaluate-compliance-score": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "ingest-culture-catalog-item": {
    "objectType": "RegionalCultureItem",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

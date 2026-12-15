export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8129" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-812-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.industrialcleaningops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8129" as const;
export const ONTOLOGY_DISPLAY_NAME = "Industrial Cleaning Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8129 industrial-scale building and cleaning operations covering job scheduling, crew dispatch, chemical supply coordination, and safety compliance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/industrial-cleaning-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CleaningJob": "entityId",
  "CleaningCrew": "entityId",
  "ChemicalSupplyOrder": "entityId",
  "SafetyConcern": "entityId",
  "CleaningEquipment": "entityId",
  "CleaningSite": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "dispatch-cleaning-crew": {
    "objectType": "CleaningJob",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "place-chemical-order": {
    "objectType": "ChemicalSupplyOrder",
    "primaryKey": "entityId"
  },
  "complete-cleaning-job": {
    "objectType": "CleaningJob",
    "primaryKey": "entityId"
  },
  "schedule-equipment-inspection": {
    "objectType": "CleaningEquipment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

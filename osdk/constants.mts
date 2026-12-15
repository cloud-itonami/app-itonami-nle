export const REPO_FULL_NAME = "cloud-itonami/app-itonami-nle" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-nle-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kaminlevideoediting" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNle" as const;
export const ONTOLOGY_DISPLAY_NAME = "KAMI NLE Video Editing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for the KAMI non-linear video editor covering media assets, color-managed HDR projects, spline timing curves, and browser preview sessions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kami-nle-video-editing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MediaAsset": "entityId",
  "HdrProject": "entityId",
  "SplineInterval": "entityId",
  "BrowserPreviewSession": "entityId",
  "ImfPackage": "entityId",
  "ThemeDefinition": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "validate-imf-package": {
    "objectType": "ImfPackage",
    "primaryKey": "entityId"
  },
  "reject-hdr-project": {
    "objectType": "HdrProject",
    "primaryKey": "entityId"
  },
  "commit-spline-edit": {
    "objectType": "SplineInterval",
    "primaryKey": "entityId"
  },
  "start-browser-preview": {
    "objectType": "BrowserPreviewSession",
    "primaryKey": "entityId"
  },
  "activate-theme": {
    "objectType": "ThemeDefinition",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

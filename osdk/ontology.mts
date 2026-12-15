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
  description: "Common governed interface for cloud-itonami/app-itonami-nle under ADR-2608130100 and ADR-0093.",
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

export const objMediaAsset = defineObject({
  apiName: "MediaAsset",
  displayName: "Media Asset",
  pluralDisplayName: "Media Assets",
  description: "An imported or referenced media file (MOV, MXF OP1a, IMF App 2E) tracked by SHA-256 integrity and codec capability declarations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fileName: str(),
    containerFormat: str(),
    sha256Integrity: str(),
    codecAvailable: bool(),
    importedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHdrProject = defineObject({
  apiName: "HdrProject",
  displayName: "HDR Project",
  pluralDisplayName: "HDR Projects",
  description: "A color-managed editing project with OCIO/HDR authority metadata including input space, output primaries, transfer function, and mastering-display configuration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    inputSpace: str(),
    outputPrimaries: str(),
    transferFunction: str(),
    masteringLuminance: dbl(),
    maxCll: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSplineInterval = defineObject({
  apiName: "SplineInterval",
  displayName: "Spline Interval",
  pluralDisplayName: "Spline Intervals",
  description: "A cubic Bézier timing/value curve interval with two control handles, authored through the accessible SVG curve canvas.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    handle1X: dbl(),
    handle1Y: dbl(),
    handle2X: dbl(),
    handle2Y: dbl(),
    x1Bounded: bool(),
    lastEditedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrowserPreviewSession = defineObject({
  apiName: "BrowserPreviewSession",
  displayName: "Browser Preview Session",
  pluralDisplayName: "Browser Preview Sessions",
  description: "A browser-based SDR canvas simulation session that is explicitly not a reference HDR monitor or certified encoder.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    canvasMode: str(),
    isCertified: bool(),
    startedAt: ts(),
    endedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objImfPackage = defineObject({
  apiName: "ImfPackage",
  displayName: "IMF Package",
  pluralDisplayName: "IMF Packages",
  description: "An Interoperable Master Format package validated for edit rate, asset identity, SHA-256 integrity declarations, and composition references.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    editRate: dbl(),
    compositionRef: str(),
    integrityValidated: bool(),
    validatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThemeDefinition = defineObject({
  apiName: "ThemeDefinition",
  displayName: "Theme Definition",
  pluralDisplayName: "Theme Definitions",
  description: "A visual theme definition sourced from the generated liquid-glass CSS artifact, keeping media/render state independent from visual material.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    themeName: str(),
    cssArtifactPath: str(),
    isActive: bool(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectContainsAsset = defineLink({
  apiName: "projectContainsAsset",
  one: {
    object: objHdrProject,
    metadata: {
      apiName: "assets",
      displayName: "assets",
      pluralDisplayName: "assets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaAsset,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasSpline = defineLink({
  apiName: "projectHasSpline",
  one: {
    object: objHdrProject,
    metadata: {
      apiName: "splines",
      displayName: "splines",
      pluralDisplayName: "splines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSplineInterval,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectPreviewedInSession = defineLink({
  apiName: "projectPreviewedInSession",
  one: {
    object: objHdrProject,
    metadata: {
      apiName: "previewSessions",
      displayName: "previewSessions",
      pluralDisplayName: "previewSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserPreviewSession,
    metadata: {
      apiName: "project",
      displayName: "project",
      pluralDisplayName: "project",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPackageReferencesAsset = defineLink({
  apiName: "packageReferencesAsset",
  one: {
    object: objImfPackage,
    metadata: {
      apiName: "referencedAssets",
      displayName: "referencedAssets",
      pluralDisplayName: "referencedAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaAsset,
    metadata: {
      apiName: "package",
      displayName: "package",
      pluralDisplayName: "package",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectUsesTheme = defineLink({
  apiName: "projectUsesTheme",
  one: {
    object: objHdrProject,
    metadata: {
      apiName: "theme",
      displayName: "theme",
      pluralDisplayName: "theme",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThemeDefinition,
    metadata: {
      apiName: "projects",
      displayName: "projects",
      pluralDisplayName: "projects",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionValidateImfPackage = defineCreateObjectAction({
  objectType: objImfPackage,
  apiName: "validate-imf-package",
  displayName: "Validate IMF Package",
  description: "Runs edit rate, asset identity, SHA-256 integrity declaration, and composition reference checks on an IMF package.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    editRate: reqDbl(),
    compositionRef: reqStr(),
    integrityValidated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectHdrProject = defineCreateObjectAction({
  objectType: objHdrProject,
  apiName: "reject-hdr-project",
  displayName: "Reject HDR Project",
  description: "Rejects a PQ or HLG project when bounded mastering luminance, MaxCLL, or MaxFALL metadata is incomplete.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    inputSpace: reqStr(),
    outputPrimaries: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitSplineEdit = defineCreateObjectAction({
  objectType: objSplineInterval,
  apiName: "commit-spline-edit",
  displayName: "Commit Spline Edit",
  description: "Commits a pointer-driven handle edit, mapping canvas coordinates into bounded timing/value coordinates while preserving x1 <= x2.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    handle1X: reqDbl(),
    handle1Y: reqDbl(),
    handle2X: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStartBrowserPreview = defineCreateObjectAction({
  objectType: objBrowserPreviewSession,
  apiName: "start-browser-preview",
  displayName: "Start Browser Preview",
  description: "Launches an SDR canvas simulation session for the current project, explicitly flagged as non-certified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    canvasMode: reqStr(),
    isCertified: reqBool(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateTheme = defineCreateObjectAction({
  objectType: objThemeDefinition,
  apiName: "activate-theme",
  displayName: "Activate Theme",
  description: "Sets a theme definition as the active visual shell, sourcing the liquid-glass CSS artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    themeName: reqStr(),
    cssArtifactPath: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

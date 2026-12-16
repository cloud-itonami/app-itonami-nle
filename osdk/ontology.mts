import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objHdrProject = defineObject({
  apiName: "HdrProject",
  displayName: "HDR Project",
  pluralDisplayName: "HDR Projects",
  description: "Authoritative record of an OCIO/HDR project including config ownership, named input space, output primaries, transfer function, matrix, range, and mastering-display metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    configOwnership: str(),
    inputSpace: str(),
    outputPrimaries: str(),
    transferFunction: str(),
    matrix: str(),
    range: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objImfPackage = defineObject({
  apiName: "ImfPackage",
  displayName: "IMF Package",
  pluralDisplayName: "IMF Packages",
  description: "Interoperable Master Format package record tracking edit rate, asset identity, SHA-256 integrity declarations, and composition references.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    editRate: dbl(),
    assetIdentity: str(),
    sha256Integrity: str(),
    compositionReferences: str(),
    profile: str(),
    isValidated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMediaAsset = defineObject({
  apiName: "MediaAsset",
  displayName: "Media Asset",
  pluralDisplayName: "Media Assets",
  description: "Source media asset record with codec capability declarations and encoder availability tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    containerFormat: str(),
    codec: str(),
    encoderAvailable: bool(),
    durationSeconds: dbl(),
    frameRate: dbl(),
    bitDepth: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSplineInterval = defineObject({
  apiName: "SplineInterval",
  displayName: "Spline Interval",
  pluralDisplayName: "Spline Intervals",
  description: "Spline editing interval record containing authored cubic Bézier path data and control handle coordinates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bezierPath: str(),
    handleStartX: dbl(),
    handleStartY: dbl(),
    handleEndX: dbl(),
    handleEndY: dbl(),
    isEdited: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrowserPreviewSession = defineObject({
  apiName: "BrowserPreviewSession",
  displayName: "Browser Preview Session",
  pluralDisplayName: "Browser Preview Sessions",
  description: "Browser preview session record tracking SDR canvas simulation state; explicitly not a reference HDR monitor or certified encoder.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    canvasMode: str(),
    isActive: bool(),
    resolutionWidth: int(),
    resolutionHeight: int(),
    startedAt: ts(),
    endedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThemeDefinition = defineObject({
  apiName: "ThemeDefinition",
  displayName: "Theme Definition",
  pluralDisplayName: "Theme Definitions",
  description: "Visual theme definition record governing the liquid-glass UI artifact generation from kotoba-lang/css EDN rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    themeName: str(),
    cssArtifactPath: str(),
    isActive: bool(),
    glassOpacity: dbl(),
    blurRadius: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHdrProjectContainsImfPackage = defineLink({
  apiName: "hdrProjectContainsImfPackage",
  one: {
    object: objHdrProject,
    metadata: {
      apiName: "imfPackages",
      displayName: "imfPackages",
      pluralDisplayName: "imfPackages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objImfPackage,
    metadata: {
      apiName: "hdrProject",
      displayName: "hdrProject",
      pluralDisplayName: "hdrProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkImfPackageReferencesMediaAsset = defineLink({
  apiName: "imfPackageReferencesMediaAsset",
  one: {
    object: objImfPackage,
    metadata: {
      apiName: "mediaAssets",
      displayName: "mediaAssets",
      pluralDisplayName: "mediaAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaAsset,
    metadata: {
      apiName: "imfPackage",
      displayName: "imfPackage",
      pluralDisplayName: "imfPackage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHdrProjectHasSplineInterval = defineLink({
  apiName: "hdrProjectHasSplineInterval",
  one: {
    object: objHdrProject,
    metadata: {
      apiName: "splineIntervals",
      displayName: "splineIntervals",
      pluralDisplayName: "splineIntervals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSplineInterval,
    metadata: {
      apiName: "hdrProject",
      displayName: "hdrProject",
      pluralDisplayName: "hdrProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHdrProjectHasPreviewSession = defineLink({
  apiName: "hdrProjectHasPreviewSession",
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
      apiName: "hdrProject",
      displayName: "hdrProject",
      pluralDisplayName: "hdrProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkThemeDefinitionAppliesToProject = defineLink({
  apiName: "themeDefinitionAppliesToProject",
  one: {
    object: objThemeDefinition,
    metadata: {
      apiName: "hdrProjects",
      displayName: "hdrProjects",
      pluralDisplayName: "hdrProjects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHdrProject,
    metadata: {
      apiName: "themeDefinition",
      displayName: "themeDefinition",
      pluralDisplayName: "themeDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kamiNleVideoEditingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kamiNleVideoEditingGovernedRecords",
      displayName: "kamiNleVideoEditingGovernedRecords",
      pluralDisplayName: "kamiNleVideoEditingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHdrProject,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kamiNleVideoEditingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kamiNleVideoEditingDomainItems",
      displayName: "kamiNleVideoEditingDomainItems",
      pluralDisplayName: "kamiNleVideoEditingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHdrProject,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRejectHdrProject = defineCreateObjectAction({
  objectType: objHdrProject,
  apiName: "reject-hdr-project",
  displayName: "Reject HDR Project",
  description: "Rejects an HDR project when PQ/HLG transfer lacks bounded mastering luminance, MaxCLL, or MaxFALL metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    configOwnership: reqStr(),
    inputSpace: reqStr(),
    outputPrimaries: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateImfPackage = defineCreateObjectAction({
  objectType: objImfPackage,
  apiName: "validate-imf-package",
  displayName: "Validate IMF Package",
  description: "Runs IMF package validation checking edit rate, asset identity, SHA-256 integrity declarations, and composition references.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    editRate: reqDbl(),
    assetIdentity: reqStr(),
    sha256Integrity: reqStr(),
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
  description: "Commits a pointer-driven spline edit by selecting the nearest control handle and mapping canvas coordinates into bounded values.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bezierPath: reqStr(),
    handleStartX: reqDbl(),
    handleStartY: reqDbl(),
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
  description: "Launches a new SDR canvas simulation preview session for the associated HDR project.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    canvasMode: reqStr(),
    isActive: reqBool(),
    resolutionWidth: reqInt(),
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
  description: "Activates a theme definition, regenerating the liquid-glass.css artifact from kotoba-lang/css EDN rules.",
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

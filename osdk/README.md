<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-nle — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-nle-v1`
- **Display Name**: KAMI NLE Video Editing Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kamiNleVideoEditingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kamiNleVideoEditingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `HdrProject` (PK: `entityId`) — Authoritative record of an OCIO/HDR project including config ownership, named input space, output primaries, transfer function, matrix, range, and mastering-display metadata.
- `ImfPackage` (PK: `entityId`) — Interoperable Master Format package record tracking edit rate, asset identity, SHA-256 integrity declarations, and composition references.
- `MediaAsset` (PK: `entityId`) — Source media asset record with codec capability declarations and encoder availability tracking.
- `SplineInterval` (PK: `entityId`) — Spline editing interval record containing authored cubic Bézier path data and control handle coordinates.
- `BrowserPreviewSession` (PK: `entityId`) — Browser preview session record tracking SDR canvas simulation state; explicitly not a reference HDR monitor or certified encoder.
- `ThemeDefinition` (PK: `entityId`) — Visual theme definition record governing the liquid-glass UI artifact generation from kotoba-lang/css EDN rules.

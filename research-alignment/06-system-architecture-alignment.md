# 06 — System architecture alignment

## Decision

**Recommendation:** evolve the working Next.js/React/TypeScript + node-postgres application. Keep Cesium/MapLibre/SVG, independent proposal geometry, shared placement validation, pure model functions and revision-pinned snapshots. R §9 p.11 is a logical proposal, not evidence that a new engine, Python API service, PostGIS deployment or LLM is already required. Reference definitions: [02](02-research-scope-reconciliation.md).

## Actual execution structure

```mermaid
flowchart LR
  UI[React workspace and three canvas modes] --> API[Next Node route handlers]
  UI --> Preview[Shared placement and model preview]
  API --> Guard[HTTP validation and workspace scope]
  Guard --> Store[pg repository and transaction]
  Store --> Model[Pure screening and spatial assessment]
  Store --> DB[(PostgreSQL project and run TEXT documents)]
  Source[Retained Capas JSON and manifest] --> Model
  Source --> UI
  Maps[OpenFreeMap or optional Google visual backdrop] --> UI
```

Evidence: `atlan/web/src/components/atlan-workspace.tsx:296-308,964-1010`; `web/src/lib/atlan-http.ts:28-93`; `atlan-store.ts:120-164`; `atlan-db.ts:20-41`; `geography.ts:1-25`. Visual map features are not authoritative analytical inputs. No dynamic simulation service, source upload endpoint, PostGIS schema or LLM layer appears in this structure.

## Proposed smallest extension, by existing seam

| Existing seam | Preserve | Proposed addition / explicit non-goal |
|---|---|---|
| `atlan-types.ts` Project/Scenario/Building/Run | IDs, saved revision, current footprints and baseline/proposed comparison | Versioned parcel reference + independent polygon, analysis CRS and verified terrain references; explicit existing-context vs original-design semantics. Retain old schematic project behavior; do not reinterpret old coordinates or `areaHa` as a legal boundary |
| `geography.ts` and existing Python/Rasterio scripts | Context/geometry/display separation, local anchors and bounded acquisition | Approved import/transform boundary for survey and general polygons; server/offline authoritative metric GIS. Existing first-ring/degree math must not become the cadastral kernel |
| `placement-rules.ts` / validation | Single shared preview/PATCH screening concept | Versioned reviewed rule inputs, explicit pass/fail/unknown/conflict and parcel envelope; client preview can be simplified, server rechecks exact authoritative geometry. Existing 3/5 m prototype corridors remain identified assumptions |
| `atlan-model.ts` | Pure typed units/formulas/limitations and calculation composition | Separate small functions for earthwork, reviewed quantities/rates, sensitivity and later cash flow. Preserve unrounded internal values; keep legacy model version/results interpretable |
| `atlan-store.ts` / `atlan-db.ts` | Parameterized workspace scoping, row locks, revisions and transaction integrity | Numbered migrations, serialized-body schemaVersion and runtime read/migrate validation; dataset/rule/model bindings and complete run provenance. Do not start with a warehouse-style table for every engineering field |
| `Run` and comparison/report UI | Full saved input snapshot, immutable outputs and method disclosures | Source package hashes, code/coefficient/rule versions, analytic surface/revision, semantic units, unresolved evidence and reviewer scope. Add authorized references rather than raw private documents in public JSON |
| Renderer adapters | Cesium/MapLibre original meshes, SVG Plan, keyboard/numeric alternatives | Render surveyed terrain and parcel constraints from simplified derivatives while calculations use authoritative metric assets; IFC eventually adds separate semantic elements, not just prettier rectangles |
| API routes | Current scoped project/revision-run API | P0 controlled offline prepared package attachment may precede uploads. P1 validated authenticated ingest/job endpoints only if needed; no new route is claimed present |

## Data contracts (proposed, not current schema)

- **Parcel:** legal lot/document reference, approved boundary version, area calculation basis, jurisdiction/use/classification, source/review scope and coordinate operation. Titles and ownership assertions remain restricted professional evidence, not facts inferred by the application.
- **DatasetVersion:** immutable hash and asset reference, source/observation/acquisition/effective dates, coverage/accuracy/resolution, horizontal+vertical reference, processing lineage, rights/access class, reviewer and validity state.
- **RuleVersion:** jurisdiction/authority, source/version/effective interval, applicability/exceptions, parameters/units/measurement geometry, rule evaluator version and specialist review. Candidate versus verified must remain distinct.
- **Scenario inputs:** current editable geometry plus explicit design levels/proposed surface, quantity/rate versions, program and constraints. An IFC object GUID belongs to an imported asset revision; it is not equivalent to current rectangle `Building.id`.
- **ModelRun:** current project snapshot plus dataset/rule/model/coefficient/schema bindings, complete analytical outputs and availability reasons, assumptions/uncertainty, execution provenance and review record. Imported private assets require authorized durable storage; a checksum alone cannot replay missing input.

Start with manifests and modest metadata/document extensions. Choose normalized PostgreSQL tables when identity/ownership/version joins need integrity. Add PostGIS for indexed multi-parcel polygon operations after a migration/spatial-kernel decision and backup/restore fixture; it is compatible with PostgreSQL but not installed in the current schema. Raster/IFC blobs should use controlled filesystem/object storage and metadata references, not public source assets or massive SQL TEXT documents. Object storage is a proposed capability, not an existing vendor commitment.

## Coordinate and surface boundary

Current math: local WGS84 meters/degree and per-building frames (`geography.ts:28-96`). Retained imagery: native EPSG:32650 → display EPSG:4326 (`manifest.json:15-16`). Old checklist: suggested EPSG:32651 (`docs/research/05-base-01-ingest-checklist.md:35-41`). Neither the image's native CRS nor a historical checkbox establishes the legal survey reference. Select site analysis CRS based on the actual parcel/survey and verified transformation. Preserve original horizontal/vertical metadata, benchmarks, units, rotation and control residuals. Distinguish ellipsoidal heights from orthometric survey/DSM heights (retained DSM reports EGM2008).

P0 may ingest an engineer-prepared, reviewed DTM plus point/control CSV rather than implement every CAD/survey format. Use nodata-aware existing/proposed surface integration with explicit footprint/AOI boundaries and uncertainty. Renderer mesh simplification must not change quantities. Survey import and transformations pass AC-02 before any earthwork number is used.

## Security and deployment boundary

The application currently uses anonymous bearer-cookie workspaces (`atlan-http.ts:28-93`) and public retained data. For a supervised local demonstrator, controlled filesystem evidence with explicit operator access is a possible documented boundary. **Before any shared/deployed private-document intake**, authenticated identity/membership, private asset checks, origin/proxy and cookie policy, quotas, encrypted transport, retention/deletion and audit trail are required (AC-11). Do not expose the existing anonymous editor directly as a title/blueprint upload service.

No database or identity provider replacement is justified by this audit. No Supabase service integration was found or introduced. Existing pg-based ownership enforcement can evolve; choose DB RLS only with a concrete identity/session enforcement design, not as a slogan.

## When to add processing services

| Trigger | Incremental response | Evidence/exit gate |
|---|---|---|
| One small parcel, reviewed prepared layers | Offline Python normalization + TypeScript pure small calculations; keep current request path bounded | AC-01–10; measured bounded fixture, not speculative scaling |
| IFC/raster import exceeds HTTP/body/time budget | Private intake plus persistent queued jobs and versioned artifacts; keep Next as product/control API | AC-11/12; idempotency, cancel/failure/retry semantics, no long solver inside project row lock |
| Multi-layer arbitrary parcels need repeated indexed queries | Incremental PostGIS schema/indexes and validated spatial operations | Independent geometry/control fixtures; no wholesale application rewrite |
| Coupled drainage/water/power/transport simulation | Domain-specific calibrated engines behind typed input/output contracts and an explicit time/scenario orchestrator | AC-13; boundary conditions, conservation, calibration and observed validation |
| Large coupled/agent workloads | Profile representative bounded inputs, then batch execution and partition/render LOD where measured | AC-15; agreed error/performance budgets and cross-subsystem validation |

Potential established solvers (for example drainage/hydraulic/network engines) require a separate applicability/license/input validation decision at P2. Do not select a game engine, microservice mesh, streaming platform, vector database or proprietary ML training stack merely because the vision references Cities: Skylines.

## Reversibility and migration checkpoints

1. Add explicit schema/model/dataset versions before expanding the domain; migrate saved schematic/reference projects with immutable historical run readability.
2. Add parcel/terrain/rules behind reviewed inputs; maintain existing independently owned source/visual separation.
3. Prove the two-layout site comparison before generalized upload formats or search optimization.
4. Introduce IFC semantics and authenticated collaboration after a validated file subset and security model, not as unreviewed mesh conversion.
5. Introduce each dynamic subsystem only after an isolated validated case; coupling must conserve shared quantities and synchronize units/time.

All are implementation proposals. This audit changes no source, database, dependency or runtime configuration.

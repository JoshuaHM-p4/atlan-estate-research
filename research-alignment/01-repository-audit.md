# 01 — Repository audit

## Method and snapshot

Static read-only audit of the supplied `atlan/` checkout. `.git/HEAD:1` points to main; `.git/refs/heads/main:1` records `1878f70b55f12a0503f679d4e4895b32e278abb4`. This is a reference identifier, **not an assertion that the working tree matches that commit**. No Git mutation, dependency install, external request, database access, source execution, test, build or UI session was performed. No credentials or actual environment values were read. LSP reported no configured language servers; source navigation used file reads/search. Findings establish implementation structure, not a passing/deployed system.

Evidence/status definitions and research fingerprints: [02](02-research-scope-reconciliation.md). All code paths below are prefixed `atlan/` relative to the workspace unless explicitly shortened within a table.

## Structure, languages and dependencies

| Location | Actual role / evidence |
|---|---|
| `README.md`, `web/README.md`, `web/PRODUCT.md`, `web/DESIGN.md` | Product/startup/architecture/screening limits and deliberate legacy workspace design exception (`web/DESIGN.md:100-108`) |
| `web/src/app` | Next App Router pages `/`, `/sandbox`, `/workspace`, CSS and Node API route handlers; no separate backend repository/service |
| `web/src/components` | React workspace/controller, Cesium/MapLibre/SVG canvases, comparisons, placement evidence and marketing components |
| `web/src/lib` | TypeScript domain types, validation, pure calculations, geographic math, procedural meshes, shared placement rules, HTTP and PostgreSQL repository |
| `web/public/geodata/capas` | Retained imagery, STAC records, raw OSM XML, processed vectors/obstructions, source manifest and auxiliary raster grids |
| `web/scripts` | Python bounded acquisition/packing plus CommonJS engine preparation, screenshots and accessibility tooling |
| `web/tests` | Node TypeScript unit/database integration tests and seven Playwright e2e files |
| `docs/product`, `docs/research`, `docs/archive` | Vision, source research, older industrial/franchise decisions and archived pre-MVP identity snapshot; not executable capabilities (`docs/README.md:35-57`) |
| `.github/workflows` | CI and release configuration; not evidence of a successful hosted run |

Declared `web/package.json:21-42`: Node ≥24.15; TypeScript 5.9.3; Next `^16.4.6`; React/React DOM `19.3.0`; Cesium `^1.147.0`; MapLibre `^6.18.0`; node-postgres `^8.23.1`; SunCalc `^2.1.4`; self-hosted IBM Plex Sans and Instrument Serif. Development dependencies include Playwright and axe. These are manifest declarations, not installed-version verification. Python requirements are NumPy 2.5.4, Pillow 13.0.0 and Rasterio 1.5.2 (`web/scripts/requirements.txt:1-3`). SQL DDL lives in TypeScript; Python/JSON/GeoJSON/XML/PNG complement TS/TSX/CSS. No IFC, ML, LLM, PostGIS client/extension migration, traffic, hydrodynamic or general simulation framework appears in the audited implementation.

`web/tsconfig.json:2-25` enables strict checking, bundler module resolution and `@/*` source aliases; `web/next.config.ts:4-9` enables strict React and injects package version. `web/AGENTS.md:3-5` cautions that this Next version has changed APIs; future code work should use the matching installed docs.

## Capability status

| Capability | Status and exact implemented boundary | Evidence |
|---|---|---|
| Interactive property builder | **Implemented**, rectangular residential/commercial/industrial/green proposals; move/resize/floors, meter and NW coordinate input, undo, save; no rotation/arbitrary footprint | `web/src/lib/atlan-types.ts:1-33`; `components/atlan-workspace.tsx:290-308,1105-1145`; `lib/placement-preview.ts:4-10` |
| 3D proposals | **Implemented** original procedural triangle meshes with roofs/windows/doors; fixed 3 m/floor; not BIM or reconstruction | `lib/building-geometry.ts:3-21,54-97`; `lib/map-building-renderer.ts:17-54`; `lib/earth-building-renderer.ts:7-46` |
| Globe / map / plan | **Implemented** Cesium, MapLibre/OpenFreeMap and SVG flat/isometric views. Google 3D Tiles **conditional**, live access/coverage unverified | `app/sandbox/page.tsx:15-18`; `components/earth-site-canvas.tsx:152-221,367-385`; `components/free-map-canvas.tsx:30-33,75-85,116-147`; `components/geo-site-canvas.tsx:99-116` |
| GIS context | **Implemented** fixed Capas Sentinel/OSM snapshot, road centerline distance, intersections and planar SunCalc shadows; not routing, parcel or hazard clearance | `lib/geography.ts:210-234,247-280,299-334`; `public/geodata/capas/manifest.json:1-55` |
| Coordinates / global placement | **Partial** WGS84/local linear conversions and per-building local frames; world placement beyond reference allowed; no survey CRS/vertical-datum import | `lib/geography.ts:28-62,76-106`; `lib/placement-rules.ts:46-53,93-104` |
| Parcel / statutory constraints | **Absent** cadastral polygon, zoning/ordinance and jurisdiction-rule data structures; placement screening is not an implementation of statutory setbacks | `lib/atlan-types.ts:12-58`; `lib/placement-rules.ts:5-14,46-84` |
| Terrain / vegetation acquisition | **Partial** retained Copernicus DSM, Sentinel NDVI and GHSL height grid; no active raster consumer found in `web/src`; no terrain provider in globe component | `scripts/acquire-context-layers.py:56-166`; `public/geodata/capas/rasters.json:1`; `components/earth-site-canvas.tsx:152-194` |
| Survey / BIM / engineering | **Absent** total-station import, IFC elements, material/QTO, grading/cut-fill, drainage, slope stability or water/power/wastewater networks | `lib/atlan-types.ts:12-58`; dependencies `web/package.json:24-42`; complete API inventory below |
| Scenario screening | **Implemented** two editable baseline/proposed plans, deterministic eight core indicators plus geographic metrics when context is recognized | `lib/atlan-model.ts:8-60,62-171,173-243`; `lib/atlan-types.ts:27-33` |
| Physics/dynamic simulation | **Absent** simulation clock, network state, agents, traffic assignment, calibrated hazard/process solver. Documented historical engines are **planned**, not code | `docs/research/02-model-registry.md:49-152`; `lib/atlan-model.ts:19-40` |
| Persistence / access | **Implemented** PostgreSQL, scoped opaque-cookie workspaces, revisions and immutable run snapshots; **absent** identity accounts/collaboration/billing | `lib/atlan-db.ts:20-41`; `lib/atlan-http.ts:28-93`; `lib/atlan-store.ts:82-165` |
| AI / analytics | No connected ML/LLM/RAG service or trained model; current equations and spatial evidence are useful descriptive/conditional scenario analytics, not learned forecasting | `web/README.md:79-89`; `lib/atlan-model.ts:8-60`; `web/package.json:24-42` |

## Backend and data architecture

`web/src/lib/atlan-db.ts:20-41` defines `workspaces(id, created_at)`, `projects(id, workspace FK, body TEXT, created_at, identity seq)` and `runs(id, project_id FK ON DELETE CASCADE, body TEXT, created_at, identity seq)`. Composite indexes order project lists by workspace/time/seq and run lists by project/time/seq. Project/run documents are serialized JSON in **TEXT**, not JSONB, relational geometry or PostGIS. Revision is inside the document; no stored-body schema validation/version or numbered migrations is present in this schema/read path (`atlan-store.ts:38-57,110-118`).

Initialization uses a transaction/advisory lock and idempotent schema DDL (`atlan-db.ts:108-134`). Pool default is five. Remote TLS defaults to certificate verification; explicit `DATABASE_SSL=disable` **or URL `sslmode=disable`** can disable encryption (`atlan-db.ts:43-83`). This is more permissive than README wording implying URL settings cannot weaken TLS (`web/README.md:71`); document the exception, do not assume all remote connections are encrypted.

`ensureWorkspace` transactionally seeds a new workspace once (`atlan-store.ts:13-37`); workspace row locks enforce a 30-project application limit (`:62-81`). PATCH uses scoped `FOR UPDATE` and rejects stale revision 409 (`:82-101`). Run creation uses `FOR SHARE`, checks saved revision and placement conflicts, calculates synchronously, then inserts snapshot in the same transaction (`:120-164`). No job queue or independent Python runtime is involved. `listRuns` reads the newest 30 (`:110-118`); **this is not storage retention**: inserts do not prune older runs or expose pagination.

HTTP wrapper (`atlan-http.ts:5-93`) bounds JSON to 100,000 bytes, checks object/field validation, rejects explicit cross-origin writes, uses parameterized/scoped repository calls, and sets no-store/nosniff. The random 64-hex-character HTTP-only SameSite=Lax cookie is a bearer workspace capability, not user identity, signed ownership, recovery or role-based sharing. Secure depends on HTTPS request URL. No identity-based RLS/membership, global workspace/run creation rate limit or private-file access policy is implemented. **INFERENCE:** internet exposure without abuse controls can accumulate cookie-less seeded workspaces; production proxy/origin handling needs explicit review. This is not a claim the existing random isolation has been exploited.

## Complete inspected API surface

Paths below are under `web/src/app/api/`; corresponding route bodies were inspected.

| Method / endpoint | Behavior / source |
|---|---|
| GET, POST `/api/projects` | Workspace list / validated create, `projects/route.ts:1-15` |
| GET, PATCH, DELETE `/api/projects/:id` | Scoped project + runs / revisioned update / cascading delete, `projects/[id]/route.ts:1-22` |
| POST `/api/projects/:id/runs` | Saved-revision analysis snapshot, `projects/[id]/runs/route.ts:1-12` |
| POST `/api/projects/reference` | Find current context sample or insert Capas project, `projects/reference/route.ts:1-11` |
| GET `/api/health` | Real database check, potentially initializes schema; 503 if unavailable, `health/route.ts:1-15`; store `:166-174` |
| GET `/api/project` | Legacy-shaped latest-created workspace project alias, `project/route.ts:1-7` |
| GET `/api/map-config` | Stale static `schematic`/`geographicBasemap:false`, not actual sandbox capabilities, `map-config/route.ts:1-7` |
| GET `/api/scenarios` | Intentional 410 migration response, `scenarios/route.ts:1-6` |
| POST `/api/simulate` | Intentional 410 migration response, `simulate/route.ts:1-9` |

No upload/survey/IFC/dataset-rule/account/LLM endpoint exists in this inventory. Success uses wrapper status 200, not an assumed REST 201/204 convention. Project detail reads project and run history separately; **INFERENCE:** a concurrent update can make their revisions differ within one response. Reference create is check-then-insert without context uniqueness; **INFERENCE:** simultaneous requests can create duplicate reference samples. Neither was reproduced or patched in this audit.

## What the model really computes

`web/src/lib/atlan-model.ts:19-40,62-171`: let `H=areaHa`; each stored rectangle footprint is `width × depth × H` m². `R,C,I` are non-green GFA by type; `F=R+C+I`; `o=occupancyPct/100`; `t=transitSharePct/100`; `P` is built footprint m²; `G` is designated-green footprint m²; `A=max(10000H,P+G)`; `U=A-P-G`.

| Metric | Executable equation / limitation |
|---|---|
| Resident capacity | `R × o / 35`; not observed population or market absorption |
| Job capacity | `o × (C/25 + I/55)`; not predicted job creation |
| Daily car trips | `((residents × 2.5 + jobs × 2) × (1−t))/1.4`; no OD, visitors/freight, congestion or travel time |
| Daily water | `(residents × 150 + jobs × 45)/1000` m³/day; no industrial process/irrigation/network capacity |
| Event runoff | `0.05 × (0.9P + 0.2G + 0.5U)` m³; hypothetical 50 mm event, no local storm/soil/drainage/flood dynamics |
| Green share | `100G/A`; drawn space, not biodiversity or measured cover |
| Construction cost | `F × costPerSqm`; uniform building rate, excludes land/roads/utilities/finance/tax/landscaping |
| Annual gross rent | `F × 0.8 × o × monthlyRentPerSqm × 12`; not NOI, NPV, ROI, sales or demand |

`A` is an artificial ground-area budget when proposals exceed the reference area; it is not an actual parcel or the area between geographically distant structures. Parcel-specific denominators must use legal geometry, not silently reuse this budget. Metrics round at generation (`:41-60`); do not use rounded presentation metrics as internal engineering intermediates.

Geographic metrics (`:173-231`; `geography.ts:210-234,271-334`) are straight-line building-center road distance, summed footprint overlap and flat-ground shadow intersection. Mapped polygon processing takes the first ring (`geography.ts:108-113`); holes/multipolygons and overlapping source polygons need a different validated kernel for real parcels. Shadows assume 3 m/floor and no existing-building occlusion/terrain; below 5° solar altitude they are unavailable. Unknown metrics use `available` plus a numeric placeholder: all consumers must honor availability rather than reading zero as safety.

## Map, 3D, placement and coordinates

Cesium loads local engine assets/Natural Earth II and the retained Sentinel crop; no measured terrain provider is configured (`earth-site-canvas.tsx:31-46,152-194`). Google Tiles integration is conditional and visual only (`:196-221`); it switches proposals to polygon extrusions instead of original architecture primitives (`:367-385`). MapLibre streams OpenFreeMap Liberty, with local context fallback for initial style failure (`free-map-canvas.tsx:30-33,75-85,116-147`). A fallback test is not proof the live provider is available. No Google Open Buildings, Microsoft Planetary Computer, Meteomatics or xMap adapter was found. Existing Earth Search STAC is a different provider.

Runtime geographic coordinates use WGS84 meters-per-degree approximations and building-local frames, not a survey transformation engine (`geography.ts:28-96`). Optional reference area does not confine world placement; retained source coverage is fixed Capas (`:98-106`; `placement-rules.ts:46-84`). Dateline/large-extent/polar precision is unvalidated; numeric display precision is not survey accuracy. Source imagery EPSG:32650/display EPSG:4326 does not settle a survey's horizontal/vertical datum.

`assessPlacement` (`placement-rules.ts:5-14,46-84`) shares client/server screening: proposals/manual rectangles block strict overlap; mapped polygon overlap >0.01 m² blocks; line corridors assume road/path 3 m, water 5 m, mapped tree 2 m and barrier 0.5 m. A **water polygon has overlap blocking, not an automatic outward 5 m buffer**. None is a legal easement. Manual tree annotations use unverified rectangles (UI default 4×4 m; obstruction 6×6 m, max 80), not automatically mapped-tree radius rules (`atlan-workspace.tsx:483-489`; `atlan-types.ts:34-43`). Geographic canvases render them; UI supports add/remove, not a complete survey annotation workflow. Existing unchanged conflicts can remain saved for repair, but new/moved invalid placements and analysis runs are rejected (`placement-rules.ts:107-122`; `atlan-store.ts:133-137`).

## Data ingestion and retained assets

1. `scripts/acquire-geography.py:7-15,30-33,55-103`: fixed Capas AOI, Earth Search candidates, OSM XML/way conversion, Rasterio COG window and EPSG:4326 PNG with metadata. Candidate-array index selection is fragile to a new search; the retained item ID is authoritative.
2. `scripts/pack-geography.py:5-23`: retains intersecting whole ways in fixed ~1.2 km context, writes fixed ID and runtime hashes. No OSM multipolygon relation assembly or general import service.
3. `scripts/extract-obstructions.py:11-54`: derives tagged source obstructions; retained counts are zero trees, zero vegetation, 17 barriers (`public/geodata/capas/obstructions.json:1-12`). No inferred trees.
4. `scripts/acquire-context-layers.py:56-166`: auxiliary Copernicus GLO-30 DSM (EGM2008, ~30 m), Sentinel NDVI and GHSL 2018 average built-up height (~92 m cells). `rasters.json:1` stores source/rights/resampling metadata and grids. Scoped application-source inspection found no consumer, so do not count this as active slope, terrain, vegetation or building-height simulation.
5. Manifest `:10-44`: Sentinel acquisition 15 October 2026; OSM retrieval 13 November; 256 road ways, 3,575 building ways, one green way, three water ways. These are source way counts, not validated physical objects. Imagery is 231×223 pixels at 10 m native spacing, not house-scale detail. Scripts overwrite fixed filenames/IDs; immutable source retention is a documented recommendation, not enforced lifecycle behavior (`docs/GEOSPATIAL-SOURCES.md:41-43`).

## Provenance and architectural decisions worth preserving

`Run` (`atlan-types.ts:81-97`; `atlan-store.ts:138-164`) pins project revision, full geometry/assumption snapshot, analyses, model string and selected geographic hashes. This is valuable implemented traceability. Missing: schema/coefficient/rule versions, code/dependency binding, complete archived dataset package, obstruction hash in the run source object, licenses/review status and explicit uncertainty evidence. Historical runs persist outputs; recomputation under an unchanged context ID but overwritten assets is not guaranteed reproducible.

Preserve working Next/React/pg, pure models, shared placement preview/server validation, optimistic revisions, independent source-backed geometry, separate visual provider backdrops, original mesh adapters, and explicit screening caveats. Historical PostGIS/SUMO/MLflow/LLM diagrams (`docs/research/01-ml-llm-analytics-map.md:78-90`) are proposals, not established application decisions to recreate automatically. No separate formal ADR system was found in the inspected documentation index; product docs and the historical numbered decision log are the current record.

## Tests and incomplete features / debt

**Authored, not executed:**

- `tests/model.test.ts:17-124`: footprint/GFA/cost/capacity, mode-share and green/runoff invariants, validation and remote placement. These are mathematical consistency examples, not empirical accuracy.
- `tests/geography.test.ts:37-160`: coordinate/clipping, move-versus-cost invariant, SunCalc direction/night availability and retained hashes.
- `tests/placement.test.ts:13-118`: mapped blockers/crossing lines, exact edge contact, manual observations, legacy conflicts, reframe/world placement and obstruction provenance.
- `tests/building-geometry.test.ts:6-30`: mesh footprint/envelope, selection material invariance.
- `tests/atlan-db-config.test.ts:7-44`: TLS config/pool cases, not actual TLS connectivity.
- `tests/atlan-storage.test.ts:26-217`: disposable schema initialization/races, seed isolation, CRUD/revisions/project cap/newest-30 history, cascade and route persistence/isolation. Requires explicit test DB; must not point at a production database.
- Seven `tests/e2e/*.spec.ts`: workspace, sandbox, geography, free-map, world-placement, building-game, marketing. Specific inspected journeys include source-aware drag/resize/save, invalid placement gates, remote placement, fallback/mobile layout and Google-inactive behavior; no credentialed Google coverage verification. `scripts/check-accessibility.cjs` uses axe, not professional accessibility certification.

`package.json:5-19` defines `typecheck`, `test:model`, `test:db`, build, Playwright, axe and screenshots. `.github/workflows/ci.yml:19-130` configures PostgreSQL 17, Node/dependency setup, Chrome, these checks and artifact upload. No research Python ingestion, empirical model-calibration or parcel/BIM/hydraulic validation job appears. No pass result is claimed.

Evidence-backed debt, not changes made:

| Priority | Finding / consequence | Evidence / disposition |
|---|---|---|
| P0 | Health says `screening-1.0` while pure model says `ATLAN screening 1.1`; stale map-config denies geographic behavior | `atlan-store.ts:166-174`; `atlan-model.ts:8`; `api/map-config/route.ts:1-7`; unify or retire contracts after caller review |
| P0 | No legal parcel/authoritative constraints; unknown mapped ground can be mistaken for safe | Types/placement evidence above; add explicit evidence states and independent parcel domain |
| P0 | Retained rasters not consumed; first-ring polygon math unsuitable for cadastral holes/multipart | `rasters.json:1`; `geography.ts:108-113`; use validated site processing, do not relabel current math engineering-grade |
| P0 | Fixed dataset paths/ID and incomplete run binding undermine full replay | Pack/acquisition/run sources above; immutable package+schema/model/ruleset versions |
| P1 before shared/private deployment | Cookie-only identity, no private-asset authorization or abuse quotas | HTTP/schema evidence above; authenticated membership, private storage policy and security review |
| P1 | Latest-30 UI history is not retention; no schema migration/read validation | Store/schema evidence above; explicit retention/paging and versioned migration policy |
| P1 | Generic cost/gross rent lacks development cash flows; no materials/survey/physics inputs | Model/types above; extend only with licensed/authorized data and reviewed methods |
| Conditional | Check-then-create reference race and split detail read | API/store evidence above; resolve desired consistency/idempotency contract before extending |

Literal TODO/mock/stub-marker search in source/scripts/tests found only input placeholder attributes; absence of marker comments is **not feature completeness**. The substantive incomplete areas are demonstrated by the domain/API/data/model contracts above. No production fixes were proposed as already applied.

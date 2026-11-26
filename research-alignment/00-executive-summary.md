# Atlan Estate — research-to-code alignment

**Audit:** 26 November 2026 · static, read-only · product reference `1878f70b55f12a0503f679d4e4895b32e278abb4` (working-tree parity not asserted). Supplied research was found under `research_context/`. No production source changes, installs, database operations, external requests, purchases, commits or pushes.

## Decision

**Extend the existing product; do not rebuild it.** Atlan already has a source-backed interactive builder and saved, explainable scenario estimates. It is not yet a cadastral planning tool, BIM/engineering system or calibrated dynamic simulator. The latest real estate brief governs scope; the historical LOCKED industrial/traffic POC and franchise notes remain history, not current implementation requirements.

| Question | Evidence-backed answer |
|---|---|
| What exists? | Next/React/TypeScript, Cesium/MapLibre/SVG, editable rectangular 3D proposals, shared collision screening, two scenarios, deterministic rates, PostgreSQL revisions/snapshots and retained Sentinel/OSM provenance. `atlan/web/src/lib/atlan-types.ts:12-97`; `atlan-store.ts:120-164`; `public/geodata/capas/manifest.json:1-55` |
| What is partial? | Optional Google 3D Tiles is wired but live access/coverage unverified. Copernicus DSM, NDVI and GHSL height grids are retained but have no active runtime consumer found. Local WGS84 placement is not surveyed CRS/terrain analysis. [Audit](01-repository-audit.md) |
| What is missing? | Real legal parcel, professional survey/DTM, current reviewed local rules/hazards/utility evidence, BIM/material takeoff, grading/drainage/network models and development cash flows. No ML/LLM or dynamic city simulation is connected |
| What research survives? | Source/provenance and uncertainty discipline, independent GIS, human comparison, sensitivity/finance model forms and regional context. Municipal statistics are prior findings, not parcel risk or calibrated ground truth. [Reconciliation](02-research-scope-reconciliation.md) |
| What data first? | Authorized real parcel/use → survey/control/DTM → reviewed zoning/classifications/hazards/water/power/service evidence → architect concepts and QS quantities/local rates. Keep working Sentinel/OSM; paid map/weather/POI APIs are not the bottleneck. [Data plan](04-dataset-integration-plan.md) |
| Where does analysis run? | Existing pure TypeScript models for small equations/comparisons; bounded offline/server GIS for surveyed geometry/raster/IFC processing; later calibrated domain solvers. LLM, if added, only retrieves/orchestrates/explains verified results. [Registry](05-applied-ai-model-registry.md), [architecture](06-system-architecture-alignment.md) |
| Smallest defensible POC? | One authorized property; two same-program concepts; reviewed constraint/unknown states; surveyed cut/fill; reviewed concept cost and sensitivity; exact drivers; conditional admissible alternatives and reproducible report. No autonomous approvals or calibrated-forecast claim |
| What next? | Establish the real property and rights, then add versioned parcel/survey/rules inputs to the existing editor, calculation and snapshot seams. Validate one actual decision before broader BIM/network/AI work. [Next actions](11-recommended-next-actions.md) |

## Priority and progression

- **P0:** one supervised real-property comparison, with explicit holds for unresolved hard constraints. Four analytics: inventory → constraint/cost drivers → conditional earthwork/cost → admissible alternative comparison.
- **P1:** functional property planning: authenticated private workflows, supported IFC/professional imports, reviewed rule coverage, expanded screening and cash-flow feasibility. P0/P1 together form Stage 1, the interactive property builder.
- **P2:** Stage 2 interconnected development: calibrated road, water, wastewater, drainage, power and phasing interactions.
- **P3:** Stage 3 comprehensive engine: validated coupling/agents/feedback and measured scale, not merely game-like animation.

Detailed work packages and gates: [08](08-implementation-roadmap.md), [10](10-validation-and-acceptance-criteria.md). The [traceability CSV](03-requirements-traceability-matrix.csv) contains **44 rows: all 38 dataset-register requirements plus 6 cross-cutting requirements**, preserving original research priorities separately from recommended delivery stages and covering inputs, sources, code status, compatibility, gaps, rights, approach, dependencies and acceptance.

## Non-negotiable boundaries / unresolved decisions

The 4 ha Capas square is not a surveyed parcel; prototype 3/5 m road/water-line buffers are not legal setbacks; 10 m imagery cannot establish house boundaries; 30 m DSM cannot establish construction grades; gross rent is not ROI; publicly accessible data is not automatically commercially reusable. Missing data means unknown/hold, not zero risk or permission to build.

No actual pilot parcel/authorized survey/blueprint/BOQ, reviewed site ordinance, utility confirmation or calibrated outcomes were supplied. Philippine-first location, developer buyer, P0 controlled CSV mapping versus P1 IFC and exact numerical/professional tolerances remain proposed choices requiring evidence/decision. [Blockers](09-blockers-and-open-decisions.md); [customer workflow](07-customer-workflow-alignment.md).

## Reading and verification

Read this summary → [01 audit](01-repository-audit.md) → [02 scope](02-research-scope-reconciliation.md) → [03 matrix](03-requirements-traceability-matrix.csv) → [08 roadmap](08-implementation-roadmap.md) → [11 actions](11-recommended-next-actions.md). Other deliverables define data, analytics, architecture, workflow, blockers and acceptance in detail.

Evidence is from inspected local code and five supplied research artifacts. Historical remote repositories/provider/legal pages were not fetched under the no-external-requests constraint; cited links are validation/acquisition targets, not newly confirmed terms or capabilities. Existing tests were inspected, not executed; no live UI, API, database, deployment or engineering accuracy is certified. Final verification is offline deliverable/reference/source-integrity checking only, reported with delivery.

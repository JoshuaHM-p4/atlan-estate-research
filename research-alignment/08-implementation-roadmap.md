# 08 — Prioritized implementation roadmap

**Proposed plan, not committed work.** Priorities follow the latest Estate brief and actual application. Research basis: R §§7–11 pp.9–13; W `Read me`!A2:B4; S slide 10. Original D register priorities are preserved separately in [03](03-requirements-traceability-matrix.csv). Owners below are proposed roles; no assignment or notification was sent.

## Stage interpretation and smallest defensible POC

- **P0 + P1: Stage 1 / interactive property builder.** P0 is one defensible supervised property comparison; P1 turns it into a usable planning product with supported professional inputs/security.
- **P2: Stage 2 / interconnected development simulation.** Calibrated infrastructure and financial/phasing interactions.
- **P3: Stage 3 / comprehensive simulation engine.** Validated multi-system/agent scenarios at an explicitly tested scale.

These are capability gates, not deadlines, game visual styles or mandatory engine choices.

**P0 decision:** for one authorized real property and stated development program, which of two concept layouts should advance for professional review, considering reviewed spatial constraints, survey-based earthwork quantities and transparent concept costs/sensitivity? Preserve existing surroundings separately; use existing `baseline`/`proposed` IDs for named Design A/B. Agree what a no-build reference means rather than adding an implicit third persisted scenario.

**Minimum evidence:** actual boundary/title reference and rights; survey control/DTM and proposed grading surfaces; intended use and reviewed applicable zoning/margins/hazards/utility/ground restrictions or explicit unresolved holds; authorized architect footprints/GFA/levels; reviewed quantity schedule and dated local earthwork/building rates. A 30 m DSM, hypothetical houses or municipal hazard percentage is not a substitute.

**Minimum analytics:** descriptive site/coverage/constraint inventory; diagnostic exact A/B quantity/cost/constraint drivers; predictive *conditional* cut/fill and concept cost with documented ranges; prescriptive constraint-filtered comparison, not autonomous optimization. Unknown hard constraints remain hold; do not label an unknown site feasible. No LLM or trained ML required.

**Proposed scope boundary:** P0 accepts a controlled prepared terrain package and architect/QS-reviewed CSV mapping; full IFC parsing and generalized CAD uploads are P1. Research recommends BIM ingestion, but does not mandate an unvalidated universal parser for the first comparison. This staging is a recommendation for product approval, not an assertion of an already adopted decision.

## P0 — Required for first property-level POC

| Package / proposed owner | Concrete build/acquisition task and reuse | Depends on | Measurable exit / validation checkpoint |
|---|---|---|---|
| P0-01 Scope, real parcel and rights / product + owner + professionals | New dated Estate scope decision; select parcel/use/program and review audience; preserve historical freeze. Reuse Capas only as sample | B-01/02; source authorization | Named real pilot and authorized sources; AC-01. No fake or substitute parcel passes the real-site gate |
| P0-02 Versioned inputs and capability truth / app + GIS | Reuse `Run`/manifest; schemaVersion, immutable dataset/rules/rates/model bindings and read migration plan. Resolve health/model label and stale map-config contract after caller review; document latest-30 vs retention | P0-01; audit debt in 01 | Old schematic/reference runs still interpretable; complete pinned inputs and capability/version fixtures; AC-01/08 |
| P0-03 Survey and parcel processing / GIS + surveyor | Normalize approved parcel/control CSV and reviewed DTM; validate transforms/vertical datum; no need for all survey formats. Reuse Python/Rasterio/NumPy and per-building display anchors | P0-01/02; B-04 | Independent controls meet pre-agreed professional budget; known geometry/surface fixtures; AC-02/03 |
| P0-04 Constraint/evidence engine / app + planner/legal + civil/utility | Extend shared placement rule seam with actual parcel, reviewed zoning/easement/hazard/utility/land-class evidence, applicability and unknown/conflict. Do not rename prototype buffers legal setbacks | P0-02/03; RE-08/09/11/12/24–27/37 | Reviewed rule cards and boundary/exception/missing-data fixtures; no unknown auto-pass; AC-03/04 |
| P0-05 Two comparable concepts / frontend + architect | Reuse existing canvases, numeric editor, undo, original/proposed UI; show legal boundary/terrain/constraints; attach approved footprints/GFA/levels and semantics | P0-03/04; authorized design | Two stated-program layouts retain positions/dimensions across views/save; observed context remains distinct; AC-08/10 |
| P0-06 Earthwork, quantities and concept cost / app + civil/QS | Pure deterministic surface integration + reviewed quantity/rate lines; explicit exclusions and low/base/high sensitivity; reuse calculation/metric/report patterns | P0-03/05; RE-28/29/31; reviewed surfaces/rates | 10,000 m³ flat-surface fixture, independent site reconciliation, exact cost-line totals and driver decomposition; AC-05/06/07 |
| P0-07 Compare, explain and replay / app + analyst | Reuse comparison/immutable snapshot/export; add exact delta drivers, conditional admissibility, limitations and all input/model/rule references. Enumerate A/B, do not deploy solver/LLM | P0-02/04/06 | Reviewer traces every result; repeated pinned run reproduces; unknown hard condition produces hold; AC-08/09 |
| P0-08 Supervised real-site acceptance / developer + professionals | Actual UI session and independent dossier review. Explicit local-controlled security boundary, or satisfy shared private security before any deployed intake | P0-01–07; B-03–08 dispositions | AC-01–10 and AC-11 if applicable; written advance/hold/reject with caveats; no engineering/legal certification |

Parallelizable after a chosen parcel: rights/rules/utility requests and survey/design/QS preparation. Their **results** are prerequisites for affected calculations; a UI implementation cannot close external-data blockers. No dates/cost estimates are invented without team capacity and access lead times.

## P1 — Functional property planning product (still Stage 1)

| Package / owner | Scope and reuse | Dependencies / exit |
|---|---|---|
| P1-01 Private multi-user product / app + security | Authenticated membership, authorized private assets/report access, recovery/revocation, quotas, audit, backups/retention and encrypted transport policy; evolve current scoped pg repository | AC-11 before shared private intake; existing cookie mode stays explicitly anonymous if retained |
| P1-02 Supported professional imports / GIS + architect/QS | One declared IFC/exporter subset with GUIDs/units/georeference/material/quantity semantics; survey-format expansion only from real delivery needs; polygon/orientation design editing and migration | RE-05/29/30/31; AC-02/06/12 on licensed sample + real authorized project |
| P1-03 Planning/rule workflows / planner + app | Approved local rule packages by jurisdiction/use/version; richer envelope, height/FAR/coverage, review/exception/source workflows; no worldwide hardcoding | P0-04; AC-04 and reviewer-approved coverage statement for each jurisdiction |
| P1-04 Hydrology/soil/utility screening refinement / disciplines | Reviewed catchments/design RIDF, observed ground and geotechnical report references, demand/service options, drainage and wastewater basis; not premature coupled solver | RE-06/08–16/26–28; AC-03/07/13 for each claimed output; unsupported results remain unavailable |
| P1-05 Development finance / analyst + QS/finance | Dated market/acquisition inputs, phased CAPEX/OPEX, sales/rents/vacancy/taxes/financing/discount, NPV/ROI and qualified IRR; compare independent spreadsheet | RE-31/33/38 + developer definitions; AC-06/07; no probabilistic interval without defensible distribution |
| P1-06 Data operations and quality / app + data steward | General authenticated ingest/status/quarantine, controlled assets, schema migrations/replay, source update/coverage review; PostGIS only where required for indexed general spatial queries | P0 provenance and security; AC-01/02/03/08/11 |
| P1-07 Optional AI/provider enhancement / AI + GIS | Cited LLM explanation and document candidate extraction; optional Open Buildings/MS comparison, MPC collection or Meteomatics/xMap sample only if demonstrably useful | Rights/security + validated deterministic engines; AC-14 for AI; data coverage/quality evidence before integration |
| P1-08 Discovery and actuals contract / product + operator | Validate eight workflow roles, supported outputs and professional variance tolerances; establish consented actual-cost/occupancy/utility record linkage | W Customer workflow; RE-36; AC-10/11; not a trained-model promise |

Functional product gate: defined supported parcel/use/jurisdiction/import subset; reliable authorized file/review/export workflow; independent domain reconciliation; no misleading availability or compliance labels. A large feature count does not substitute for the supported-scope statement.

## P2 — Interconnected development simulation (Stage 2)

| Subsystem | Inputs and implementation approach | Acceptance before coupling |
|---|---|---|
| Roads / accessibility / transport | Surveyed/verified graph, entrances/legal access, current classified counts/speeds/OD and demand priors; consider an established assignment/simulation engine only with calibration data | RE-21/34/35; analytic network checks and withheld local volume/speed validation; AC-13 |
| Drainage / overland hydrology | Survey DTM, drains/outfalls, IDF/storm boundary conditions, soil/infiltration and observed storms; choose appropriate physics engine, mesh/timestep and domain | RE-05/06/08/14/16/27/28; water balance, mesh/timestep sensitivity and independent event validation; AC-13 |
| Water / wastewater / treatment | Actual network topology, pipes/inverts, pumps/tanks, boundary supplies/demands, treatment loads and service/discharge permissions | RE-12/26/27; hydraulic/process reference cases, measured calibration, independent operational validation; AC-13 |
| Electricity / infrastructure capacity | Operator topology/capacity and load assumptions, service/ROW evidence; validated power/load model with approved coupling | RE-11/29/36; conservation/reference cases and operator review; AC-13 |
| Phasing / development economics | Schedules/resources, quantity-price/time revisions, financing, absorption/utility connections and actuals | RE-29/31/36/38; spreadsheet/observed period parity, explicit schedule uncertainty; AC-07/13 |
| Bounded optimization and demand | Agreed feasible variables/objectives and uncertainty; first enumerate/constraint-solve, ML only on representative holdout-tested labels with baseline gain | AC-09/14; no missing constraint is silently dropped; no opaque single score |

Keep Next as decision/control UI and pg as metadata/ownership backbone. Move heavy imports/solvers to versioned jobs only when needed; do not run a hydraulic model while holding a project row lock. Gate coupling on explicit unit/time/geometry exchanges, conservation and repeatability. An uncalibrated model may be a conditional experiment, not a validated forecast.

## P3 — Comprehensive simulation engine (Stage 3)

1. Couple previously validated systems with explicit time/event ordering, shared demand/state, boundaries and uncertainty propagation.
2. Introduce population/developer/transport agents only where behavioral/operational observations support calibration; household census totals do not define behavior.
3. Integrate consented operational feedback and independent temporal/geographic/project validation; track drift and revalidation when data/model/rules change.
4. Expand jurisdiction/use coverage through reviewed rule packages and professional partnerships, never global automated compliance claims.
5. Profile a stated representative workload; add partitioning, render LOD, batch/distributed execution only where evidence shows it is needed. No blanket latency or city-size promise is supportable yet.

Gate: AC-15 plus continuing AC-01/08/11/13/14. Show a traced cross-system perturbation and independent validation, not simply animated buildings/traffic. Every subsystem retains a declared applicable domain and professional boundary.

## Reuse-first / do-not-build list

Reuse before replacement: Next routes, `analyze`, `assessPlacement`, physical proposal frames, Cesium/MapLibre adapters, optimistic revisions, pg transactions, snapshots, bounded Rasterio ingestion and source hashes. Do not build P0 traffic assignment, full BIM authoring, foundation/slope solver, city agents, deep-learning imagery reconstruction, generalized plugin platform, fine-tuned LLM, nationwide source warehouse or global rules engine. These cuts preserve the current Estate decision and data/professional gates; they do not delete later requirements.

# 10 — Validation and acceptance criteria

## Status and limits

These are **proposed future release gates**, not results of tests executed during this audit and not statutory/professional tolerances. Numeric thresholds below are software-fixture tolerances or proposed operational targets; survey/model accuracy limits must be set in writing by the relevant qualified reviewer for the actual property before evaluating results. No unit test can establish legal title, engineering safety or model calibration.

Research basis: R §§5–7 pp.5–9 / §10 p.12; W `Four analytics`!F2:F5; W `Rule candidates`!E2:E9. Existing tests and runtime limits are audited in [01](01-repository-audit.md). Every matrix row references at least one AC ID below.

## Cross-stage acceptance catalogue

### AC-01 — Authorized, versioned evidence (P0)

- One named pilot parcel and intended use; authorization covers every private source, analysis, retention and intended report audience. Every required dataset/rule/rate has a stable ID, immutable version/hash, publisher/document reference, dates, access class, permitted uses and explicit coverage/quality/review state.
- **100%** of outputs map to named inputs and formulas/method versions. Missing/expired/unpermitted layers are not silently substituted. Public screenshots or catalog links do not count as ingestion or commercial permission.
- Verify hashes of a retained package against raw and processed content; retain or lawfully reference every asset needed for replay. Source version changes create new packages rather than overwriting runs.
- Reviewer: data steward + property owner/legal lead; evidence: rights ledger, acquisition receipt, manifest and coverage report.

### AC-02 — Survey, coordinates and terrain (P0)

- Import a documented survey control/point dataset and approved parcel/DTM with horizontal CRS, vertical datum, units, benchmark, point roles, accuracy, and transformation details. Reject or quarantine missing datum, swapped axes, feet/metres ambiguity, impossible bounds and incompatible vertical references.
- Use **at least three independent, spatially distributed control points not used to fit a transform**; report horizontal/vertical residuals against a **pre-agreed professional error budget**. This is a proposed minimum control check, not survey certification or a claim that three points suffice for every transformation.
- Unit fixtures include a known 100 m square → 10,000 m² and explicit meter/foot conversion; deterministic geometry fixtures match within `1e-6` relative error or documented numerical tolerance. Real-data accuracy is limited by the survey, not fixture precision.
- Distinguish DSM from DTM; retain resolution/nodata and vertical corrections. A visual mesh and seven coordinate decimals do not pass this gate.
- Reviewer: licensed geodetic/civil engineer; evidence: control residual report, import log, approved surface and extent mask.

### AC-03 — GIS evidence and coverage (P0)

- Known polygons/lines test area, nearest distance, overlap, holes, multiparts, exact boundary contact and a feature crossing a footprint with endpoints outside it. Use independent projected reference calculations; proposed synthetic tolerance ≤`1e-6` relative / documented absolute epsilon, not source positional accuracy.
- Every layer reports source date, extent, nodata and overlap/coverage with parcel. Outside coverage/no road/missing hazard yields **unavailable/unknown**, never a numerical zero interpreted as safety.
- Buildings/roads compare against an independently surveyed or authorized reference sample; publish omission/commission/positional statistics and sampling basis before claiming accuracy. Counts or a source confidence threshold alone do not pass.
- Flood/fault/landslide output includes exact layer/version, segment or class, period/return-period context and limitations. Municipal exposure percentages and fault slip rates cannot be transferred to an unidentified parcel.
- Reviewer: GIS/hazard specialist; evidence: golden spatial fixtures, source sample comparison and coverage map.

### AC-04 — Reviewed rules and legal envelope (P0 screening; P1 broader rule coverage)

- Each enabled rule has authority, jurisdiction, source/effective version, applicable use/classification, measurement geometry, units, exceptions and named professional review. Candidate rules cannot emit a verified compliance result.
- Fixture set covers below/at/above thresholds, missing land class, missing legal margin, conflicting sources and superseded version. Every result is **pass / fail / unknown / conflict**; unknown hard constraints block an affirmative suitability/recommendation state.
- Specifically test water-bank classifications in the reviewed Article 51 interpretation; do not apply 3/20/40 m to every well/tank. Power corridors use operator-confirmed geometry/voltage/clearance and applicable rules, never one global width. Cropland/CLUP pixels alone cannot establish zoning or agricultural conversion status.
- Reviewer: relevant planner/counsel/geodetic/utility specialists. Evidence: approved rule cards and disposition of unknowns. Passing software fixtures is not legal compliance certification.

### AC-05 — Cut/fill and slope-screening quantities (P0)

- Synthetic 100 m × 100 m surface raised by 1 m yields **10,000 m³ fill, zero cut**; lowered by 1 m yields the reverse. A sloping wedge fixture and partial parcel mask verify integration rather than a mean-height shortcut. Proposed computational tolerance ≤0.1% for these chosen fixtures, independent of survey error.
- Nodata or incompatible surfaces produce an unavailable result unless the reviewer approves an explicit documented treatment. Report cut and fill separately, datum, integration domain/resolution and assumptions; compaction/shrink/swell/import/export/material suitability are separate supplied parameters, never hidden constants.
- Compare a real parcel's volumes to an independent engineer-approved computation within an **agreed concept-stage tolerance set before comparison**. Survey uncertainty gets sensitivity, not false precision.
- Slope and soil variability may flag investigation; retaining-wall or foundation/slope stability approval remains outside this calculation.
- Reviewer: civil/geotechnical engineer; evidence: independent surface/quantity reconciliation and limitations.

### AC-06 — Quantities and concept costs (P0 reviewed schedule; P1 BIM QTO)

- Every cost line links to reviewed quantity, unit, material/specification or activity, dated local rate, currency, source and inclusion/exclusion rule. Totals reconcile to an independent QS schedule to the currency's stated rounding unit after using unrounded intermediates.
- Fixture: 10 m³ at PHP 1,000/m³ = **PHP 10,000**, with separate waste/tax/labor/plant rules to prevent double counting. Missing rates/units produce incomplete cost, not zero.
- Cross-source permit cost and BIR zonal value are labeled benchmarks/tax basis, not actual tender or market transaction evidence.
- Same-program Design A/B comparison discloses quantity/program differences; compare gross rent separately from net cash flow.
- Reviewer: QS + architect/developer; evidence: line-by-line reconciliation and estimate scope/date.

### AC-07 — Deterministic scenario models, finance and uncertainty (P0 basic; P1 finance)

- All enabled formula inputs have units, source/assumption IDs and domain; calculations use unrounded values. Independent spreadsheet/calculator fixtures cover zero/boundary/negative or unsupported inputs and all changed outputs/callers.
- Runoff fixture: 50 mm × 1,000 m² × C=0.9 = **45 m³ event volume**. This is not peak discharge or flood depth. For a reviewed Rational Method scenario, `Q[m³/s]=0.00277778 × C × i[mm/h] × A[ha]`; verify time-of-concentration/intensity assumptions and method suitability with a civil reviewer before enabling. Forecast daily totals do not substitute for design RIDF.
- Finance fixture: −100 at t=0 and +110 at t=1 with discount 10% has NPV approximately **0** (absolute fixture tolerance `1e-8` in the fixture's currency units). State period, nominal/real basis, project versus equity cash flow; handle no-sign-change and multiple-root IRR as undefined/ambiguous rather than fabricating a rate.
- P0 low/base/high ranges state who supplied them. P1 Monte Carlo records distributions, correlations, seed, draw count and convergence check; zero parameter variance collapses intervals. No range is labeled calibrated confidence without independent outcome validation.
- Reviewer: analyst + domain/finance expert; evidence: independent calculation workbook and sensitivity provenance.

### AC-08 — Scenario semantics, persistence and reproducibility (P0)

- Persist two unambiguously named concepts A/B using current baseline/proposed IDs; observed context is not rewritten as proposal inventory. If a no-build reference is needed, document its representation rather than pretending the two-scenario contract stores three alternatives.
- Run pins project revision, immutable surfaces/layers/rates/rules, coefficient/schema/model implementation version, full inputs and availability warnings. Save/reload/export reproduces outputs within the declared numeric tolerance; stochastic runs additionally pin seed.
- A deliberately stale PATCH/run fails with 409; another workspace cannot access project or private source references. Later edits/source updates do not mutate saved results. Migrations retain readability and meaning of old schematic/reference runs.
- Latest-30 display and physical history retention/paging are separately specified. Review delete/backup policy before licensed/private input retention.
- Reviewer: application lead + analyst; evidence: targeted storage/API/export/replay fixtures. Do not execute against production DB.

### AC-09 — Defensible prescriptive comparison (P0; P1/P2 search)

- Two architect-reviewed layouts have the same stated program/GFA or explicitly disclosed differences; objectives, budget and constraints are agreed before comparison.
- Independent validator checks each candidate's parcel/rule violations and unknowns. A candidate with an unknown hard constraint is **conditional/hold**, not feasible; optimizer cannot “solve” missing evidence by ignoring it.
- Simple exhaustive cases recover known admissible/dominated/non-dominated alternatives. Recommendations cite quantities/cost/rules and preserve trade-offs; no hidden single-score weighting or autonomous approval.
- Reviewer: architect/civil specialist + decision owner; evidence: candidate table and signed decision rationale.

### AC-10 — Actual property workflow / builder acceptance (P0)

- One real authorized property, two reviewed layouts, source/constraint visualization, numeric/keyboard and drag editing, concept quantities/cost driver explanation, saved revision and export are demonstrated through the actual application.
- Test desktop and mobile layouts using the project's existing 1440/1024/390 px conventions; preserve fallback/error, keyboard, focus and reduced-motion behavior. Show proposal bounds versus legal envelope and missing data with text, not color alone.
- Reviewer can trace each displayed number to input/unit/source/method and explicitly distinguish screening from design. Developer records advance/hold/reject rationale; no permits or safety certification claimed.
- Evidence: supervised session/dossier plus targeted e2e and accessibility checks after implementation. No new UI was built or visually verified in this audit.

### AC-11 — Private data and shared-deployment security (before shared private intake)

- Authenticated identity/membership and least-privilege asset authorization, explicit cookie/origin/proxy handling, quotas/rate limits, file type/size validation, retention/deletion, backups and access audit exist before shared private documents enter the service.
- Negative tests cover unauthenticated/cross-project asset/report access, forged or revoked capability, oversize/malformed ingestion, unauthorized review promotion and abusive workspace/run creation. TLS policy/disabled-encryption exceptions are documented and approved.
- Reviewer: security lead + data owner. A local controlled demonstration boundary must be explicit if full shared deployment is not being tested; current bearer cookie is not sign-in or recovery.

### AC-12 — IFC and professional design ingestion (P1)

- Declare supported IFC version/exporter/use subset before implementation. Process one licensed technical sample **and one authorized real project**; reject unsupported content with reasons. Preserve GUIDs, revision, units, local origin/rotation and georeferencing; reference files remain private.
- Architect/QS reconciles footprint/GFA, modeled elements, materials and measured quantities against an approved schedule. Verify opening deductions, net/gross rules, duplicates, unit conversion and coordinate controls; geometry-only meshes do not count as semantic BIM import.
- Unsupported/omitted elements are enumerated; no claim of arbitrary DWG/PDF understanding. Professional author supplies or approves any manual mapping.

### AC-13 — Engineering subsystem calibration (P1/P2)

- Drainage/water/wastewater/power/transport modules each declare governing equations, topology, boundary conditions, timestep/design conditions, required observations and numerical scope. Validate analytic/reference cases, units and conservation; reviewer predefines residual/error tolerances.
- Calibration uses measured local observations; independent withheld storms, counts or operational periods evaluate predictive skill. Report error and applicable domain before release; uncalibrated results remain conditional scenarios.
- Supply/connection/discharge/ROW status is confirmed separately by the operator/authority; modeled capacity is not permission. Site geotechnical design needs approved field testing and specialist review.
- Reference implementation, mesh/timestep sensitivity and coupled boundary exchanges are recorded. Reviewer: responsible discipline engineer; benchmark/validation dataset must be lawfully held.

### AC-14 — Statistical/ML, deep learning and LLM gates (P1 optional; later learned models)

- ML/DL: rights-cleared representative labels; preregistered decision metric and minimum acceptable improvement over a useful deterministic/statistical baseline; spatial/temporal/project holdouts, leakage/duplicate controls, subgroup/coverage/error reporting and calibration where claimed. No numerical accuracy target is invented before a decision loss and dataset exist.
- LLM: proposed review corpus of **20 grounded numeric/citation questions, 10 unavailable/unsupported questions, and 10 adversarial/cross-project questions**. Require exact agreement with authoritative tool numbers/units, resolvable cited versions, abstention on every unavailable case, and no unauthorized tool/source access. This is a proposed release fixture, not a guarantee about all future prompts.
- Retrieved content is untrusted; model cannot approve rules, invent measurements or submit a professional decision. Log tool arguments/results and human review. Document model/provider data-retention rights and prevent private-plan disclosure.
- Reviewer: AI lead + domain/data/security reviewers.

### AC-15 — Coupled comprehensive simulation and scale (P3)

- Explicit cross-subsystem units, timestep/event order, geography, conservation and state schema; seeded replay, convergence/timestep-sensitivity and independent operational validation precede realism claims.
- Set a representative AOI/agent/network workload and decision-error, latency, memory and render-performance budgets **before** optimization. Validate scaled-down cases first; a detailed city animation alone never passes fidelity acceptance.
- Demonstrate one coupled perturbation (e.g., development occupancy changing utility load and transport demand) with traceable mass/energy/flow accounting and observed validation where a forecast is claimed. Human/market behavior remains a calibrated model, not physical law.
- Reviewer: subsystem engineers + simulation architect + decision owner; evidence: versioned benchmark and independent validation report.

## Release gates

| Gate | Required ACs | Cannot be claimed until met |
|---|---|---|
| P0 / Stage 1 site comparison | AC-01–10; AC-11 if shared private intake | Defensible property-level screening demonstration, not professional/legal approval |
| P1 / Functional planning product | P0 plus AC-11/12 and relevant expanded AC-04/07/13; AC-14 only if AI ships | Authorized professional workflow and supported import/calculation scope |
| P2 / Stage 2 interconnected development | Relevant calibrated AC-13, expanded AC-09, AC-14 only for learned modules | Validated subsystem interactions for specified conditions |
| P3 / Stage 3 comprehensive engine | AC-15 plus continuing subsystem/data/security gates | Only the measured scenario/scale/domain validated; no worldwide compliance or unlimited realism claim |

## Audit-time verification boundary

Only deliverable structure, CSV coverage, local reference existence/line bounds, workbook-to-CSV consistency and retained-source checksums are candidates for the final offline integrity check. Its observed result is reported at delivery. None of the product-release gates above was executed; no current test pass, live provider availability or engineering accuracy is asserted.

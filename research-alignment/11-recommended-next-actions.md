# 11 — Recommended next actions

All actions are recommendations for the team after this read-only audit. No production patch, external request, assignment, purchase or commit was made. Read [00](00-executive-summary.md) for decision context; row-level backlog/input sources are in [03](03-requirements-traceability-matrix.csv).

## Ordered action queue

| Order / proposed owner | Action and concrete artifact | Why now / acceptance |
|---|---|---|
| 1 / Product lead + developer | Record a new dated Estate scope decision, pilot intended use/customer and one-parcel A/B decision. Acknowledge but preserve old LOCKED traffic-first note; authorize later updates to current product/research navigation | Resolves B-01 and prevents franchise/infrastructure requirements driving implementation. This audit follows the latest brief but does not alter governance history |
| 2 / Developer/landowner + surveyor | Select the actual property, obtain authority to use title/survey/plan evidence, boundary, brief and report audience. Set local-controlled versus shared-deployment boundary | Unblocks every site-specific item; no sample/synthetic geometry can satisfy the real-property gate. AC-01/02/11 |
| 3 / GIS + planner/legal + utility disciplines | Build one small rights/evidence register for actual zoning/ordinance/classifications, current hazards, legal water margins, power ROW and water/sewer status; document each unavailable/conflicting requirement and responsible authority | Highest-value acquisition is parcel/survey/regulatory/utility evidence, not a paid map subscription. Unknown hard constraints remain hold. AC-01/03/04 |
| 4 / App lead + GIS | Design minimal parcel/survey/rules/version input contracts and migration fixture against current Project/Run. Fix capability/model-version documentation/API drift as a narrowly scoped first implementation task after approval | Current types have rectangles/context ID only; snapshots/hashes are reusable. Do not redesign the whole database or replace renderers. AC-08 |
| 5 / Surveyor + civil engineer | Obtain control points/breaklines, reviewed existing/proposed DTM, CRS/vertical datum and agreed concept-quantity tolerance; prepare bounded import package | Unblocks defensible cut/fill; retained GLO-30 DSM remains context. AC-02/05 |
| 6 / Architect + QS | Supply two comparable authorized layouts and reviewed footprint/GFA/levels/quantity schedule, material/spec/activity units and dated local rates; define cost exclusions/program differences | Enables concept cost without pretending current massing is BIM. P0 controlled CSV mapping; P1 supported IFC subset. AC-06/09/12 |
| 7 / App/GIS/frontend implementers | Build P0-02–07 from [08](08-implementation-roadmap.md): immutable inputs, reviewed constraints, survey geometry, earthwork/cost decomposition, evidence states and A/B report | Reuse shared validation, editor, pure functions, snapshots and manifests; separate authoritative server calculation from display. AC-01–09 |
| 8 / Developer + architect/civil/QS reviewer | Conduct actual UI comparison on the real property; inspect independent quantities/costs and unknowns; record advance/hold/reject and next professional work | Validates the decision rather than attractive graphics. AC-10; no permit or safety certificate |
| 9 / Product/security/domain leads | Decide P1 supported file/jurisdiction/user scope based on the session, implement private collaboration/IFC/finance, and establish consented actuals; defer P2 engines until inputs/calibration exist | Converts a trustworthy demonstrator into a functional product without premature simulation/AI complexity |

## First implementation tickets to write, not apply in this audit

1. **Capability/provenance contract:** reconcile `atlan/web/src/lib/atlan-model.ts:8` versus `atlan-store.ts:166-174`; review callers of stale `api/map-config/route.ts:1-7` before retiring/changing it. Bind schema/model/coefficient/source versions and migrate saved documents. Tests assert public outputs, not string duplication.
2. **Property evidence domain:** extend `atlan-types.ts:44-97` with explicit parcel/surface/rule references and evidence status, preserving old schematic meanings. Private files never go under current `web/public/geodata`.
3. **Authoritative geometry boundary:** implement verified survey import/control checks and approved metric polygon operations, including holes/multiparts. Do not repurpose `geography.ts:28-62,108-113` as a survey-grade kernel.
4. **Reviewed constraints:** extend `placement-rules.ts:46-84`/server validation with input-driven parcel/jurisdiction checks. Keep existing assumed 3 m roads / 5 m water lines visibly distinct from legal margins and unknown states.
5. **Surface and cost engines:** surveyed surface differencing, reviewed schedule/rate lines, exact delta and named sensitivity. Reuse `analyze` orchestration and `saveRun` snapshot pattern; do not put heavy processing inside its transaction/row lock.
6. **Property comparison surface:** show observed context, legal envelope, terrain, A/B meanings, sources/unknowns and reviewer-ready export in existing canvases/panels; preserve numeric/keyboard/fallback/mobile behavior.

Ticket prerequisites and measurable gates are P0-01–08 / AC-01–10; security gate AC-11 precedes shared private intake. New tests should target actual numerical/geometric/authorization behavior and affected consumers. Existing scripts in `web/package.json:5-19` identify available checks, but the correct narrow check depends on the eventual code change; this audit did not run or modify them.

## Acquisition decisions not to make yet

- Do not purchase Meteomatics/xMap or make Google billing a POC prerequisite. Verify the precise user decision, AOI sample, rights and quality first.
- Do not replace the working Earth Search/OSM pipeline just because the research recommends MPC/Open Buildings. Compare licensed, independently checked local evidence first.
- Do not train ML on municipal summaries, infer house geometry from 10 m Sentinel, or use a language model for engineering arithmetic.
- Do not schedule comprehensive city simulation before real survey/rules/quantity lineage and one validated site decision exist.

**Next build, in one sentence:** turn the existing rectangular sandbox into a versioned, survey- and rule-backed two-layout property comparison, then prove quantities and explanations with the professionals who own the decision.

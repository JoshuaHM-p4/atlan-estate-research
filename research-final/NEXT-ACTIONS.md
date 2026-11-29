# Continuation handoff — Atlan Estate

**Purpose:** turn verified research into bounded work without confusing software readiness with real-property readiness. No product work, acquisition, professional approval or agency contact is performed by this handoff. Owners are proposed **roles**, not assigned or notified people.

Baseline: product `1878f70b55f12a0503f679d4e4895b32e278abb4`. Use the [44-row register](pending-research-register.csv) and [151-source register](verified-source-and-access-register.csv) as the detailed evidence chain. Original [blockers/decisions](../archive/research-alignment/09-blockers-and-open-decisions.md) and [15 acceptance criteria](../archive/research-alignment/10-validation-and-acceptance-criteria.md) retain their IDs. A static code observation is a reason to write a focused fixture, not a claim a runtime defect was reproduced.

## 1. Next five implementation tasks — safe without private property data

These tasks can use existing public/sample context and isolated analytic fixtures **only to validate software**. They must not label a synthetic or retained study square as a real parcel, generate missing site evidence, issue affirmative suitability, or claim the real P0 gate passed. Inspect affected callers before any future exported-contract change; run only targeted checks after implementation.

| Order / task | Proposed owner; evidence and IDs | Implementation boundary / dependencies | Acceptance for this task, not a property approval |
|---|---|---|---|
| I-01 — capability and model-version truth | App lead; X-02/X-03, B-12, AC-08; `atlan-model.ts`, `atlan-store.ts`, map-config and health routes | Reconcile known health/model labels and stale capability response; inventory callers before changing/removing contracts. No new provider or simulation feature | One explicit supported capability/version contract; callers agree; existing stored run meanings retained; focused API/model fixtures |
| I-02 — scenario identity instead of array position | App/frontend lead; X-03, B-01/B-12, AC-08/09/10; P08/P18/P44 | Select/canonicalize baseline/proposed by ID; preserve existing scenarios and user names. Do not silently reinterpret the empty-proposal reference as two approved architectural concepts. Independent of actual parcel acquisition | Reversed input order cannot swap original/proposed results, labels or delta signs; save/export/UI agree. No third scenario is invented |
| I-03 — explicit analytical availability | App/GIS lead; RE-06/17/21, X-02/X-03, B-12, AC-03/07/08/10; P02/P04/P44 | Preserve unavailable reasons through calculations, aggregates, comparison styles and exports. Distinguish empty applicable set, outside/partial coverage and measured zero; define intentional aggregate semantics before changing them | Focused no-building/no-road/outside-coverage/night cases never style unknown as a favorable zero. This does not add hazard/legal coverage |
| I-04 — versioned analytical input/run contracts and migration | App/GIS/data steward; RE-01/05/24/37, X-01/X-02, B-03/B-04/B-08/B-12/B-13, AC-01/02/04/08/11 | Typed parcel/dataset/CRS/rule/rate references, rights/review states, schema/coefficient versions, complete run bindings and migration/read validation. Current pg/repository architecture remains. Do not ingest real private files until I-06; no fake authoritative rules or coordinates | Old schematic/reference runs remain readable with original meaning; immutable input version changes create new runs; missing CRS/rules/rights stay unknown/quarantined. Schema/manifest fixtures do not prove a real parcel |
| I-05 — unrounded computation versus displayed results | App/analyst lead; RE-31/38, X-02, B-07/B-10/B-12, AC-06/07/08; P02/P05/P44/P45 | Preserve raw values for deterministic differences/line totals; apply currency/display rounding only at defined output boundaries; version resulting model/API schema and maintain old snapshots. Depends on agreed I-04 versioning for persisted output changes | Independent numerical fixtures reconcile exact contributions and rendered totals within declared rounding policy. No fabricated BOQ, actual rates, cash-flow assumptions or predicted market results |

I-01–03 can be scoped independently; I-04 defines persistence/contracts before I-05 changes saved analytical output. Each needs a separate implementation review; this research update changes none of that code. I-02/I-03 concerns are statically evidenced, not previously executed regression failures.

## 2. Required security and evidence-state foundation

| Task | Role / dependencies | Traceability and exit |
|---|---|---|
| I-06 — explicit local versus shared-private security boundary | App/security/data owner; audience/threat/retention decision O-10. A controlled local demonstrator is a documented boundary, not production identity | X-02/X-06, RE-01/29/36, B-08/B-13, AC-01/08/11. Before shared private intake: identity/membership, private asset authorization, quotas, origin/proxy/TLS policy, retention/revocation/deletion, backups and audit; cross-project negative fixtures |
| I-07 — reviewed-rule and hard-constraint state evaluator | App/GIS + planner/counsel; I-04 contracts. Generic evaluator/threshold/exception fixtures may proceed, but real rules wait for D-03/V-02 | RE-11/12/24/25/27/37, X-03, B-03/B-06/B-12, AC-04/09. Pass/fail/unknown/conflict with versioned applicability; unknown hard constraints block affirmative recommendation, not necessarily exploratory editing |

Keep current `assessPlacement` sandbox buffers visibly distinct from legal/engineering margins. Never promote a source listing, numeric floor cap or collision-free placement into a professional verdict.

## 3. Blocked by actual acquisition — no synthetic substitute

| Task / dependency | Evidence to acquire; responsible role | RE-/X-, blocker and AC IDs |
|---|---|---|
| D-01 — select and authorize pilot | Developer/owner + product lead: real lot/title reference, lawful permission, intended use/program, jurisdiction, two-layout decision and review audience; record Estate scope decision preserving historical freeze | RE-01, X-03; B-01/B-02/B-08; AC-01/09/10 |
| D-02 — verified survey and ground | Geodetic/civil/geotechnical professionals: approved polygon, controls/independent checkpoints, raw survey provenance, horizontal/vertical datum and units, breaklines/DTM, relevant boreholes/groundwater and agreed error budget; D-01 first | RE-03/04/05/13/14/28, X-01; B-04/B-08; AC-01/02/03/05/13 |
| D-03 — legal, hazard and agricultural constraints | LGU/planner/counsel, surveyor and relevant authorities: actual ordinance/map, applicability/classifications, title/access restrictions, surveyed margins, current fault/flood/landslide coverage, agriculture/irrigation/conversion evidence; D-01 and relevant D-02 geometry | RE-07/08/09/10/11/12/21/24/25/37; B-02/B-03/B-05/B-06/B-08; AC-01/03/04/09 |
| D-04 — utility/drainage/design-storm evidence | Civil/MEP/utility operator and authorized agency channels: confirmed ROW/service/capacity, water permits/yield, receiving-water/discharge basis, surveyed catchment/drains/outfalls and appropriate PAGASA RIDF. No request sent by this package | RE-06/11/12/15/16/26/27; B-05/B-06/B-08; AC-01/04/07/13 |
| D-05 — comparable designs, grading and reviewed prices | Architect/civil/QS/developer: two authorized comparable concepts/GFA/levels, proposed surfaces, reviewed quantities/specifications/measurement rules and dated local rates/exclusions; D-01–03 and approved input/security boundary | RE-28/29/30/31/32/38, X-03; B-07/B-10/B-13; AC-05/06/07/09/10/12 as applicable |
| D-06 — financial and actual-outcome evidence | Developer/finance/appraiser/operator: decision horizon/return definition, land market evidence separate from tax/zonal values, phased CAPEX/OPEX/financing, sales/rents/absorption and consented actuals with independent holdouts | RE-33/34/35/36/38, X-04/X-05; B-10/B-11/B-13; AC-01/07/11/13/14/15 as applicable |

Unknown/unavailable D-02–05 conditions may allow transparent exploratory comparison, but not a declaration of site feasibility or that AC-01–10 have passed. Use [unsent request drafts](acquisition-and-validation-requests.md) only after actual owner/access authorization.

## 4. Remaining targeted research (not a new full audit)

| Task | What remains / responsible role | Dependencies and traceability |
|---|---|---|
| R-01 — qualify exact selected assets and rights | GIS/data steward/legal lead: exact release/tile/collection/AOI, coverage/nodata/accuracy and six rights dimensions, with documentary evidence. Existing S records retain original date/access grade | D-01/use/audience; RE-02/03/06/07/13/17/18/19/20/21/32/34, X-02; B-08/B-14; AC-01/02/03 |
| R-02 — applicable local rules and current instruments | Planner/counsel/discipline specialists: current applicable ordinance, IRR/amendment hierarchy, legal measurement geometry and exceptions. National desk evidence is not parcel applicability | D-01/03; RE-11/12/24/25/27/37; B-03/B-06/B-08; AC-04 |
| R-03 — validate workflow and estimate acceptance | Product researcher + developer/architect/surveyor/civil/QS/LGU: actual observed workflow, supported output/import subset, acceptable concept estimate/control errors and decision loss. Prepare protocol now; interviews/results remain unperformed | RE-29/30/31/36/38, X-03; B-02/B-07/B-10/B-11; AC-02/05/06/09/10/12 |
| R-04 — supported design/survey formats | Architect/QS/GIS: obtain permitted real exporter examples, choose declared IFC/georeference/quantity and survey CSV/LandXML subset. Technical fixtures may test parser behavior, never stand in for real design | D-02/05 and I-06 for private sharing; RE-05/29/30/31, X-01; B-04/B-07/B-08/B-13; AC-02/06/11/12 |
| R-05 — optional providers and later calibration | GIS/analyst only if a specific decision demonstrates need: exact lawful Open Buildings/MS/MPC sample, weather or xMap coverage/value; independent reference observations/holdouts before forecast or accuracy claims | RE-15/19/20/22/23/34/35/36, X-04/X-05/X-06; B-09/B-11; AC-01/03/13/14/15. No P0 purchase/ML dependency |
| R-06 — historical reproduction and original report follow-up | Research lead: original PDF/full context interpretation or corridor calculation reproduction only if a current decision depends on it. Integration checks file hashes/cell parity but does not reproduce municipal analyses or upgrade prior source-review claims | RE-02/08/19/34, X-02; B-14; AC-01/03. Historical final-package limitations remain dated, not silently erased |

## 5. Professional validation gates

- **V-01 / survey and terrain:** qualified geodetic/civil review of controls, transforms, vertical reference, error budget and surface representativeness; RE-01/03/04/05/28, X-01, B-04, AC-02/05. Numerical fixtures cannot establish survey accuracy.
- **V-02 / applicable constraints:** planner/counsel and relevant authority/operator review of rule applicability/margins, zoning/agriculture/access/ROW and exceptions; RE-08/09/11/12/21/24/25/27/37, B-03/B-05/B-06, AC-03/04/09. Software passing a candidate rule is not legal clearance.
- **V-03 / earthwork, hydrology and ground:** civil/geotechnical/hydrology specialists compare independent site quantities/methods, drainage/storm/ground assumptions, shrink/swell/material suitability and investigation needs; RE-06/13/14/16/26/27/28, B-04/B-05/B-06, AC-05/07/13. No foundation/retaining stability from massing/DSM.
- **V-04 / design, quantities and economics:** architect/QS/finance/appraiser reconcile authorized geometry/material/quantity/rate scope and independent cash flow; RE-29/30/31/32/33/38, B-07/B-10, AC-06/07/12. Gross rent is not NPV/ROI or demand.
- **V-05 / actual P0 decision:** developer with responsible specialists reviews one real site's same-program A/B dossier, unknowns, provenance and advance/hold rationale; RE-01/24/28/29/31/37, X-02/X-03, B-02–B-08/B-12/B-13, AC-01–10 plus AC-11 for shared private use. No app-issued permit, professional sign-off or engineering compliance claim.

## 6. Proposed continuation sequence

1. Begin I-01–03 and scope I-04/05 using only isolated software fixtures and existing sample context; preserve current renderer/API/project behavior unless the targeted correction explicitly changes it.
2. In parallel, product/developer resolve B-01/B-02; data/legal/security roles establish lawful intake and I-06 boundary before private evidence arrives. Prepare interview/request protocols without claiming contact/results.
3. Acquire D-01–05, perform R-01/02/03/04 and V-01–04, implement the corresponding approved parcel/rule/terrain/quantity seams only when real inputs support them.
4. Execute supervised V-05 with reproducible authoritative inputs and explicit holds. Archive run/model/data/ruleset versions; keep original studies and old snapshot meanings.
5. P1 adds supported semantic IFC/private collaboration/financial scope. P2/P3 calibrated networks/coupling/agents and optional AI wait for observations, rights and acceptance gates; preserve Next.js/React/TypeScript/PostgreSQL/Cesium/MapLibre/SVG.

No deadline, budget, agency response, coverage permission or accuracy threshold is invented here. The next coding phase must state its exact behavior/consumer changes and run the narrow project checks after its last edit; the research integration does not substitute for that future implementation verification.

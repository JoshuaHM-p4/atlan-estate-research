# 07 — Customer workflow alignment

**Status:** recommendations and discovery hypotheses, not interviewed customer facts. Research basis: R §8 p.10; W `Customer workflow`!A2:F9; S slide 9. Reference definitions: [02](02-research-scope-reconciliation.md).

## Actual starting point

`atlan/web/PRODUCT.md:5-13` and `web/src/lib/atlan-types.ts:12-58,81-97` support saved projects, two editable footprint scenarios, generic assumptions, context and reports. They do not represent titles, legal parcels, professional approvals, engineering observations or BIM elements. A cookie workspace is not a developer's multi-person project account (`web/README.md:67-73`).

| Step / responsible role | Customer input and decision | Reuse now | Required Estate addition / review artifact |
|---|---|---|---|
| 1 Acquire / developer | Authorized lot/title, intended use, access, price; reject/hold/proceed to study | Project location, area and source-backed context | Private evidence intake; legal polygon and title reference; acquisition due-diligence checklist. Counsel/surveyor assesses title, encumbrances and access; app does not certify ownership |
| 2 Survey / geodetic engineer | Relocation/topographic survey, controls, total-station/RTK observations | Latitude/longitude display and geographic proposal placement | Explicit source CRS, units, vertical datum, benchmark, accuracy, point roles and approved boundary/DTM. Deliver transformation/control-point report before quantities |
| 3 Investigate / civil and geotechnical specialists | Flood/fault layers, boreholes, groundwater, rainfall, utility capacity | Context layer and placement-evidence UI pattern | Evidence coverage/age and unresolved risks; site investigation report. A hazard portal screenshot is not a design analysis |
| 4 Concept / architect and planner | Development brief, legal parcel, enforceable zoning, site plan, program/GFA | Move/resize buildings, floor count, original/proposed comparison | Reviewed constraint envelope, footprint import, FAR/coverage/height and access checks. Keep existing surroundings separate from proposed work |
| 5 Engineer / civil, structural, MEP | Existing/proposed surfaces, drainage assumptions, utility network options, approved plans | Independent geometry and pure-calculation module pattern | P0 cut/fill and screening demands; P1 engineering import/review; P2 network solvers. No structural adequacy or slope stability from massing |
| 6 Estimate / QS | Reviewed BOQ, material specs, labor/plant rates, waste, local date/currency | Construction-cost/rent assumptions and comparison/report views | Line-item quantities, rates, exclusions, contingency and sensitivity; signed reconciliation to quantity schedule. Gross floor area cost is not a BOQ |
| 7 Underwrite / developer-finance | Land, phased CAPEX, OPEX, financing, taxes, rent/sales, absorption and hurdle | Two scenarios, save and report | P0 transparent compared concept costs; P1 cash-flow NPV/ROI and qualified IRR; distinguish tax/zonal value from market evidence |
| 8 Review / LGU and licensed reviewers | Drawings, source/current rule versions, permits and professional opinions | Downloaded run snapshot and inspectable methods | Evidence dossier with pass/fail/unknown/conflict, reviewer and date. Export supports review; not a permit or legal compliance certificate |
| 9 Construct / operate / manager | Actual spend, schedules, occupancy, metered utilities and as-builts | Saved immutable run history | Consented actuals joined to correct design revision and period; forecast-vs-actual and later calibration. No post-development ingestion exists |

## Smallest defensible session

1. Operator opens one **authorized real parcel**, verifies mapped CRS/control/units, and sees unknown or stale layers before editing. Keep the retained Capas study as an explicitly illustrative sample, not the acquired parcel.
2. Reviewer approves which site restrictions are represented and which remain unresolved. A concept comparison may run with unknowns, but may not issue affirmative suitability or a regulatory-clearance verdict.
3. Architect places **Design A and Design B with the same program/GFA**. Current scenario IDs are only `baseline` and `proposed` (`atlan/web/src/lib/atlan-types.ts:27-33`); P0 can label these Original design A / Alternative B. Existing observed features remain context, not the editable A scenario. Preserve a documented no-build reference where required; do not pretend there are three persisted scenarios.
4. Compare buildable-envelope conflicts, earthwork quantities from surveyed surfaces, reviewed concept-cost lines and sensitivity. Identify *why* the layouts differ, rather than rewarding less development accidentally.
5. Show admissible alternatives and exclusions. Unknown hard constraints mean **hold pending review**, not automatic feasible. Developer chooses whether to advance to professional design.
6. Save one revision-pinned run and export inputs, units, sources/rights, model and rule versions, missing evidence, outputs, assumptions and reviewer scope. Reopening must reproduce the same result from retained inputs.

Gate: AC-01–AC-10 in [10](10-validation-and-acceptance-criteria.md). This is concept screening and trade-off support, never construction-ready design.

## Vocabulary to validate, not blindly rename into UI

| Domain | Candidate terms | Clarification needed in interviews |
|---|---|---|
| Acquisition | due diligence, encumbrance, relocation survey, highest and best use | What evidence triggers reject versus hold? Who signs? |
| Geodetic | total station, RTK, PRS92, benchmark, traverse, tie line | Exact exported files, CRS, units, datum transform and control tolerances |
| Architecture | site development plan, BIM, IFC, GFA, FAR, lot coverage, RROW | Which area definitions count by ordinance? What is a useful concept-detail level? |
| Civil/geotechnical | cut/fill, grading, slope protection, SPT, bearing capacity | Which decisions may use preliminary values; what requires field/signed analysis? |
| Hydrology/MEP | RIDF, catchment, invert, STP, demand, easement | Design storm and receiving-water conditions; which authority confirms capacity? |
| QS | BOQ, BOM, quantity takeoff, unit rate, contingency | Element measurement rules, net/gross quantities, exclusions, acceptable estimate variance |
| Finance | CAPEX, OPEX, NPV, IRR, ROI, absorption | Decision horizon, cash-flow timing, investment target, nominal/real basis |
| Approval | CLUP, zoning ordinance, locational clearance, ECC, development/building permit | Which current authority documents govern this parcel and use? |

## Discovery and validation protocol

**Proposed minimum:** one developer, architect/planner, geodetic engineer, civil/geotechnical reviewer, QS and relevant LGU reviewer; utility specialist for service constraints. This is a stakeholder coverage target, not statistically representative market validation.

Use the W `Customer workflow` F-column questions; additionally observe an existing real project and request anonymized example files with permission. Record role, current task/time, decision, input format, failure cost, output acceptance criteria, required approver and permission to quote. Ask each reviewer to assess the same two-layout dossier; record disagreements rather than averaging them away. Success is a decision and evidence trail they can interpret, not a favorable usability rating alone.

P0 may use one supervised local operator. Before uploading real private titles/plans into any shared or deployed service, require identity-based authorization, least-privilege file access, retention/backup/deletion policy and explicit project rights. Do not confuse the current anonymous cookie isolation with professional collaboration security.

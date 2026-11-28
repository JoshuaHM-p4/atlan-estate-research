# Atlan Estate — Draft acquisition and validation requests

**Revision:** 2.0 · 2026-11-27. Original 44-row matrix and actual product code verified against product commit `1878f70b55f12a0503f679d4e4895b32e278abb4`; research head `a9335833906cdbbd4fc628439fe7ac701ab2a2f5`. Direct pinned static inspection, not runtime execution. S01–S69 retain their earlier check dates; A00–A16 are research evidence and P01–P65 are direct product/repository evidence. See completion report for limits. Internal drafts only; no requests submitted. Owner authorization required.

## Common request header

Subject: Request for authorized evidence for preliminary development feasibility — [project reference / municipality / lot number]

Purpose: Evaluate the proposed development using Atlan Estate for preliminary planning and feasibility, subject to qualified professional review. Please identify the current authoritative version, validity, applicable scope, limitations and acquisition procedure. Please indicate any fee, permission, confidentiality and permitted-use restrictions before delivery. We do not seek a permit decision from this research request.

Include: authorized representative and contact; property and lot/survey identifiers; AOI polygon/coordinates with CRS; proposed use and phase if known; requested formats and date range; requested response and metadata; proof of authority where required. For each supplied artifact, ask whether commercial analysis, storage/retention, client display, redistribution, derived output, LLM retrieval and ML training are permitted; keep credentials and personal identifiers out of shared research. Request secure channel for restricted documents. No implied consent. Ask issuer to identify superseded documents and pending updates.

## R01 — Developer / owner / land counsel (T01,06,18,19,21,31)

- [ ] Identify one authorized property, municipality/barangay, lot number and development objectives; establish boundary of analysis and proposed use/occupancy, scale, phases and intended client decisions.
- [ ] Written authority for obtaining documents, survey/field access and internal processing; permitted-use/retention and sharing conditions; owner contact via secure channel.
- [ ] Certified current OCT/TCT/CCT including annotations, title references, lot technical descriptions, approved plan, deed/lease/option if relevant, tax declaration as supporting record, ROW agreements and encumbrances; attorney reconciles ownership and authority.
- [ ] Prior site studies, permits/denials, planning approvals, DAR conversion/exemption/tenure history, environmental clearances where applicable; disclose pending disputes and conditions.
- [ ] Development brief, actual authorized drawings/BIM revision, business model and cash flow assumptions; distinguish requested and existing evidence. Obtain authorized market records and cost/financing documents.
- [ ] Research repository alignment access and 44-ID mapping restored; optionally supply locally readable report PDF for independent page/text checks, only for the remaining independent PDF check; the pinned product source has now been verified. Do not delay pilot authorization for this.

Acceptance: verified evidence manifest, authority and project definition; counsel and developer sign off source use, title issues and unresolved restrictions; original RE-/X- mapping reconciled.

## R02 — Geodetic engineer / NAMRIA / DENR-LMB / LRA (T01–04,07)

- [ ] Certified title and approved cadastral/isolated survey plan with technical description, lot data computation, adjoining lots, monuments and relevant survey case IDs. LRA eSerbisyo/RD for title; DENR regional office/LMB or appropriate LRA survey service for plan. Request applicable current charter and charges first (S01–02).
- [ ] Signed relocation/topographic survey and discrepancy report. Provide adjusted points CSV, raw total-station job observations and RTK logs/RINEX where available, feature-coded linework DXF/DWG, ground points, breaklines, survey date and instrumentation.
- [ ] Provide PRS92/project zone or local CRS WKT, grid-to-ground factors, units, datum/reference frame and epoch; vertical datum, reference benchmark IDs, GNSS antenna heights, geoid model and version; NAMRIA control certifications/description sheets and leveling/traverse closure, independent checkpoints.
- [ ] Provide metric DTM/TIN or GeoTIFF with extent, interpolation, native spacing, mask and accuracy QA; surveyed road/river/drainage margins, inverts, top/bottom banks, channels, adjacent catchment where authorized. Include separate DSM if available.
- [ ] Specify professionally accepted positional/vertical accuracy and fit-for-purpose limits, validated transformation and boundary correspondence; resolve mismatches in writing.

Acceptance: all source/control metadata complete; surveyor-approved residuals, independently checked surfaces and legal geometry reconciliation; no unexplained datum/height mismatch.

## R03 — LGU planning/zoning, assessor, OBO and relevant permitting bodies (T05–10,13,19)

- [ ] Certified enacted zoning ordinance, all amendments and effective dates, adopted CLUP/zoning map with CRS and map legend, parcel-specific zone/locational clearance and applicable overlays. Ask for use/occupancy, frontage/road width, setbacks, allowable FAR/definition, height, lot coverage, parking, exceptions and approval steps. Request machine-readable layers only if permitted; signed map and clauses otherwise.
- [ ] Applicable building code IRR/referral codes and interpretation from OBO; ask whether additional subdivision, fire, accessibility, environmental, heritage, protected area or other review is triggered by proposed development.
- [ ] Confirm legal road/ROW, easements, flood-control constraints, relevant outfall jurisdiction, drainage design criteria (storm return periods, allowable release, tailwater, connection requirements) and existing drainage as-builts where releasable.
- [ ] Request effective approved SMV, date of adoption and transition status under RA 12001; verify applicable tax basis with assessor/BIR and counsel; no appraisal substitution.

Acceptance: certified local rule set and reviewer sign-off for each applicable rule and exclusion; exact mapped zone and property applicability established. Unknowns explicitly recorded. No local ordinance can be selected without jurisdiction.

## R04 — DAR, DA/BSWM, NIA and DENR (T06,11)

- [ ] Ask DAR for current consolidated conversion/exemption rules and checklist, tenure/CARP coverage and issued conversion/exemption order or determination for the actual lot; distinguish LGU reclassification from conversion.
- [ ] Ask DA/BSWM for current NPAAAD/SAFDZ and land suitability/classification certifications; request GIS layer version, native scale/CRS/metadata and use conditions.
- [ ] Ask NIA for certified irrigated/irrigable status, funded or rehabilitation project coverage, canal/maintenance ROW and effects on existing service. Request operator-approved geometry, not a map screenshot.
- [ ] Ask DENR for relevant land classification, protected areas and environmental assessment applicability; obtain any other competent authority review as applicable.

Acceptance: property-specific written status for full AOI, current rules reviewed, conflicts reconciled. Regional agricultural/soil maps are not permission to convert.

## R05 — PHIVOLCS, MGB, PAGASA; civil/hydrology/geotechnical engineers (T09–11,14)

- [ ] Fault map layouts/data, mapping year and scale, relevant segments and uncertainty; request formal site hazard assessment if required. MGB flood/landslide susceptibility layers with legend, mapping scale, native dates, model assumptions and limits; distinguish coverage/no-data and event/return-period maps.
- [ ] PAGASA station selection and RIDF table/curve, record length/date range, station coordinates/elevation, durations, return periods and units, fitting method/uncertainty, quality flags, license and fee. Request historical observations where necessary for validation. Do not request an invented station or use forecast as design standard.
- [ ] Civil engineer: surveyed external catchment and drainage paths, design storm and rationale, hydrologic parameters, network cross-sections/inverts, roughness, storage, outfall/tailwater and approved discharge. Existing and design ground surfaces; independent quantities check and signed model limitations.
- [ ] Geotechnical engineer: investigation scope justified by loads/site, borehole/CPT/SPT logs and sample metadata, laboratory tests, groundwater observations and dates, design parameter recommendations, settlement/foundation/earthworks constraints, material suitability and shrink/swell/compaction parameters. Field access and permits before testing.

Acceptance: agency map metadata and licensed engineer-reviewed inputs; validated catchment, independent calculation/model comparison, geotech report signed by qualified professional. No bearing capacity or flood safety claim from regional maps.

## R06 — Utilities / NWRB / EMB / LLDA as applicable (T08,12–13)

- [ ] NGCP/distribution utility: surveyed/as-built corridor geometry, operator clearance envelope, voltage and ROW document; electric demand/load and connection feasibility, feeder/substation capacity, upgrades, connection costs/timing.
- [ ] Water district/utility: service area and actual capacity, available flow/pressure, allocation and peak/fire flow, connection point/size, tariff and upgrade timeline. NWRB source appropriation/permit requirements if self-supply, groundwater restrictions and water availability.
- [ ] Sewer operator: network/inverts, capacity and acceptance requirements, connection costs and constraints. If no available sewer, sanitary/environmental engineer provides option study with influent loads, receiving body classification, treatment/sludge route and discharge approval; EMB or LLDA where applicable confirms jurisdiction and requirements.

Acceptance: written operator confirmations with validity and demand assumptions, surveyed connections, approval pathway and engineer review; proximity to line is not serviceability.

## R07 — Architect / BIM lead (T05,17–18)

Stage boundary: for P0, request authorized architect-supplied footprint/GFA/levels and a QS-reviewed quantity schedule; full semantic IFC ingestion and its AC-12 verification are P1. The IFC-specific requests below apply when that import scope is authorized, not as a new P0 prerequisite.

- [ ] Actual approved architectural/site/engineering drawings and native revision; export IFC with schema (2x3/4/4.3 as appropriate), authoring/exporter versions and MVD, units, coordinate transformation, north, origin and level/vertical datum. Explicit written permission to process and retain.
- [ ] Element/material/quantity completeness declaration, gross/net quantity definitions, opening treatment and excluded elements; provide independent reference schedule and model issue register.
- [ ] Authorized interoperability sample fixture set separate from actual design. Test actual exporter/version combinations. Confirm that proposed dimensions and placement reflect signed design only when appropriate.

Acceptance: independent control points and quantities reconciled within approved project tolerances, schema and exporter verified, licensed architect signs relevant interpretation.

## R08 — Quantity surveyor / appraiser / finance (T14–15,19–21)

- [ ] QS: agreed measurement rules and item codes, quantity takeoff with drawings/surface revisions, bank/loose/compacted units, haul distances and disposal source, equipment/labor/material schedule, inclusions/exclusions, overhead/profit/tax/escalation and contingency policy. Obtain dated local contractor and supplier quotes, identify public benchmark vs quoted/actual. No price index as unit cost.
- [ ] Appraiser: verified recent comparable sales and terms, location, rights, site constraints, date, land area, adjustments and valuation basis; current official SMV/BIR transitional reference separately. Permission to retain/redact comparable records.
- [ ] Finance: cash timing, land terms, construction phasing, schedule, sales/leases and collections, observed absorption/cancellations, OPEX, debt/interest/covenants, taxes, contingencies, discount rate and exit assumptions. Provide independently maintained model for comparison.

Acceptance: every major cost/revenue input has a source, unit, scope, date, approval and uncertainty; independent model reconciliation and assumptions signed. No default market forecast.

## R09 — Customer discovery protocol (T22–23)

Hypotheses, not observations: developers may value early go/no-go evidence and transparent feasibility ranges; architects may value constraint-aware placement and handoff; surveyors may value correct coordinate handling and provenance; engineers may value verified surface/utility inputs and explicit uncertainty; QS/finance may value revision-linked quantities and auditable cost assumptions. Disconfirmation is equally valuable: customers may already solve these tasks efficiently, distrust estimates or require workflows outside current scope.

Recruit with consent: initial proposed minimum two participants per relevant role (developer/architect/GE/civil or sanitary engineer/QS or finance), adjust based on coverage and saturation; this is a planning target, not statistical representativeness. Use actual completed project examples only when authorized; no personal or confidential documents retained without permission. Suggested 35–45 minute session:

1. Explain purpose, request consent to notes/recording, clarify voluntary participation and redaction.
2. Ask participant to walk through most recent real development evaluation: trigger, inputs, owners, tools, handoffs, decision and rework. Ask for actual examples or anonymized artifact structure.
3. Ask what information is missing or unreliable, what happens when a source conflicts, time/cost of obtaining it, who signs off and what errors matter. Do not lead with proposed AI features.
4. Ask how alternatives are compared and which checks must be professionally reviewed. Ask what would make a preliminary screening output useful or misleading.
5. Where authorized, observe a real representative task with current workflow and record completion time, errors, data acquisition effort, rework, artifact fidelity and trust criteria. If later showing Atlan, use same task and evidence; do not present synthetic pilot as real.
6. Ask about data access/permission, procurement and willingness to pay without suggesting an expected answer. Confirm interpretation and ask for contradictory examples.

Interview record: role (pseudonymous), date, consent scope, project type, observed vs recalled action, current artifact, source, pain/frequency/impact, existing workaround, acceptance threshold, quote permission, dissent and follow-up. Code recurring themes and negative cases separately. Completion: report actual sample/limitations, trace claims to consented evidence, prioritize by demonstrated decision value. No interview performed in this research.

## R10 — Data steward / vendors / ML calibration (T16,24–30)

- [ ] Complete the existing asset manifest for Sentinel, OSM, DSM, NDVI and GHSL: preserve the pinned scene/release metadata already identified in P13/P14/P22/P35; acquire missing acquisition/processing lineage, per-asset rights evidence and privacy review. Metadata presence is not independent asset or rights validation.
- [ ] Open footprints: authorized reference set independent of candidate sources, AOI and temporal alignment, release hash and license, metrics of completeness/precision/recall/positional error, compare against OSM. Avoid wholesale import before evidence.
- [ ] Planetary Computer: demonstrate specific needed collection missing or materially inferior in Earth Search; inspect collection-specific terms and matching AOI/date items. Google 3D: only if display use case demonstrated, actual coverage test and attribution/terms approval; never use extracted geometry.
- [ ] Meteomatics/xMap: exact Philippine product SKU, sample, parameters/schema, provenance, model/run/vintage, coverage and quality reports, contract, pricing and explicit rights incl post-termination retention/derived outputs/AI. Do not purchase until business case approved.
- [ ] Collect authorized actual outcomes linked to prior prediction and method version; prevent leakage; hold-out project and time splits, calibration metrics and deterministic baseline; DPO/counsel clearance for training and inference.

Acceptance: asset permissions signed and versioned; provider incremental value quantified against current workflow; calibration stage begins only after sufficient consented actuals and pre-agreed evaluation plan.


## R11 — Additional GIS, demographic and transport evidence (RE-02/04/06/07/10/13/17/18/19/20/21/32/34/35)

- [ ] GIS lead / PSA / NAMRIA / LGU: dated PSGC list and corresponding authoritative or explicitly provisional polygons, boundary discrepancy/crosswalk report, rights, CRS and coverage; no cadastral substitution.
- [ ] GIS lead: bounded HydroBASINS/HydroRIVERS assets and full dataset license; JRC V1.5 tile and mask, WorldCover 2021 v200 legend, SoilGrids property/depth/quantile and scale factors. Pin exact asset hashes and acquisition dates; request actual local validation rather than nationwide download.
- [ ] PHIVOLCS / seismic specialist: segment-specific fault slip evidence and uncertainty/period, relevant ground shaking map and site-response basis; do not infer from trace distance. Actual design standard selection by specialist.
- [ ] GIS lead: exact Earth Search collection/scene/asset IDs and existing DSM/NDVI/GHSL metadata; versioned independent building sample with match/omission/commission criteria. Separate Google Tiles display from footprint rights; no extraction.
- [ ] DPWH district / LGU / transport engineer: station IDs, date/time, 15-minute vehicle-class counts, turns, speeds, travel times, road geometry, signals, field authorization and independent holdout periods. Include legal access statement and actual entrance location. If records unavailable, plan field survey with authority; no historical count substitution.
- [ ] PSA / analyst: annual 2025 table 3 and chosen geography/type/period, permitted table reuse, value units and floor area denominator; 2024 POPCEN table B and household tables, corresponding boundary vintage; WorldPop R2025A exact year/variant. Developer provides consented market actuals, not inference from population.

## R12 — App, data stewardship and professional validation (X-01–X-06; B-12/B-13)

- [ ] Confirm dated Estate scope decision superseding historical industrial traffic-first POC (B-01); approve one pilot decision and two same-program designs, no autonomous approval.
- [ ] Approve controlled-local boundary or implement AC-11 before shared private intake; identity, membership, secure assets, role authorizations, quotas, audit, retention/deletion and backups. No private title/IFC in public repository.
- [ ] Specify immutable Parcel/DatasetVersion/RuleVersion/ModelRun inputs, source and transform hashes, schema/method versions, coverage and rights. Negative missing/expired evidence fixtures; stale PATCH/run 409; snapshot replay. Assign professional reviewer for AC-02–07/09, app lead for AC-08/10/11, BIM lead AC-12.
- [ ] Interview minimum stakeholder roles from A07: developer, architect/planner, geodetic, civil/geotechnical, QS, LGU; utility specialist as relevant. Observe same dossier and record decision, task time, permission, disagreement and failure cost. No fabricated interviews or statistically representative claim.
- [ ] Before later network or ML scope: collect consented actuals and independent held-out periods, define decision loss and error budget, conservation and calibration tests AC-13–15. LLM optional retrieval/explanation only; corpus rights, provider privacy/retention, access controls and exact-tool-number evaluation.

## Legacy research crosswalk

T references below are historical task labels, not product IDs. Use the authoritative `requirement_id` column in the revised CSV.

| Legacy task | Original requirement(s) |
|---|---|
| T01 | RE-01 |
| T02 | RE-05, X-01 |
| T03 | RE-03, RE-04 |
| T04 | RE-04, RE-05, RE-28 |
| T05 | RE-24, RE-37 |
| T06 | RE-25, RE-37 |
| T07 | RE-07, RE-12, RE-37 |
| T08 | RE-11, RE-37 |
| T09 | RE-08, RE-09 |
| T10 | RE-06, RE-16 |
| T11 | RE-13, RE-14 |
| T12 | RE-12, RE-26 |
| T13 | RE-27 |
| T14 | RE-28 |
| T15 | RE-28, RE-31, RE-32 |
| T16 | RE-37, X-02 |
| T17 | RE-30, RE-31 |
| T18 | RE-29, RE-30 |
| T19 | RE-33 |
| T20 | RE-38 |
| T21 | RE-33, RE-38 |
| T22 | RE-29, X-03 |
| T23 | RE-29, X-03 |
| T24 | RE-36 |
| T25 | RE-19 |
| T26 | RE-23 |
| T27 | RE-03, RE-18 |
| T28 | RE-20 |
| T29 | RE-15 |
| T30 | RE-22 |
| T31 | X-02 |

**Workbook-specific additional requests:** DHSUD confirms whether BP 220 applies, exact current IRR/issuances and qualifying category; BFP/architect confirms occupancy, current fire-safety requirements and permit/inspection sequence. DAR/NIA confirms amended CARL section 65 applicability, tenancy/award/irrigable status. Draft only.


## R13 — App/GIS lead: pinned-code verification handoff and implementation gate (draft only)

**Access disposition:** Both repositories readable; current product main matches the original audit commit. Do not reopen B-00 solely for this snapshot. For a later local agent, request confirmation of local `git rev-parse HEAD`, submodule status and working-tree diff against the pinned revision; do not assume local dirty changes or deployment parity. Original matrix commit/blob and direct source references are in P64/P65/A03. No production DB or live service calls for verification. The consolidated PDF remains an independent text-check limitation; it is not a product repository access blocker.

- [ ] Product owner records current Estate scope and P0 definition, preserving historical LOCKED industrial scope; approve controlled P0 input subset, explicit same-program A/B and decision criteria. Confirm what to do with observed context/no-build reference without inventing a third persisted scenario.
- [ ] App/GIS: document exact scale/coordinate operation, reject unknown CRS/vertical units, keep legal polygon and authoritative surfaces distinct from rectangular preview. Use reviewed prepared packages only; no implicit geometry simplification. Add independent control report and geometry tests including hole/multipart/union/edge contact. Keep regional DSM, NDVI, GHSL and visual tiles optional context, not legal/survey sources.
- [ ] Planner/engineer: distinguish `assessPlacement.valid` from regulatory admissibility. Design review must handle unmapped/partial coverage, legacy unchanged conflicts, missing authoritative rules and unknown hard constraints; test actual pass/fail/unknown/conflict separately.
- [ ] App/analyst: preserve existing two IDs; canonicalize/order by ID and test reversed input; record raw vs formatted metrics, no-applicable/unknown/valid-zero; prevent missing values from producing favorable UI state; retain conditional-only comparisons until evidence/approval. Reconcile with reviewer-defined acceptance gates and independent figures.
- [ ] App/data steward: pin complete source, obstruction, survey, rule, rate, coefficient and model/schema versions; explicit asset retention, pagination, deletion and replay policies. Preserve prior snapshots without recomputation. Existing `listRuns` limit=30 is not physical purge; deletion cascade and backup behavior require policy review. Confirm access/authorization before storing restricted data.
- [ ] Security lead: explicit supervised-local boundary or AC-11 before shared intake. Current bearer cookie and origin check do not implement identity, membership, revocation or private asset permissions. Use isolated test DB with synthetic software fixtures only, no actual titles in source/public paths or tests. Do not infer any fixture accuracy as professional tolerance.
- [ ] Test lead: retain authored model/geography/placement/storage tests, verify current branch in safe isolated environment, then implement added regressions (M16) and original AC-01–15 relevant stage. Record commands, exact revisions, output and failures; no tests were executed by this research. Seek independent surveyor/civil/QS reconciliation before site claims.
- [ ] Optional providers: do not reimplement existing Google tiles, use licensed imagery as visualization only. No billing/subscriptions or new external access until user authorizes; demonstrate AOI-specific incremental value beyond retained Earth Search/OSM. Revalidate per-collection licenses and actual coverage at procurement gate.

Acceptance: owner-approved P0 scope; local version evidence; fixture results attached; site and reviewer evidence tracked separately; AC-11 or controlled local boundary; no false professional approval. This is an internal draft, not a submitted work order or request.

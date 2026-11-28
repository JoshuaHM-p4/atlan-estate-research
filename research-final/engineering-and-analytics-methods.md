# Atlan Estate — Engineering and analytics methods

**Revision:** 2.0 · 2026-11-27. Original 44-row matrix and actual product code verified against product commit `1878f70b55f12a0503f679d4e4895b32e278abb4`; research head `a9335833906cdbbd4fc628439fe7ac701ab2a2f5`. Direct pinned static inspection, not runtime execution. S01–S69 retain their earlier check dates; A00–A16 are research evidence and P01–P65 are direct product/repository evidence. See completion report for limits. Research methods only; proposed software fixtures are not site evidence.

## M01 — Geometry, geodetic controls and terrain (T01–04; S03–06,43)

- Maintain original surveyed coordinates, surveyed linework and transformation provenance. Request total-station raw job/observations and adjusted point CSV (point ID, E,N,Z, description; order explicit), DXF/DWG linework with units, RTK raw GNSS/RINEX when available, base/rover logs, fixed/float flag, correction source, antenna height, epochs, traverse and leveling closure reports. These are proposed interchange requirements, not mandatory national file formats. GeoPackage or GeoTIFF for derived GIS; LandXML/TIN or agreed CAD surface exchange. Document field delimiters, decimal convention and axis ordering.
- PRS92 is not interchangeable with WGS84/ITRF, an arbitrary local grid, or Web Mercator. Specify EPSG/WKT2 or full custom CRS definition, zone, units, frame/epoch and axis order. Select the transform for source and target, record operation, grid files, residuals and software version. For local coordinates, surveyor may supply a fitted 2D similarity transform: E=E0+s(x cosθ−y sinθ), N=N0+s(x sinθ+y cosθ). Fit on distributed controls and test on independent points; never use this to replace a geodetic datum conversion.
- Elevations: orthometric H=h−N (metres), using the proper geoid/reference variant and verified reference benchmark. Record datum, geoid, epoch and any local benchmark offset. Do not subtract heights referenced to incompatible vertical datums. Cesium geographic visualization may use ellipsoidal heights; convert deliberately, not by relabeling.
- Validate boundary ring closure, self-intersection, duplicate vertices, units, area and source-plan reconciliation. Do not silently snap legal corners. Display transform uses WGS84 as required by map rendering; analysis uses suitable metric projected/local CRS, accounting for grid-to-ground as surveyor specifies. Report area in m², lengths in m. Store legal boundary separately from proposal rectangles.
- Surveyed bare-earth surface: ground points, breaklines, channels, banks, retaining edges, road levels, spot heights and sufficient off-site catchment extent. Build constrained TIN or grid with documented interpolation and mask. Cross-check against independent withheld checkpoints: signed mean vertical bias, RMSEz=sqrt(mean((zmodel−zcheck)^2)), maximum residual and spatial distribution; record survey uncertainty. Reviewer supplies accepted tolerances and density; resolution is not accuracy. Do not fill voids silently or extrapolate outside survey extent.
- Regional DSM (including Copernicus 30 m class) may support context, approximate relief and broad drainage hypotheses, not building pads, grading, flood depth, quantities or foundation design. Pixel smoothing does not recover bare earth. NDVI=(NIR−red)/(NIR+red) only where bands are valid and scaled consistently; cloud/shadow mask, dates and denominator zero handling required. NDVI indicates vegetation proxy, not legal land class. GHSL is settlement context, not a cadastral record. No runtime activation recommended until a verified use case.

## M02 — Constraints and placement (T05–09)

Inputs: approved parcel polygon, access/road frontage, authoritative zone polygons and rules, easements, overlays, reviewer-controlled uncertainty. Compute developable envelope via polygon intersection/difference on metric CRS. Rule-driven front/side/rear setbacks depend on frontage geometry and applicable ordinance, not a single uniform erosion. Buffer a reviewed water margin by the applicable category; power envelope from operator. Check proposal footprint against buildable polygon and exclusions; distance to fault from feature geometry with mapping scale/uncertainty and all relevant segments. If no data or uncertain boundary intersects, return unknown, not pass.

FAR = qualifying gross floor area / legally defined lot area; coverage = qualifying footprint / applicable lot area; height = applicable top elevation minus legally defined reference level. Use ordinance-specific inclusion/exclusion definitions and approved occupancy. Values in existing rectangle model are indicative proxies, not measured building quantities. Store formula, rule ID, reviewer, units and evidence version in snapshot. Cross-check with independent GIS/architect calculations; geometry tests include edge touch, slivers, holes, multipart geometry and overlapping zones. Software epsilon is not legal/survey tolerance. Avoid presenting a compound weighted score as permission to build.

## M03 — Hazards, rainfall and drainage (T09–10; S14–18,25)

Preserve origin agency, hazard type, map date/version, scale or native resolution, classification scheme, modeled return period (if supplied), geographic coverage and no-data masks. Intersect with site, report affected area and proximity; don't equate susceptibility with annual probability or water depth. Request detailed agency mapping near fault; map distance is not engineering setback or safety warranty. Use MGB flood/landslide layers for screening, distinguish scenario maps from observed flood footprints. Geotechnical/civil review decides additional study.

Rainfall: obtain PAGASA station coordinates, elevation, period of record, units, duration/return-period table, frequency fitting method, publication date and quality flags. Select station/design criteria with hydrologist and LGU. For small suitable drainage areas the Rational Method estimates peak Q=0.00278 C i A (m³/s; C dimensionless; i mm/h; A ha). Duration commonly tied to time of concentration; C derived from reviewed surfaces and approved guidance, not a generic number. Compute time of concentration from actual path lengths/slopes/method and document assumptions. No return period or storm curve supplied here. Rational peak is not runoff hydrograph or flood map; if detention, routing, backwater or complex catchment, use event hydrograph/validated model such as SWMM 5.2 (S25). Required inputs: DTM with culverts/breaklines, external contributing catchments, rainfall hyetograph, land cover, infiltration parameters, conduit/inlet geometry, slope/roughness, storage, boundary/tailwater, surveyed invert/outfall. Manning Q=(1/n) A R^(2/3) S^(1/2) (SI; A m², R m, S dimensionless, n SI roughness), limited to appropriate steady uniform-flow assumptions; surcharge/pressurized flow and downstream constraints require separate treatment. Do not run a numerical model solely because regional raster exists.

Validate catchment drainage paths against survey/field evidence, check mass balance, timestep sensitivity, depth and surcharge outputs, outfall legal capacity and measured storm flow/levels where available. Independent engineer checks input selection, return period, hydraulic design and model performance. No drain size approval.

## M04 — Ground, groundwater and infrastructure (T11–13)

Geotech: define investigation extent/depth/spacing based on proposed loads, site conditions and licensed engineer judgment. Request boring logs, stratigraphy, sample depths and quality, SPT with correction metadata/CPT where appropriate, lab grain size, Atterberg limits, moisture, density, strength/compressibility/permeability as required, groundwater observations with dates, seasonal variability and design recommendations. Regional BSWM maps (S19–20) guide investigation only; never infer bearing capacity, pile length, settlement, permeability or groundwater from soil classes. No bearing capacity equation used without parameters and professional scope. Hazard and subsurface evidence are different.

Water: average demand = sum(occupancy_or_use × approved unit demand); peak and fire demand separate; units L/day or m³/day, convert to L/s where relevant. Verify pressure, flow, storage, allocation, source rights and connection constraints from water provider/NWRB. Wastewater = reviewed return fraction × water use plus process/infiltration/inflow; use measured or reviewed factors. Compare gravity sewer feasibility using surveyed inverts and approved receiving capacity. If onsite treatment, sanitary/environmental engineer selects process and determines influent, loads (kg/day = Q m³/day × concentration mg/L / 1000), discharge criteria, sludge route and permitting. Electricity: connected load kW, diversity and demand factor, power factor, apparent demand kVA; load schedule by electrical engineer; capacity from utility letter, not proximity. Record outages, service dates, planned upgrades and contingency. No assumed connections or operator capacity.

## M05 — Earthworks (T14–15; S26–29)

Use existing-ground and approved design formation surfaces in same horizontal/vertical system, extent and units. At each cell or integrated triangle, d=zdesign−zexisting; positive d fill, negative d cut. Grid: Vfill=Σ A_i max(d_i,0), Vcut=Σ A_i max(−d_i,0), clipped cell area A_i m²; m³ volumes. Prefer exact TIN intersection/integration where breaklines matter; split triangles across zero contour. For linear works, average end-area V=L(A1+A2)/2 (m³) with separate cut/fill sections and spacing sensitivity. No net-only reporting. Include topsoil stripping, unsuitable material, over-excavation, retaining works and working space only as defined in scope; avoid double-counting strata. Geotech establishes bank/loose/compacted volume factors (dimensionless) and suitability. Report import/export/haul based on mass or appropriate reference state, separately from geometric volume.

Quantities record measurement standard and item description, inclusions/exclusions, location, units and source revision. Estimate cost = Σ quantity × unit rate plus explicitly scoped fixed items and allowances, overhead/profit, taxes and escalation with no duplicates. Distinguish excavation, disposal/haul distance, equipment, fill source, compaction/testing, dewatering, remediation, permit, temporary work and contingency. DPWH public works rate schedule benchmark only; PSA NCR CMWPI is an index, not ₱/m³. If appropriate scope/geography and base date, escalation proxy R_t=R_base × I_t/I_base, clearly marked; no local quote replacement. Estimate ranges from reviewed quantities, rates and uncertainty drivers, not arbitrary percentages.

QA: analytical geometry fixtures are software tests, not pilot evidence. Compare independent GIS/CAD surface volumes on authorized project; record residuals relative to agreed QS/survey tolerances. Perturb surfaces within justified survey uncertainty and report sensitivity; do not claim precision beyond inputs. Compare as-built survey and contractor measured quantities later.

## M06 — IFC interoperability and quantities (T17–18; S32–34)

Candidate exchange targets IFC2x3 TC1, IFC4 ADD2 TC1, IFC4.3 ADD2 (4.3.2.0); pin official release not working draft. Request actual authoring tool/version/exporter version and exchange view (MVD), project units, native model revision and export configuration. Revit/Archicad/Civil tools are candidate exporters, not verified supported integrations. Test actual exported files per chosen schema, not extension alone. Parse STEP header FILE_SCHEMA, IfcProject units, nested IfcLocalPlacement and shape representations, geometry validity, object GUID, type/instance relations, IfcMaterial associations/layers/profiles and quantity sets via IfcElementQuantity. Explicitly distinguish gross and net area/volume and deductions/openings; check assemblies and duplicate quantities. If absent, compute geometry only where valid and label derived, otherwise unknown. IFC quantities may be authored, stale or wrong; verify against approved drawings and QS measurement rules. Do not infer material density or cost from class alone.

IFC4/4.3: read IfcProjectedCRS and IfcMapConversion Eastings, Northings, OrthogonalHeight, XAxisAbscissa/Ordinate and Scale; map local frame and confirm vertical datum and units against surveyed checkpoints. IFC2x3 may lack explicit map conversion: require signed mapping from surveyor/BIM lead; IfcSite latitude/longitude is insufficient. Never derive project location from sample. Store authorized sample fixtures separately; use buildingSMART test files only under file-specific terms. Acceptance: schema-valid export, mapped independent control points, selected material completeness, manual quantity reconciliation by element and aggregate, and regression tests for actual supported exporters. No claimed exporter or product support until tested.

## M07 — Land and construction evidence (T15,19,21)

Market comparables: distinguish verified closed transaction, asking listing, appraisal, approved SMV/BIR tax reference; record date, transaction terms, rights, lot area, zoning, improvements, access, utility and hazard constraints. Normalize ₱/m² on consistent land area and market date; adjust with appraiser-documented basis, avoid double-counting. Tax basis checked against current local adoption of RA 12001. Construction benchmark, QS estimate, contractor quote, tender, contract and actual paid cost each tagged with location, scope, currency, base date, tax treatment, unit, escalation and revision. No numeric local rates extracted. Licensed appraiser and QS own acceptance.

## M08 — Cash-flow model contract (T20–21)

Time-index phases/months with actual dates or explicit regular periods. Revenue from units by type × net price, recognized as cash on agreed collection schedule (deposits, progress payments, turnover), capped by remaining inventory. Absorption is conditional units/period based on market evidence; avoid extrapolation beyond phase capacity. Costs: land purchase and transaction costs, development/siteworks, construction, professional fees/approvals, marketing, commissions, taxes, financing, contingencies, OPEX, reserve and exit/terminal proceeds if appropriate. Retain cash timing and price date, explicit inflation and real/nominal consistency.

Unlevered project CF=operating/project receipts−project outflows−applicable project taxes, excluding debt draws/repayment/interest; equity CF includes financing draws, debt service, financing fees and appropriate equity tax treatment. Build debt schedule opening balance+draws−principal repayments=closing balance; interest convention, capitalization, covenant and limits explicit. Do not double-count interest in project/equity streams. OPEX from operating period/occupancy; capex replacement distinct. NPV=Σ CF_t/(1+r)^t where r per matching period; for dates use actual day-count convention. ROI=(defined proceeds−defined investment)/defined investment; state whether simple cumulative, equity or project basis. IRR solves NPV=0; may have multiple/no roots with non-conventional sign patterns, not guaranteed return, use NPV and scenario sensitivities. Discount rates, absorption and debt terms supplied by finance/developer; no defaults presented as market facts. Compare same valuation date, cashflow scope and currency across saved scenarios; report cash trough and funding need, sensitivity on land price, absorption, construction cost, delays and financing. Avoid probability language until distributions are supported.

Validation: reconcile sources/uses, units, inventory, balance, timing and taxes; compare against independent finance workbook for same inputs; exercise no-revenue, zero discount, multiple sign changes, negative margin, missing inputs, and phase delay. Do not output IRR if undefined. Finance reviewer signs assumption register. These methods are finance modeling, not investment recommendations.

## M09 — Existing implementation and four analytics types

Preserve Next.js/React/TypeScript/PostgreSQL, Cesium/MapLibre/SVG, shared screening, proposal rectangles, two saved scenarios and immutable snapshots, as confirmed by direct static inspection of the pinned product commit. These are logical contracts, not instructions to add a new database or microservice. Spatial extension/library choice requires repository review; no assumption that PostGIS is installed. Keep analysis coordinate geometry distinct from render geometry. Add narrowly scoped deterministic function inputs/outputs only after data gates. Reuse scenario comparison and snapshot model with method version, input asset IDs, hashes where permitted, rule version, units, assumptions, source dates, quality/status and reviewer. Preserve two-scenario limit until product owner changes it. No paid connectors, implementation or code changes now.

| Analytics | Reachable with adequate evidence | Not supported now |
|---|---|---|
| Descriptive | Parcel/context summaries, constraint overlays, area and cost breakdown | Authoritative land summary without records |
| Diagnostic | Explain rule intersections, source lineage, cost differences, quantity drivers | Causal inference from a visual correlation |
| Predictive | Conditional flow, cashflow, quantity and schedule scenarios | Calibrated ML probability or observed outcome forecast |
| Prescriptive | Compare feasible scenarios using reviewed hard constraints and explicit objectives | Automated permit approval or engineering design optimization without validation |

An LLM may retrieve approved evidence, identify missing inputs, call deterministic tools and explain outputs with citations. It cannot create missing design inputs or calculate from an unverified picture. Fail closed on missing evidence, stale rights, incompatible datum, invalid geometry and unsupported methods. Proposed statuses: illustrative / regional screening / authorized conditional / professionally reviewed; reviewer must be scoped and never inferred. Source coverage unknown is not zero. Record no-data and blocked reasons in UI.

## M10 — Calibration and future ML (T24)

Collect consented, time-stamped scenario revisions and final outcomes: survey/checkpoint residuals, quantities vs measured/as-built, cost estimate vs tender/actual invoices, planned vs realized schedule, rainfall/flow or flood observations, actual water/power use, verified transaction prices, monthly sales/lease absorption and cancellations, maintenance and OPEX. Each record needs unit, site/project ID (pseudonymized), method/model version, scope, event vs observation time, revisions, missingness, source rights and change causes. Capture outcome after prediction; prevent leakage from final prices/quantities into features. Split by project/corridor and time, hold out whole sites, compare simple deterministic and historical baselines, evaluate MAE/RMSE for quantities/costs, bias by segment, coverage/calibration of intervals; classification use precision/recall and calibration with reliable labels. Thresholds and sample-size plan set before training based on business impact, variance and statistical power; no invented N. Review drift, uncertainty, abstention and reproducibility; no synthetic records disguised as observations. Train only on expressly cleared data and after engineering and product stages justify a model. No connected ML/LLM implementation inferred.


## M11 — Additional GIS methods and original requirement scope

- **RE-02**: retain dated polygon edition and PSGC edition separately; build explicit old/new crosswalk. Validate joins and boundary disagreements with LGU/NAMRIA. Administrative overlays never substitute for title geometry.
- **RE-04**: calculate metric gradient g=(dz/dx,dz/dy) with actual cell spacing. Slope degrees=atan(|g|)×180/π; percent=100|g|. Aspect is downslope azimuth clockwise from north; flat cells undefined. Use documented finite differences on complete neighbors; nodata masks and edge treatment explicit. Compare analytic plane and independent DTM; projected units or geodesic handling, not latitude-degree spacing. Source DSM slope not buildable slope.
- **RE-06/07**: HydroBASINS nested basin/reach IDs (S52/53) and JRC V1.5 water history (S54) provide regional context. Preserve upstream network extent when clipping; validate connectivity and drainage directions. Use survey DTM and storm-drain/invert/culvert/outfall geometry for local catchment delineation. Water occurrence is valid detections divided by valid observations; compare time windows and mask/no observation separately; register collection offsets. Neither product supplies legal margin, water yield, flood depth or pipe capacity.
- **RE-10**: store fault segment geometry, slip estimates in mm/yr, uncertainty, observation interval, method and model version separately from probabilistic ground motion (acceleration units and exceedance probability/time horizon). Do not extrapolate or convert distance/slip rate into event timing or structural design. Actual structural/geotechnical reviewer selects applicable design inputs.
- **RE-13/17/18**: SoilGrids 250m six depth intervals/uncertainty, WorldCover 10m 2021 v200, Sentinel scenes from Earth Search. Use native product scale, legend and validity masks. Soil properties not bearing capacity; class percentages use valid area denominator. WorldCover v100/v200 algorithm changes confound temporal change. For optical change pin comparable season, acquisition date, processing baseline, cloud/shadow mask, band scales and registration; compare like resolutions and field reference. Do not convert 10m pixels to legal lots or individual house geometry.
- **RE-19/20/21**: compare OSM/Google/Microsoft exact versions with authorized independent sample stratified by settlement type and date; define polygon matching (IoU threshold and one-to-many cases before scoring), precision=TP/(TP+FP), recall=TP/(TP+FN), positional offset and uncertainty. Confidence score threshold not accuracy. Roads require graph topology at junctions, oneway/access/turn restrictions and disconnected components, plus field/owner verified entry. Nearest centerline distance not travel time or access right.
- **RE-32/34/35/36**: PSA permit benchmark use matched value/floor-area eligible categories (exclude absent denominator); WorldPop persons per pixel are counts, not density; aggregate with declared area allocation and boundary/year caveat. Census-constrained fit is not independent accuracy. Traffic observation schema: station, direction, movement, class, 15-minute window, date/timezone, conditions, method, observed volume/speed/travel time. Separate demand and supply; independent holdout days/events, calibrate only after actuals. Actual-vs-forecast keys: immutable scenario revision, period, quantity/rate units, occupancy, schedule, spend, metered use, source, access and quality flags.

## M12 — Audit-specific acceptance fixtures and implementation gates

All values below are **software fixtures or proposed targets copied from original A10**, not survey acceptance or new regulatory thresholds. Do not represent them as field results.

| Gate | Required verification (not executed) |
|---|---|
| AC-01 | All outputs map to named inputs/formula versions; stable IDs, rights, raw/processed hashes and coverage; unknown/expired/unpermitted inputs not silently substituted. |
| AC-02/03 | At least three independently withheld distributed control points as proposed minimum (surveyor may require more), residuals against pre-agreed professional budget. Known 100m square=10,000m²; numerical geometry relative tolerance 1e-6 or documented epsilon; holes, multiparts, boundary contact, crossing segments, missing coverage. |
| AC-04 | Below/at/above rule thresholds, absent classification/margin, conflict and superseded rules; four-state evaluation. |
| AC-05 | 100×100m surface raised 1m=10,000m³ fill, zero cut; reversed case cut; sloping wedge and partial mask; proposed fixture tolerance ≤0.1%; independent site comparison with separately agreed tolerance. |
| AC-06 | 10m³ × PHP1,000/m³=PHP10,000; independent line totals and no double counting; missing rates incomplete. |
| AC-07 | 50mm×1,000m²×0.9=45m³ event runoff, not peak/depth. Rational Q=0.00277778 C i Aha in m³/s, reviewed suitability. −100 now,+110 at t=1,10% discount gives NPV≈0 (fixture absolute tolerance 1e-8). Handle ambiguous IRR. P1 stochastic seed/distributions/correlation/convergence. |
| AC-08/09/10 | Two named concepts using current baseline/proposed IDs; same program or disclose difference; pinned save/reload/export, stale PATCH/run 409, old snapshot stability, no third persisted scenario. Admissibility independent validator, unknown hold, no hidden weights. Actual app keyboard/focus/fallback/mobile 1440/1024/390 px; supervised decision and dossier. |
| AC-11 | Before shared private intake: authenticated identity/membership, least privilege, project isolation, validated upload limits/types, quotas, audit, retention/deletion/backup, TLS policy; negative cross-project and revoked-access tests. Local controlled demonstrator boundary explicit. |
| AC-12 | Declare IFC version/exporter/use subset; licensed technical sample + authorized real export; GUIDs, material, quantities, origin, units, rotation, georeferencing; architect/QS reconciliation and unsupported omissions. |
| AC-13 | Domain topology, governing equations, conditions/time units, reference benchmarks, conservation, mesh/timestep sensitivity, observed calibration and independent withheld events/periods. Uncalibrated outputs remain conditional scenarios, not validated forecasts. |
| AC-14 | ML baseline improvement threshold set before evaluation; project/time/spatial holdouts, duplicate/leakage controls. Optional LLM review corpus: 20 grounded numeric/citation, 10 unavailable, 10 adversarial/cross-project cases; exact tool number/unit/citation agreement, every unavailable abstains, zero unauthorized access. |
| AC-15 | Coupled perturbation, state/unit/event contract, seeded replay and empirical validation; agree workload/error/latency/memory/render budgets before optimization. |

### Preserve actual seams (X-01–X-06)

`atlan/web/src/lib/atlan-types.ts`, `atlan-store.ts`, `atlan-model.ts`, `placement-rules.ts`, `geography.ts`, `building-geometry.ts` and `components/atlan-workspace.tsx` are directly checked at the pinned product commit (P01–P05, P09, P18). Extend types/store/snapshot provenance and pure model functions; shared placement only for reviewed geometry/rules; existing Cesium/MapLibre/SVG continue visualizing separately. Audit A02 flags native imagery EPSG:32650 vs historical EPSG:32651 instruction: site analysis CRS and raster CRS can differ, never relabel. Explicit site survey transform and control report required. No forced PostGIS, new microservice, ML or game engine. Use bounded prepared GIS package first, add database spatial extension/processing service only on demonstrated query/workload need. Original stage gates: P0 AC-01–10 (+11 shared private intake); P1 AC-11/12 plus relevant expanded 04/07/13 (14 only if AI ships); P2 calibrated AC-13 plus expanded 09; P3 AC-15 and ongoing gates.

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


## M16 — Pinned implementation verification and integration decisions (P01–P65)

Method identifiers are retained as supplied: M01–M12 and M16. No M13–M15 sections or references occur in this six-file package; the numbering gap does not designate additional completed methods or acceptance gates.

### Geometry and current numerical model

The runtime uses a normalized 100-unit square study frame: `metresPerUnit = sqrt(areaHa*10000)/100 = sqrt(areaHa)`. Consequently a rectangular proposal footprint is `width * depth * areaHa` m², and non-green GFA multiplies that by floors (P02 lines 19–28, P04 lines 28–96). The current proposal coordinates and local per-building geographic frames are not survey points. P08 allows world-positioned proposals outside the optional study square; P03 permits unmapped or partially mapped placements if no other blocker exists. Neither is a legal boundary test. Keep this interaction for the illustrative sandbox, but calculate reviewed legal polygon coverage in a validated metric coordinate system and maintain a separate hard-constraint disposition. Rotation/arbitrary shapes are not supported; a supplied footprint that cannot be represented faithfully must be rejected or explicitly mapped by the architect, never silently rectangularized.

| Current calculation / behavior | Verified implementation | Research implication and proposed test |
|---|---|---|
| Capacity and trips | P02 29–35,62–101: 35 m²/resident, 25 m²/commercial job, 55 m²/industrial job, occupancy; 2.5 resident and 2 job trips, share and 1.4 persons/vehicle | Illustrative assumptions only; retain distinct units, occupancy and actual demand. Verify raw calculation, then calibrate only with actual observations. |
| Water | P02 102–115: 150 L/resident/day and 45 L/job/day; excludes processes, irrigation, visitors, losses | Do not compare with available supply until utility confirms capacity and engineer approves demand basis. |
| Runoff | P02 36–37,116–130: 0.05 m hypothetical event, fixed C=0.9/0.2/0.5 for built/green/unassigned; area=max(reference, sum proposal footprints) | No catchment routing, soil or drainage; the area is an illustrative accounting budget, not a surveyed catchment. AC-07 fixture is volume, not flood-depth or discharge validation. |
| Green share | P02 131–145: designated green area / illustrative budget | Not an observed land-cover or biodiversity percentage; keep separate from NDVI/WorldCover. |
| Cost and annual gross rent | P02 38–40,146–171: GFA×one cost rate; rent=GFA×0.8×occupancy×monthly rate×12 | No BOQ, land, financing, OPEX or ROI. P10 131–156 default is not evidence. Keep raw amounts, source rates and cost inclusions; use decimal/currency rounding at agreed output boundary. |
| Road distance | P04 247–280,306–336: nearest eligible mapped road centreline from each fully mapped non-green proposal centre; mean only if all have road distance | No route/travel time/entrance/right-of-access; distinguish empty or unavailable from zero. OSM actual acquisition is bounded main API, not Geofabrik (P16 53–72). |
| Footprint overlap | P04 108–165,291–336: outer rings and convex clipping, sums intersections | Multipolygon relations/holes absent; intersections can be double counted. Use robust independently checked geometry and union when appropriate; measure exact boundary contact with explicit policy. |
| Shadows | P04 210–234,291–336; P02 214–230: SunCalc 2.1.4, flat terrain, assumed 3 m/floor, low-sun unavailable | Mapped coverage alone does not prove all projected shadow geometry is covered. Require full analysis-domain/coverage semantics, terrain/height/occlusion where relevant and independent verification; no solar engineering claim. |

These are descriptions of existing formula assumptions, not adopted engineering or statutory constants. Model results are rounded in `m()` before returning metrics (P02 41–60), so P44/P45 comparisons use rounded values. Introduce versioned raw calculation values separately from display precision; do not alter old stored results. P04 328–336 uses `every()` over effects, which is vacuously true for empty non-green lists; distinguish no applicable proposals, unavailable data, valid zero and actual numerical results with explicit tests. Road missing placeholder is `0` plus `available:false` (P02 184–197); consumers must honor availability. P44 126–145 renders a dash for unavailable comparison, but its class calculation occurs before the availability check; ensure no favorable/unfavorable signal is emitted for missing data. P45 already explicitly checks availability. These are static code observations and proposed regression cases, not executed failures.

### Evidence and run lifecycle

- P05 82–164 and P24: existing `PATCH`/run revisions are checked under locks; saved runs contain full current `Project`, `analyses`, one model version and selected imagery/mapping identifiers and SHA-256 strings. Geography and base versions are alternatives in current field; preserve both formula/kernel versions explicitly in a future run. Current source bindings omit the obstruction dataset hash, rule/surface/rate versions and asset licenses. A manifest hash is not permission or proof of raw-byte replay. P06 21–39 schema cascades project deletion to runs. P05 110–118 lists latest 30, without purging older rows. Define pagination/retention/deletion/backups and lawful archived assets explicitly. Do not equate snapshot append-only API semantics with tamper-proof or immutable storage guarantees.
- Use additive, versioned proposed contracts: `ParcelVersion`, `DatasetVersion`, `RuleVersion`, `ScenarioInputVersion`, `ModelRunVersion`. Store IDs, source/observation/effective dates, hashes and transformation/evaluator versions, rights scope, review state, domain/units and unavailability reasons. Version source changes rather than mutate historical meaning. No schema migration executed. For a single site, a bounded prepared GIS package and existing pure TS can suffice; introduce PostGIS or processing service only after measured complexity/query need. Historical P28 PostGIS checklist is not a present dependency.
- Runtime reference is `capas-20261113-v1` (P13): Sentinel item S2A_T50PRC_20261015T023240_L2A, scene cloud 1.18322% (not AOI), native EPSG:32650/display EPSG:4326; OSM retrieved 2026-11-13. P35 auxiliary JSON is geographic, with quantized samples: GLO-30 DSM EGM2008, 81×79 at native 1 arc-second, scale 0.1 m; same-item 10 m NDVI 231×223, scale 0.01; GHSL R2023A ANBH epoch 2018, 25×25 cells, ~92 m, scale 0.1 m. No active consumer identified in inspected source. Acquisition/metadata inspection is not a re-download or pixel accuracy check. Keep raster use optional and qualify nodata/scale/offset before any use.
- P17 150–222 uses Natural Earth II and retained Sentinel, optional Google visualization and WGS84 ellipsoid picking. P19 free map and P20 SVG reuse independent proposals; P46/P47 reuse procedural mesh. Never use licensed visualization mesh, displayed heights or camera collision as physical evidence. Keep observed mapping distinct from proposal/annotation data. OSM counts reflect 256 road, 3,575 building, one green and three water ways, not surveyed unique assets.

### Scenario, security and test boundaries

P08 validates exactly two distinct IDs, but retains incoming order; P44 and P18 index analyses by position. Before professional comparisons, select/canonicalize by ID and test reversed input order, labels, identical program, observed context distinct, two IDs and no implicit third scenario. P08's limits (80 structures/plan, max 20 floors, numeric range checks) are software capacity/validation, not zoning or engineering limits. Reference project labels are Existing context/Housing proposal, not a reviewed same-program design pair (P11). Propose explicit A/B review record; do not overwrite historical labels.

P07 28–65 random anonymous bearer cookie, same-origin check and no-store response; P05 workspace-scoped project queries; P06 verifies TLS except explicitly disabled/local configurations. These are useful boundaries, not identity membership or asset ACLs. No actual shared document intake before AC-11 or explicit supervised local boundary. No raw titles, surveys or IFC in `public/geodata` or Git. Owner/license retention prevails over replay. Validate file type/size, authorization, upload quarantine, access logs and deletion/backups on a safe test environment; not production.

Existing authored tests (P38–P41) cover arithmetic/geometry, missing road distance, provenance hash fixture, collision/legacy placement, revision and isolation. No build, database, browser, tests, API calls or fieldwork executed. Preserve existing tests; add focused cases mapped to AC-01–15 as appropriate: reversed A/B order; unknown/partial and no applicable feature; unavailable delta class; unrounded vs display; multipart/holes and union; surveyed transformation residuals; legal margin and rule unknown/conflict; exact replay on source update; retention/deletion; unauthorized asset access. All proposed regression cases must run locally in isolated test fixtures; never use production DB or real private inputs in test artifacts. Professional error budget agreed independently; software fixture tolerance is not site accuracy.

### Four analytics integration at actual product seams

| Analytics | Reuse existing | Gate before substantive output |
|---|---|---|
| Descriptive | P04 spatial context, P13 source manifest, P18 source panel | Versioned parcel/coverage/rule inventory; independent site evidence and verified units. |
| Diagnostic | P02 formulas, P44/P45 A/B comparison, P18 explanation/export | Unrounded component decomposition and same-program comparison; unknowns propagate; reviewed quantities. |
| Predictive (conditional) | P02 pure calculator, P05 saved revision and immutable result semantics | Approved DTM/rules/quantity/rate assumptions; deterministic cut/fill, cost and later cash flow; reviewed inputs, named low/base/high. No calibrated claim. |
| Prescriptive | Two-scenario state, shared placement UI, traceable run | Independent legal/engineering admissibility check with hold for unknowns, transparent trade-offs, reviewer decision; optimization later. |

Network/agent/LLM plans in P28–P32 are historical or future work. Do not activate P2/P3 or optional P1 LLM because a legacy doc marks an industrial traffic model as must-ship. Scope cutover remains product-owner decision B-01. Retain the proposed 15 original AC gates; nothing in this static pass passes them for release.

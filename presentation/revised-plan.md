# Atlan Estate research presentation

Revision focused on the research itself, proposed system design and the actual evidence required for property development. The original plan remains historical. Use Instrument Serif Regular headings, IBM Plex Sans body, ivory `F2EFE8`, forest `263E32`, sage `E6E9DF`, ink `080B09` and dark `17261E`. Use the existing logo and original geographic assets; no fabricated provider screenshots or property plans. All source names on slides are plain titles, without URLs or dates except required imagery credits. Full source IDs and limitations belong in speaker notes. No priority or phase codes in the presentation. The customer workflow is a discovery hypothesis, not an observed interview outcome.

## Slide 01 | Research direction

### Heading
Atlan Estate

### Visual
Dark cover with original ATLAN wordmark and retained aerial context (no hypothetical proposals). Text: Research on property planning and simulation. Site evidence, engineering methods and development decisions. Credit Sentinel and OSM context. Highlight the clickable Axon-Enjin/atlan-estate-research repository link with a light sage background.

### Notes
Research completion report, sections 1 and 9; product vision in the research brief. Estate is the current direction; the earlier franchise and infrastructure research is historical context. The object of this presentation is the investigated evidence and the recommended analytical design. The system already has interactive editing and scenario comparison, which are reusable implementation foundations rather than the benchmark for the research phase.

Research repository: https://github.com/Axon-Enjin/atlan-estate-research. Current research index: https://github.com/Axon-Enjin/atlan-estate-research/blob/main/INDEX.md.

## Slide 02 | Research direction

### Heading
The product vision

### Visual
Three large icons in progression, with stage names and short analytical capabilities. Use the requested game analogies as scope references, not game screenshots.

| Stage | Capability | Analogy |
|---|---|---|
| Interactive property builder | Place structures, plan sites and compare alternatives | Roblox-style build |
| Interconnected city simulation | Model linked utilities, drainage, transport and development | SimCity-level simulation |
| Comprehensive simulation engine | Couple validated city systems and behavior at scale | Cities: Skylines-class engine |

### Notes
Implementation roadmap, sections Stage interpretation and smallest defensible POC through comprehensive simulation engine. The games express increasing degrees of system behavior, not a requirement to use their engines, assets or visual styles. Initial planning should compare reviewed property alternatives on authorized evidence; later networks and city behavior require calibration and validation. No city-scale fidelity is claimed today.

## Slide 03 | Research direction

### Heading
Data needed for a real property

### Visual
Retain the original illustrated evidence stack and five acquisition categories.

| Evidence package | Required inputs |
|---|---|
| Property and ownership | Title, approved boundary, access rights |
| Survey and ground | Coordinates, surveyed terrain, soil |
| Planning and hazards | Zoning, setbacks, flood and fault maps |
| Infrastructure | Power, water, drainage and wastewater |
| Design and costs | Two concepts, grades, quantities and local rates |

### Notes
Acquisition and validation requests R01-R08; original dataset register; engineering and analytics methods M01-M08. The individual topic slides expand these packages. No authorized site records or reviewed costs were supplied by the research. Public maps provide regional evidence, not proof of ownership, compliance, soil capacity or buildability.

## Slide 04 | Data and sources

### Heading
Hydrology and natural hazards

### Visual
Parameter-to-resource table alongside a simple watershed and drainage illustration.

| Parameter | Primary resource |
|---|---|
| Hydrology study | HydroBASINS, HydroRIVERS; surveyed catchment |
| Flooding and landslides | MGB hazard maps; HazardHunterPH |
| Fault line location | PHIVOLCS FaultFinder |
| Fault movement and ground shaking | PHIVOLCS earthquake models and site-response atlas; specialist assessment |
| Rainfall intensity | PAGASA rainfall intensity-duration-frequency (RIDF) data |

### Notes
RE-06/08/09/10/15/16; S14-S18, S52-S53, S61. Regional drainage topology and susceptibility are context. Actual catchments, drains, outfalls and reviewed design rainfall require site evidence. Fault slip and ground shaking are distinct; proximity to a mapped trace does not predict an earthquake or certify safety. Meteomatics weather series is optional, not a substitute for PAGASA design-storm data. Relevant methods M03/M11 and acquisition request R05.

## Slide 05 | Data and sources

### Heading
Terrain and civil engineering

### Visual
Parameter-to-resource table alongside terrain section and survey icons.

| Parameter | Primary resource |
|---|---|
| Terrain and elevation | Surveyed digital terrain model; Copernicus DEM for context |
| Soil | DA-BSWM soil maps; geotechnical investigation report |
| Slope protection | Geotechnical and civil engineer's slope assessment |
| Total station survey and GPS coordinates | Geodetic survey; NAMRIA controls, PRS92 and geoid reference |
| Grading and earthworks | Existing and proposed survey surfaces; FHWA Earthwork Design |

### Notes
RE-03/04/05/13/14/28 and X-01; S03-S06, S19-S21, S26, S43. Use bare-earth survey with horizontal and vertical datums, independent control points and approved tolerances. A satellite digital surface model includes vegetation and buildings. Soil maps cannot determine bearing capacity or retaining stability. Calculate cut and fill separately from surveyed ground and design surfaces, with engineer-approved assumptions about material and compaction. Methods M01/M04/M05/M11.

## Slide 06 | Data and sources

### Heading
Infrastructure and utilities

### Visual
Parameter-to-resource table with power, water and service network glyphs.

| Parameter | Primary resource |
|---|---|
| Electric lines and towers | NGCP and distribution utility records; RA 11361 |
| Water source mapping | JRC Global Surface Water; surveyed sources and NWRB records |
| Water source clearance | PD 1067 (Water Code); surveyed banks and applicable easements |
| Water supply and capacity | Water utility service confirmation; NWRB water permits |
| Wastewater and treatment | Sewer operator records; RA 9275 and DENR-EMB standards |

### Notes
RE-07/11/12/26/27; S12/S13/S22-S24/S54. Require actual electrical corridor, clearance envelope, voltage and connection capacity; no universal corridor width. Historical surface water observations are not water rights, legal margins or yield. Obtain operator confirmation of supply and discharge capacity, receiving body classification and sanitary/environmental engineer review. Methods M02/M04 and acquisition request R06.

## Slide 07 | Data and sources

### Heading
Laws, offsets and land restrictions

### Visual
Parameter-to-resource table with parcel boundary and document illustration.

| Parameter | Primary resource |
|---|---|
| Local zoning and regulations | RA 7160 (Local Government Code); LGU zoning ordinance and CLUP |
| Building setbacks and offsets | PD 1096 (National Building Code); applicable local rules |
| Agricultural land conversion | DAR conversion rules; RA 9700 |
| Agricultural land classification | DA-BSWM NPAAAD and SAFDZ; NIA irrigation certification |
| Country-specific laws and regulations | National Building Code; Water Code; Fire Code; Clean Water Act; BP 220 where applicable |

### Notes
RE-24/25/37; S07-S13/S23/S67-S69; licensing and regulatory findings section 1. RA 7160 supplies the planning framework, not the actual ordinance. Current amendments, referral codes, use, occupancy, legal geometry, exemptions and local applicability need professional review. CLUP is comprehensive land use plan; NPAAAD and SAFDZ are agricultural classifications; NIA supplies irrigation status. BP 220 applies to qualifying economic/socialized housing, not every project. Do not infer a legal setback from a hazard portal or generic buffer. No parcel-specific legal approval is established.

## Slide 08 | Data and sources

### Heading
Global geospatial datasets

### Visual
Parameter-to-resource table; map layers icon. Keep regional datasets distinct from survey and legal evidence.

| Parameter | Primary resource |
|---|---|
| Elevation and terrain | Copernicus DEM GLO-30 |
| Hydrology and watersheds | HydroBASINS and HydroRIVERS |
| Soil properties | ISRIC SoilGrids |
| Land cover and vegetation | ESA WorldCover; Sentinel-2 NDVI |
| Roads, buildings and infrastructure | OpenStreetMap; Google Open Buildings; Microsoft Building Footprints |

### Notes
RE-03/06/13/17/18/19/20/21; S35/S40-S46/S50/S52/S53/S55/S56/S63. Research found regional surface elevation around 30 m, SoilGrids 250 m, WorldCover 10 m, and retained optical imagery 10 m. Native resolution is not positional accuracy. Independent local validation is necessary. Dataset-specific rights and exact coverage are unresolved for proposed assets. Open Buildings and Microsoft footprints are candidates for comparison, not authoritative building or cadastral records; Microsoft releases carry different license terms. Methods M01 and M11.

## Slide 09 | Data and sources

### Heading
Architectural and planning datasets

### Visual
Source table with a simple document-to-building-to-quantity illustration. Cover blueprints, material takeoff, dimensional evidence and standards.

| Parameter | Primary resource |
|---|---|
| Legal property geometry | LRA title; approved DENR-LMB survey plan |
| Property blueprints and site plans | Authorized architect drawings and site development plan |
| Building geometry and materials | Architect BIM export; buildingSMART IFC |
| Material quantities and specifications | Quantity surveyor's bill of quantities; RICS NRM 2 |
| Development program and planning envelope | Developer brief; LGU zoning map and ordinance |

### Notes
RE-01/24/29/30/31; S01/S02/S07/S08/S27/S32-S34. Request actual authorized blueprint and BIM revisions, footprint, gross floor area, levels, material associations, quantity units, net/gross and deduction rules; obtain georeferencing and an approved survey reference. Start with architect-approved geometry and quantity schedule, then test a supported IFC schema/exporter subset against the architect and QS's independent quantities. A rendered building mesh does not constitute BIM import. The research identifies the data contract and acquisition routes, not completed private drawings or IFC validation. Methods M02/M06; R01/R02/R07/R08.

## Slide 10 | Data and sources

### Heading
Construction and financial evidence

### Visual
Source table with calculator and document icon; no invented construction rates or ROI.

| Parameter | Primary resource |
|---|---|
| Construction unit prices | Local contractor and supplier quotes; DPWH rate schedules |
| Construction cost benchmarks | PSA approved building permits; PSA materials price index |
| Property valuation | Appraiser-reviewed comparable transactions; RA 12001 |
| Financial feasibility | Developer's phased costs, revenues, financing and cash-flow assumptions |
| Cost reconciliation | Reviewed BOQ, tender scope and actual invoices |

### Notes
RE-31/32/33/38; S27-S30/S59/S60. Price index is an escalation indicator, not a local unit price. Permit costs are benchmarks; tax schedules and asking prices are distinct from market transactions. Construction scope includes materials, equipment, labor, exclusions and dated prices. Market comparables, finance inputs and actual costs remain unacquired. Review NPV/ROI/IRR assumptions and time convention independently before producing financial results. Methods M05/M07/M08 and R08.

## Slide 11 | Data and sources

### Heading
Demand and operational evidence

### Visual
Source table with location and observation glyphs.

| Parameter | Primary resource |
|---|---|
| Administrative boundaries | PSA PSGC; NAMRIA or LGU boundary records |
| Population and demand | PSA census; WorldPop population estimates |
| Traffic and accessibility | DPWH traffic counts; OpenStreetMap; field observations |
| Points of interest | OpenStreetMap; xMap (optional) |
| Post-development performance | Authorized cost, schedule, occupancy and utility records |

### Notes
RE-02/21/22/34/35/36; S49-S51/S57/S58/S62/S63/S65. PSGC codes are not legal parcel polygons. Population estimates are modeled and need comparison with official counts; route proximity is not travel time or legal access. Actuals must link to approved design revision, time period and unit with appropriate consent; time and spatial holdouts are necessary for calibrated traffic and demand forecasts. Methods M10/M11. No measured post-development calibration outcomes were supplied.

## Slide 12 | Data and sources

### Heading
Optional data providers

### Visual
Four provider rows with neutral source icons, capability and intended use. Distinguish existing optional display from candidates. Retained Earth Search and OpenStreetMap are already the current source base; no paid provider is required for the first property comparison.

| Provider | Researched resource | Intended use |
|---|---|---|
| Google | Photorealistic 3D Tiles; Open Buildings | Optional display; independent footprint candidate |
| Microsoft | Planetary Computer; Building Footprints | Environmental imagery and alternative geometry |
| Meteomatics | Weather API | Weather context and time series |
| xMap | Data shop and POI datasets | Location and amenity research |

### Notes
Research completion report section 4; licensing and regulatory findings section 2; source IDs S35-S50. Google 3D Tiles is already an optional visualization capability with unverified access; never extract its imagery/mesh for analytical geometry. Open Buildings is a separate licensed dataset. Microsoft Planetary Computer is a candidate catalog, not the current Earth Search provider; collections have their own rights. Meteomatics is not design rainfall RIDF; xMap coverage and commercial terms require a sample and contract. Verify access, commercial analysis, retention, redistribution, derived use and AI rights separately. No provider-specific screenshots were available with verified redistribution rights; use retained geospatial sample pictures on the next slide, explicitly identified as such.

## Slide 13 | Data and sources

### Heading
Examples of geographic evidence

### Visual
Three panels showing retained Sentinel-2 true-color imagery, Sentinel-derived NDVI vegetation index and mapped OpenStreetMap context. Use real local Capas assets, not simulated map tiles or a claimed Microsoft/Google screenshot. Label native imagery 10 m and vegetation proxy. Display required imagery and OSM attribution.

### Notes
Atlan Capas manifest; retained rasters metadata; source provenance in the product. Sentinel-2 via Element 84 Earth Search, same-scene NDVI and OSM context. The auxiliary index is retained, not an active analytical integration. The OSM image is a closer crop than the other two panels. This is an illustrative study area, not a surveyed parcel. The NDVI color preview uses stored values and masks missing values; no classification or legal land-use inference. Neither the map nor source listing establishes commercial reuse for all intended purposes. Copernicus and OSM attribution remains visible.

## Slide 14 | Data and sources

### Heading
Earlier corridor research

### Visual
Two separate native charts with municipal values from the co-research evidence CSV. Chart 1 median DSM elevation (m); chart 2 reported mapped 100-year hazard area (%). Label as historical regional evidence with incomplete coverage, not property-level risk.

| Municipality | Median DSM (m) | Reported mapped hazard area (%) |
|---|---:|---:|
| Capas | 188.1 | 27.4 |
| Bamban | 315.7 | 21.6 |
| Mabalacat | 99.4 | 34.2 |

### Notes
Atlan_corridor_evidence.csv; research completion report section 3. These are prior co-research findings, transcribed from the retained register, not independently reproduced. Municipal polygons are provisional and NOAH flood coverage is incomplete; hazard area is a mapped scenario statistic, not annual probability, parcel risk or property suitability. Median DSM includes canopy and buildings, not a surveyed grade. Historical industrial and franchise findings are retained where useful, not product requirements.

## Slide 15 | Customer workflow

### Heading
How a developer assesses a property

### Visual
Four steps with role, input and accepted output in a horizontal flow. Visible label: Proposed workflow to validate with customers.

| Step | Role | Evidence and decision |
|---|---|---|
| Acquire | Developer and counsel | Lot, title, access and intended use |
| Survey | Geodetic engineer | Approved boundary, controls and ground surface |
| Investigate | Civil and geotechnical engineer | Hazards, ground conditions and services |
| Concept | Architect and planner | Development program and reviewed layout options |

### Notes
Customer workflow alignment, steps 1-4; original research workbook. This is a workflow hypothesis mapped from desk research, not the result of completed interviews. Observe one real development project and request authorized examples; capture each role's inputs, time, constraints, handoff and accepted outputs. Verify title/rights, survey, hazards and utility evidence before declaring a feasible design. No private project has been selected.

## Slide 16 | Customer workflow

### Heading
From engineering to operations

### Visual
Five horizontal steps with role and handoff, from engineering to operation. Visible label: Proposed workflow to validate with customers.

| Step | Role | Evidence and decision |
|---|---|---|
| Engineer | Civil, structural and MEP | Reviewed grades and utility design |
| Estimate | Quantity surveyor | Material quantities, rates and scoped cost |
| Underwrite | Developer and finance | Concept cost, cash flow and alternatives |
| Review | Planner, LGU and specialists | Reviewed evidence and advance/hold decision |
| Operate | Project manager and operator | Actual spend, occupancy and metered performance |

### Notes
Customer workflow alignment, steps 5-9 and discovery protocol. Professional reviewers retain responsibility for engineering and approval. An Atlan report supports a decision, not a permit or professional certification. Collect consented actuals for later calibration. Interview the developer, architect, surveyor, civil/geotechnical engineer, QS, planner and relevant operators; validate vocabulary, workflow, evidence formats, decision tolerances and authorization. No interviews or professional acceptance have been completed by this research.

## Slide 17 | Analytical methods

### Heading
Descriptive analytics

### Visual
Question: What exists on the property? Three input icons (parcel/survey, context, rules and hazards) converge into GIS overlay; output labels site inventory, developable envelope and coverage. Method labels: area, slope, intersect, distance. No invented site values.

### Notes
Methods M01/M02/M03/M09/M11. Use verified metric geometry, independent survey controls and legal rule geometry. Inventory area, mapped context, elevation, slope, boundaries and documented hazards. Compute intersections and distances with coverage masks; distinguish missing coverage from zero conflict. The developable envelope is conditional on reviewed applicable rules. Describe measured vs regional values, do not infer property facts from imagery alone. GIS and deterministic geometry are sufficient.

## Slide 18 | Analytical methods

### Heading
Diagnostic analytics

### Visual
Question: Why is a site or layout constrained or costly? Two branches map survey and proposed grades to cut/fill drivers, and parcel/rules to intersections. Join at a quantity and cost breakdown. Output labels: restricted area, earthwork volume, quantity × unit rate, cost difference.

### Notes
Methods M02/M05/M07/M09. Compare on the same development program and reviewed inputs. Identify each rule intersection, quantity difference and rate contribution independently. The sum of quantity times rate plus explicit scoped items yields cost; trace changes to geometry and unit rates. Do not infer causation from map correlations or an opaque weighted score. Show unknown hard constraints as hold. Independent GIS and QS reconciliation required.

## Slide 19 | Analytical methods

### Heading
Predictive analytics

### Visual
Question: What changes under a proposed design? Native chart for the documented numerical check, not an actual site: a 100 m × 100 m surface raised or lowered 1 m. Separate cut/fill series. Side flow surveyed ground + proposed grades → volume + rates → concept cost range. Show conditional outputs for runoff and finance as future reviewed models.

| Numerical check | Cut (m³) | Fill (m³) |
|---|---:|---:|
| Raised 1 m | 0 | 10000 |
| Lowered 1 m | 10000 | 0 |

### Notes
Methods M03/M05/M08/M09/M12; original acceptance catalogue AC-05/06/07/13. The 100 m square is an analytical fixture with exact expected volume, not a property or an executed test. Integrate positive and negative elevation differences using compatible surfaces; report both volumes, then multiply reviewed quantities by local rates and vary reviewed assumptions. Use actual design rainfall and drainage for conditional flows, later reviewed cash-flow inputs for financial outcomes. No trained forecasting model or calibrated risk probability exists; model physics and statistical learning need independent observations and expert validation.

## Slide 20 | Analytical methods

### Heading
Prescriptive analytics

### Visual
Question: Which design should advance? Same property and program → two architect-reviewed alternatives → verified constraint checks → compare developable area, earthworks, cost and sensitivity. Unknown or conflicting hard restriction leads to hold. Human chooses advance/hold after review; no fake scores.

### Notes
Methods M02/M05/M09 and acceptance catalogue AC-09/10. Compare admissible alternatives on common objectives and constraints; disclose program differences. Hard constraints are reviewed, and missing or conflicting evidence blocks an affirmative recommendation. Preserve cost versus engineering trade-offs without an arbitrary composite score. Optimization can enumerate alternatives once the feasible domain is established. The model does not issue permits or autonomous approvals.

## Slide 21 | Analytical methods

### Heading
Model selection and applied AI

### Visual
A concise method comparison table with one icon per approach. Distinguish evidence-based screening, later calibrated simulation and optional language-model assistance.

| Method | Application | Evidence required |
|---|---|---|
| GIS and deterministic calculations | Constraints, earthworks, quantities and costs | Survey, reviewed rules and rates |
| Physics-based simulation | Drainage, water, power and transport networks | Boundary conditions and domain validation |
| Statistical and machine learning models | Demand, cost and operational forecasts | Measured outcomes and independent holdouts |
| Constraint optimization | Compare feasible development configurations | Reviewed hard constraints and objectives |
| LLM-assisted retrieval | Explain results and identify missing evidence | Authorized sources and verified tool outputs |

### Notes
Engineering and analytics methods M09/M10/M12 and the final research report. Start with explainable geometry and deterministic calculations, then use domain physics when the corresponding boundary conditions and calibration evidence are available. Trained statistical or machine learning models require representative labels, leakage controls, independent site/time holdouts and a demonstrated improvement over a baseline. Optimization can search only reviewed feasible alternatives. Language models are optional assistants to retrieval and explanation; they must not invent engineering inputs or act as professional decision makers. The research does not establish a calibrated ML model, autonomous approval or new platform dependency.

## Slide 22 | Analytical methods

### Heading
Analytics across five aspects

### Visual
Five-row, five-column comparison table. Visible subtitle: Proposed analytical capabilities.

| Aspect | Descriptive | Diagnostic | Predictive | Prescriptive |
|---|---|---|---|---|
| Behavioral | Travel patterns | Congestion causes | Future trips | Improve accessibility |
| Societal | Population | Service shortages | Housing demand | Improve service distribution |
| Environmental | Existing hazards | Risk factors | Future runoff | Recommend suitable layouts |
| Ecological | Vegetation cover | Habitat loss | Land-cover changes | Preserve sensitive areas |
| Economic | Property costs | Cost drivers | Financial returns | Compare investments |

### Notes
This matrix describes proposed analytical capabilities, not completed simulations. The final research register RE-21/22/34/35/36 and methods M10/M11 address mobility, population and demand evidence; behavioral calibration and societal impact need further research. RE-03/04/06/08/09/13/16/26/27/28 and methods M01-M05 cover natural hazards, physical conditions, earthworks and infrastructure. RE-07/17/18/25 address water, vegetation, land cover and agricultural land; these are screening evidence, not biodiversity or habitat assessments. Habitat loss and fragmentation, ecosystem health and community access, affordability and displacement are proposed research extensions. RE-31/32/33/38 and methods M05/M07/M08 address costs, valuation and cash flow. Real-property inputs, measured outcomes, professional review and independent validation remain necessary. Use transparent trade-offs rather than an arbitrary combined score.

## Slide 23 | Proposed design

### Heading
Proposed system design

### Visual
Four-stage architecture flow, with retained capabilities and proposed changes clearly separated beneath each node. Existing technology names appear on one quiet line, not as subheader mechanics.

| Layer | Retain | Add or extend |
|---|---|---|
| Evidence intake | Source context and project records | Authorized parcel, survey, design, rules and rates; source quality checks |
| Site planning | Interactive map, globe and plan | Surveyed terrain, legal envelope, reviewed design import |
| Analysis | Deterministic calculation and placement checks | GIS rules, earthworks, quantities, costs and sensitivity |
| Decision | Comparison, saved results and report | Verified evidence binding, reproducible outputs, review and private access |

### Notes
System architecture alignment, proposed extension table; engineering methods M09/M16; current product revision specified in the final research report. Preserve Next.js, React, TypeScript, PostgreSQL, Cesium, MapLibre and SVG. Add prepared GIS package validation, explicit horizontal/vertical reference, authorized evidence versions and permissions, reviewed parcel rules, independent exact calculations and output traceability. No new database, game engine or commercial dependency is necessary initially. Supported semantic IFC, calibrated drainage and network models, and optional LLM explanation follow appropriate validation and rights gates. AI may retrieve approved sources and explain verified deterministic outputs; it cannot fabricate inputs or professional decisions. Shared private intake requires identity and access controls before actual records enter the service.

## Slide 24 | Findings and actions

### Heading
Research findings and remaining gaps

### Visual
Three figures for research coverage (44 requirements, 151 source records, 15 acceptance criteria) above horizontal native status chart. Separate short status panel for unresolved site evidence, engineering validation, and customer workflow validation.

| Requirement research status | Count |
|---|---:|
| Resolved by desk research | 2 |
| Partially resolved | 32 |
| Blocked by external evidence | 6 |
| Deferred by product stage | 4 |

### Notes
Final research report section 1; pending research register; source register and original acceptance catalogue. The two narrow resolutions concern DSM suitability and slope computation methods only. The 44 rows and 151 records are traceable research deliverables, not datasets acquired or product features implemented; no release gate has passed. The major gaps are authorized parcel, survey, applicable zoning and hazards, utility capacity, architect concepts and quantities/rates; asset rights; customer workflow discovery; independent engineering and finance validation. The research has identified a defensible acquisition and methods roadmap, not completed field studies or commercial permission.

## Slide 25 | Findings and actions

### Heading
Research gaps across five aspects

### Visual
Native stacked horizontal bar chart of selected existing register requirements by aspect and research status. The chart counts linked requirements, not coverage percentages. Rows can overlap across aspects. Right panel shows Russel's three main research priorities, with combined environmental and economic follow-up.

| Aspect | Open or deferred | Desk resolved |
|---|---:|---:|
| Behavioral | 6 | 0 |
| Societal | 8 | 0 |
| Environmental | 15 | 2 |
| Ecological | 5 | 0 |
| Economic | 6 | 0 |

### Notes
Counts are a new thematic crosswalk of the existing 44-row pending-research-register.csv, not a measured research completion score. Count each selected requirement at most once within an aspect; shared requirements can contribute to several aspects. Open or deferred includes partially resolved, blocked and deferred research statuses. Desk resolved refers only to the narrow desk-research questions in RE-03/04, not software or professional readiness.

Behavioral: RE-21, RE-22, RE-34, RE-35, RE-36, X-05. Societal: RE-02, RE-21, RE-22, RE-24, RE-26, RE-27, RE-29, RE-34. Environmental: RE-03 through RE-16 and RE-26 through RE-28. Ecological: RE-06, RE-07, RE-17, RE-18, RE-25. Economic: RE-28, RE-31, RE-32, RE-33, RE-36, RE-38. This is a selected crosswalk of direct topics, rather than an exhaustive classification of all 44 rows; do not sum the counts to obtain unique requirements.

Russel should prioritize behavioral observations, societal impacts and ecological outcomes that are poorly represented by existing contextual datasets. Specifically research travel and occupancy behavior and calibration; housing affordability and access to public services; habitats, biodiversity and ecological impact. Extend environmental and economic research where site measurements, local costs and validation remain unavailable. Deliver the five-aspect report, 20-capability analytics matrix and additional dataset register. See engineering-and-analytics-methods.md M09-M11 and the final research completion report for evidence boundaries.

## Slide 26 | Findings and actions

### Heading
Research and project coordination

### Visual
Dark conclusion. Three columns show each person's task and expected deliverable.

| Person | Task | Expected deliverable |
|---|---|---|
| Joshua · AI research lead | Define analytical methods and simulation calculations | Model specifications, formulas and validation examples |
| Russel · AI research assistant | Research the five aspects and verify datasets | Research report, analytics matrix and dataset register |
| Yushin · Project manager | Coordinate research and development | Task tracker with owners, deadlines and dependencies |

### Notes
Joshua defines the methods, inputs, units, formulas and validation cases for analytical functions, working with Geniel on implementation. Russel owns the five-aspect research extension: behavioral, societal, environmental, ecological and economic. Produce a report, a 5 × 4 analytics matrix and a source register with coverage, availability and access requirements. Yushin coordinates tasks, deadlines, dependencies and reviews with the team. These are assignments for agreement, not completed work.

## Slide 27 | Findings and actions

### Heading
Development, design and business

### Visual
Dark conclusion. Three columns show each person's task and expected deliverable. Jerico's stakeholder discussion is a separate handoff because he will not attend the research presentation.

| Person | Task | Expected deliverable |
|---|---|---|
| Geniel · Full-stack lead | Extend the existing POC | Property data integration and scenario comparison |
| Troy · Design engineer | Design property planning workflows | Figma designs for property setup, site analysis and development comparison |
| Jerico · Business lead | Discuss the six stakeholder questions with real estate professionals | Confirmed pain points, desired simulation outputs, data availability and potential pilot property |

### Notes
Geniel integrates property evidence and scenario comparison into the existing application, using agreed input and calculation contracts with Joshua. Real-property analysis depends on authorized evidence and professional review. Troy designs three workflows in Figma: property setup for boundaries, surveys and plans; site analysis for terrain, hazards, utilities and restrictions; and development comparison for two proposed layouts, earthworks, risks and costs. Show missing evidence explicitly.

Jerico's separate stakeholder handoff consists of six informal meetup questions:

1. How do you assess whether a property is worth developing?
2. What's the biggest challenge you face during property planning?
3. What data do you need, and which are hardest to obtain?
4. What factors matter most when comparing development options?
5. If Atlan could simulate a proposed development before construction, what results would you want to see?
6. Would you be open to sharing sample documents or a property for us to test with?

Record the answers and any potential pilot property. A stakeholder discussion does not establish data permission or professional approval.

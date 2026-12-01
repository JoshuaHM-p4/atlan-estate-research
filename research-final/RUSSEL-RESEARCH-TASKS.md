# Russel's research assignment

**Owner:** Russel, AI research assistant. **Reviewer:** Joshua, AI research lead.

The team needs to establish which datasets are accessible and sufficient for the first interactive property builder (Roblox-style), then extend the research across the behavioral, societal, environmental, ecological and economic aspects. Dataset sufficiency is still an open decision. Jerico's stakeholder discussions will help establish which workflows and outputs customers actually need.

## 1. Start here

- [Pending research register](pending-research-register.csv): existing 44 requirements, their status and remaining dependencies.
- [Verified source register](verified-source-and-access-register.csv): 151 source records, URLs, access methods, limitations and rights. Use the S-identifiers below to find the existing source records. Recheck them; earlier access observations are not current guarantees.
- [Engineering and analytics methods](engineering-and-analytics-methods.md): existing calculation methods and validation boundaries.
- [Acquisition requests](acquisition-and-validation-requests.md): unsent requests for official and professional evidence.
- [Research presentation plan](../presentation/revised-plan.md): slides 22 and 25 explain the five aspects and current research gaps.

Do not repeat the completed repository audit or change the original RE-/X- identifiers. This assignment extends the research, not the product code.

## 2. First priority: confirm data accessibility for the property builder

Check the sources in the order below. For each one, identify the exact dataset or document, whether it can actually be obtained, and whether it is suitable for the intended property-planning use. The reported access routes are candidates from earlier research, not promises of availability.

| Priority | Data needed | Primary source or acquisition route | What to confirm | Existing requirements / source IDs |
|---|---|---|---|---|
| 1 | Legal parcel boundary and title | LRA, DENR/Lands Management Bureau, owner and geodetic engineer | Approved parcel polygon, technical description, legal area and coordinate reference; permission and request procedure | RE-01, X-01; S01-S06 |
| 1 | Surveyed terrain and GPS/total station data | Licensed geodetic engineer, NAMRIA for reference/control | Actual ground points, contours, breaklines, horizontal CRS, vertical datum and units; sample CSV, LandXML or CAD exchange | RE-03/04/05/28, X-01; S03-S06, S26 |
| 1 | Zoning, permitted use and building restrictions | LGU CPDO/MPDO and OBO; DHSUD; current local ordinance and maps | Applicable land classification, setbacks, height, density/FAR, easements and official document access | RE-24/25/37; S07-S13, S67-S69 |
| 1 | Architectural layouts and material quantities | Architect, developer and quantity surveyor; buildingSMART for technical test models | Authorized plans, footprint, GFA, levels, materials, BOQ and measurement rules; two comparable layouts. Sample BIM files do not replace project plans | RE-29/30/31; S27, S32-S34 |
| 1 | Local construction and earthwork costs | QS, contractor, suppliers; DPWH and PSA as benchmarks | Dated local rates with quantity, unit, specification and scope; verify that public benchmarks are not actual quotations | RE-28/31/32/38; S27-S29, S59-S60 |
| 2 | Base imagery and regional elevation | Existing Earth Search/Sentinel-2; Copernicus DEM; Microsoft Planetary Computer as alternative | Philippine coverage, exact collection, resolution, nodata, date, download/signing and reuse rights; distinguish DSM from survey DTM | RE-03/17/18; S40-S43, S56 |
| 2 | Building footprints and roads | Existing OpenStreetMap; Google Open Buildings; Microsoft building footprints | Extract coverage, release date, omissions, positional accuracy, licence and attribution; legal access remains separate | RE-19/20/21; S35-S37, S44-S46, S50, S63 |
| 2 | Hydrology, surface water and rainfall | HydroBASINS, HydroRIVERS, JRC Global Surface Water, PAGASA RIDF | Regional watershed/water data vs site drainage, station/duration/return period, request process and usable format | RE-06/07/15/16; S17-S18, S52-S54, S66 |
| 2 | Flooding, landslides, faults and ground motion | MGB, PHIVOLCS, HazardHunterPH | Map coverage, resolution, classification, version, downloadable data vs viewing only; site review | RE-08/09/10; S14-S16, S61 |
| 2 | Soil, groundwater and slope protection | BSWM, SoilGrids, civil/geotechnical engineer | Regional soil layers and uncertainty; access to actual boreholes, lab results and design parameters | RE-13/14/28; S19-S21, S55 |
| 2 | Electric corridors, water supply and wastewater | NGCP/distribution utility, NWRB, water district, LGU, DENR-EMB | Mapping, confirmed clearances, capacity, service/connection and discharge evidence; operator request procedure | RE-11/12/26/27; S12-S13, S22-S24 |
| 2 | Agricultural land and conversion restrictions | BSWM, DAR, DA, NIA | NPAAAD/SAFDZ maps, irrigation status and official conversion/classification evidence; satellite cover is not legal classification | RE-25/37; S09-S11, S67 |

Priority 1 supports the proposed first real-property comparison. Priority 2 supports site context and additional screening where relevant to the actual use and location. A critical hazard or utility restriction cannot be ignored merely because it falls under priority 2. The final required subset must be agreed after Jerico confirms the customer problem and pilot scope. Formal engineering, permitting and full city simulation are not requirements for the initial interactive prototype.

### Provider checks

| Provider | Confirm before recommending integration |
|---|---|
| Google (S35, S38-S39) | Distinguish Open Buildings from commercial map/3D visualization. Verify separate licences, local coverage, API billing and whether the intended storage or analytical use is permitted. |
| Microsoft (S42, S44-S46) | Exact Planetary Computer collection and upstream licence; asset signing, download and local coverage. Building footprints are a separate product. |
| Meteomatics (S47-S48) | Philippine weather parameter coverage, historical period, sampling interval, access and terms. Do not substitute weather forecasts for PAGASA design rainfall. |
| xMap (S49) | Philippine POI/mobility availability, exact product, geographic coverage, access/price and aggregated data rights. No personal trajectories. |
| Existing open providers (S40-S41, S50, S52-S56, S63) | Verify exact version, sample, quality, coverage and upstream rights before proposing a replacement. |

No paid account or new provider is required by default. Use an existing rights-cleared source where it meets the confirmed need.

## 3. Five-aspect research extension

Prioritize behavioral, societal and ecological gaps. Environmental and economic methods have more existing research, but still need real measurements, costs and validation. Research all five; do not train a model or assert outcomes from missing evidence.

### A. Behavioral (highest research priority)

- Research travel patterns, trip generation, transport mode, occupancy and household preferences; determine how these affect property use and access.
- Identify actual observations needed for behavioral or agent-based models: classified traffic counts, origin/destination aggregates, travel times, occupancy and survey responses.
- Start with OSM roads (RE-21), xMap's optional aggregate mobility (RE-22), PSA/WorldPop (RE-34), DPWH/LGU traffic data (RE-35) and authorized operator actuals (RE-36). Source records S49-S50, S57-S58, S62-S63.
- Confirm whether local, consented and representative observations exist; investigate trip-generation and agent-model calibration requirements (X-05). Population counts are not observations of behavior.

### B. Societal (highest research priority)

- Research population, household composition, housing demand and affordability, school/healthcare/public transport access, community impact and possible displacement.
- Start with PSA POPCEN/PSGC and WorldPop (RE-02/34; S51, S57-S58), OSM/POIs and roads (RE-21/22), LGU zoning (RE-24) and utility capacity (RE-26/27).
- Investigate potential additional sources such as PSA household income/expenditure statistics and LGU/DHSUD housing or local service inventories. These are candidate sources to verify, not newly validated dataset access.
- Determine the geography, aggregation, units and privacy constraints. Do not infer household affordability or displacement from a population raster alone.

### C. Environmental

- Verify elevation, surveyed terrain, flooding, landslides, seismic hazards, rainfall, soil, drainage, water and wastewater inputs listed in section 2 (RE-03 to RE-16, RE-26 to RE-28).
- Determine what existing regional maps can screen, and what requires actual engineering measurements, design storms, field studies or independent professional review.
- Research environmental assessment applicability and pollutant/discharge data where relevant to the proposed use; consult DENR-EMB and the actual local authority. National rules and hazard maps do not establish site compliance.

### D. Ecological (highest research priority)

- Research vegetation cover, habitat types, biodiversity, habitat fragmentation, land-cover change and ecosystem services. Determine which impacts can be measured from reliable mapped evidence and which require ecological surveys.
- Start with ESA WorldCover, Sentinel-2 imagery/NDVI, HydroSHEDS and JRC water extent (RE-06/07/17/18/25; S41, S52-S56).
- Investigate DENR biodiversity/protected-area data, relevant LGU environmental inventories and appropriately licensed biodiversity occurrence datasets as candidate sources. Verify actual Philippine coverage, permitted use and sensitivity of location records.
- Identify data and methods for comparing habitat loss or connectivity between alternative designs. Green area, NDVI or agricultural cover alone does not measure biodiversity or ecosystem health.

### E. Economic

- Verify materials, BOQ, construction/earthwork rates, land valuation, market comparables, vacancy, sales/rent, absorption, financing, operating costs and actual development expenditure (RE-28/31/32/33/36/38).
- Start with PSA permit statistics and price indices, DPWH benchmarks, BIR/assessor tax references and licensed appraiser/QS/developer evidence (S27-S30, S59-S60).
- Separate public benchmarks and asking/tax values from actual transactions and local quotes. Identify what is accessible, at what date and geography, and where permission is needed.
- Research the evidence needed for cost sensitivity and financial feasibility, including NPV/IRR/ROI definitions. Joshua owns the detailed model specifications and calculation validation; Russel owns input-source research.

## 4. Apply the four analytics to every aspect

The table is a proposed research framework, not a statement that Atlan has implemented these capabilities.

| Aspect | Descriptive | Diagnostic | Predictive | Prescriptive |
|---|---|---|---|---|
| Behavioral | Travel patterns | Congestion causes | Future trips | Improve accessibility |
| Societal | Population | Service shortages | Housing demand | Improve service distribution |
| Environmental | Existing hazards | Risk factors | Future runoff | Recommend suitable layouts |
| Ecological | Vegetation cover | Habitat loss | Land-cover changes | Preserve sensitive areas |
| Economic | Property costs | Cost drivers | Financial returns | Compare investments |

For each of the 20 cells, record the decision question, data inputs and units, source IDs, method candidate, measurable output/KPI, validation data, access gap and appropriate development stage. Prefer GIS and deterministic calculations when sufficient; statistical, ML and agent-based models require independent observed outcomes and calibration. Do not invent KPI thresholds or accuracy targets.

## 5. How to verify data accessibility

A public web page is not evidence that its data can be downloaded or used commercially. Check the actual download/API/documentation and licence. Inspect a small permitted public sample if available, without purchasing, submitting agency requests or using restricted property evidence. Record each source separately, including failed checks.

| Field | What to record |
|---|---|
| Dataset / source | Exact title, publisher, existing RE-/X-/S- ID or clearly marked new candidate, URL and release/version |
| Access status | Download/sample verified; portal/view only; registration required; request required; paid/contract; blocked; unknown |
| Coverage and quality | Philippines/local geographic extent, date range, spatial resolution, units, CRS/vertical datum where relevant, missingness and limitations |
| Format and retrieval | Actual file/API format, access route, account/approval requirements, sample filename/metadata if lawfully available |
| Rights | Access, commercial analysis, retention, redistribution, derived products and AI use; check each separately, with licence/terms evidence |
| Verification | Date checked, what was actually opened/downloaded, sample quality check, unavailable reason and proposed alternative |
| First-builder suitability | Essential, useful context, later-stage or not applicable; state what decision or output the data supports and what would make it sufficient |

If the pilot location is not confirmed, verify national/regional scope and sample availability only. Mark actual property coverage, local permissions and professional suitability as pending. For request-only evidence, document the correct authority, requested fields and approval route without contacting anyone; use the [acquisition request drafts](acquisition-and-validation-requests.md) once authorized.

## 6. Deliverables and completion checklist

Return these as a separate research extension for Joshua to review; do not overwrite the original registers.

- [ ] **Dataset access register (CSV)**: one row per exact dataset/source, all fields in section 5, mapped to existing requirements or explicitly marked new.
- [ ] **Five-aspect research report (Markdown)**: findings, gaps, Philippine sources, limits and priority recommendations. Include what could not be verified.
- [ ] **Five-aspect analytics matrix (CSV)**: 20 rows, one per aspect/analytic combination, with inputs, method, output, validation and stage.
- [ ] **First-builder sufficiency checklist (Markdown)**: each proposed initial output matched to required inputs, accessible evidence, missing inputs, proposed fallback and decision status (`ready for prototype`, `conditional`, `blocked`, or `later`). Separate illustrative inputs from actual property evidence.

### Handoff and dependencies

- **Russel:** complete source/access checks and five-aspect findings; send the proposed minimum dataset and unresolved items to Joshua.
- **Joshua:** review analytical suitability and define the model/calculation specifications and validation examples.
- **Jerico:** confirm real estate agent/developer workflow, pain points, technology adoption, desired outputs, minimum useful property information and possible authorized pilot through stakeholder discussions. Until those answers exist, the first-builder scope and dataset sufficiency remain provisional.
- **Troy and Geniel:** use the confirmed workflow and data format/availability information to design and implement the initial property builder. Yushin tracks dependencies and review dates.

The assignment is complete when every listed priority source has a documented access disposition, every analytical cell has a supported method/data path or a stated gap, and the team can decide which evidence is essential for the first builder. It is valid to report a dataset unavailable. No claim of actual acquisition, engineering accuracy, commercial permission or customer validation follows from desk research alone.

# 02 — Research scope reconciliation

## Authority and evidence boundary

This is a read-only alignment audit dated 26 November 2026, not an adopted architecture or regulatory opinion. Local files actually supplied are under `research_context/`, not the hyphenated path in the brief. No external source pages, historical GitHub repositories, API accounts or databases were accessed. Links identify acquisition/validation targets; their contents and present terms were not independently verified in this pass.

Priority: current user direction → local implementation for status → consolidated research for requirements → historical notes for provenance. An architecture diagram is not an implementation. A catalog entry is not a downloaded dataset. A research calculation is not a calibrated model.

### Reference convention used across this directory

- `R §n / p.n`: [Atlan Estate Research Report](../research_context/Atlan_Estate_Research_Report.pdf), numbered section and printed PDF page. Fourteen pages, dated 26 November 2026.
- `D RE-nn`: [Dataset Register](../research_context/Atlan_dataset_register.csv), unique ID; CSV line = numeric ID + 1.
- `W 'sheet'!A2:F9`: [Research Workbook](../research_context/Atlan_research_register.xlsx), actual sheet/cell coordinates. Seven sheets: `Read me`, `Dataset register`, `Corridor evidence`, `Rule candidates`, `Customer workflow`, `Blockers`, `Four analytics`.
- `C row n`: [Corridor Evidence](../research_context/Atlan_corridor_evidence.csv), physical CSV line including header.
- `S slide n`: [Presentation](../research_context/Atlan_Estate_research_presentation.pptx), twelve slides; corroborative restatement, not independent evidence.
- Repository references use `atlan/path:line-range` relative to this directory's parent. Markdown links point to local files; line numbers describe the audited working files, not proof of runtime behavior.
- Status: **implemented** = executable path and data structures inspected; **partial** = narrower working component, missing required semantics; **planned** = documentary proposal with no executable implementation found; **absent** = not found in the inspected source/dependency/data inventory. None means operationally verified here.
- Evidence labels: **FACT** directly inspected; **PRIOR FINDING** supplied historical result, not reproduced; **ASSUMPTION** requires validation; **RECOMMENDATION** proposed engineering choice; **OPEN** unresolved authority/data/design question.

## What changes and what survives

| Topic | Evidence and classification | Alignment disposition |
|---|---|---|
| Latest scope | FACT: current brief; R §1 p.1 shifts to property feasibility, development, architecture and engineering | Real estate governs this audit; no franchise revenue targets |
| Old freeze | FACT: `atlan/docs/research/03-poc-decision-freeze.md:5-19,75-89,126-139` still says LOCKED, industrial growth, traffic + ROI | Preserve as history. Do not carry its traffic-first or hazard-deferral rules into property safety screening |
| Franchise transition | FACT: `atlan/docs/research/07-decision-log.md:100-142` records draft, partial confirmation and handoff changes | Preserve decisions; store sales, footfall and store OPEX are not core Estate requirements |
| Present product | FACT: `atlan/web/PRODUCT.md:3-13`; types in `web/src/lib/atlan-types.ts:12-58` support editable footprints, not IFC or cadastral parcels | Reuse editor, scenarios and deterministic models; add property semantics and evidence |
| Philippine / Central Luzon pilot | RECOMMENDATION in R §11 p.13; W `Read me`!A2:B2 | Sensible initial jurisdiction given retained Capas assets, but not an established customer/site decision |
| Primary buyer | RECOMMENDATION in R §8 p.10; W `Customer workflow`!A2:F9 | Developer buyer with professional collaborators is a discovery hypothesis |
| Provenance / human decision | FACT: old principles at `docs/research/01-ml-llm-analytics-map.md:25-43,70-76`; R §2 p.2 | Keep source traceability, uncertainty, explainability and human approval |
| Simulation progression | FACT: current brief; R §9 p.11; S slide 10 | Stage 1 property builder → Stage 2 interconnected development → Stage 3 comprehensive simulation; not game-engine procurement requirements |
| Proposed technologies | RECOMMENDATION: R §7 p.9 / §9 p.11 suggests PostGIS, Python GIS, solvers and RAG | Evaluate incremental additions. Current Next.js + PostgreSQL remains the application backbone |

## Research extraction by concern

- **Datasets:** D RE-01–RE-38 and W `Dataset register`!A1:J39 specify parameters, acquisition channels, formats and limitations. Full one-to-one mapping is in [03](03-requirements-traceability-matrix.csv). Nothing in `Existing evidence` establishes production ingestion.
- **Architecture/planning:** R §5B p.6 / §8 p.10 calls for site development plans, floor plans, sections, GFA, BIM/IFC, materials and professional collaboration. No authorized property design supplied; samples may test a parser only.
- **Engineering:** R §5A p.5 / §6 pp.7–8 identifies survey DTM, groundwater, boreholes, RIDF, utilities, fault metadata, cut/fill and slope protection. Physical design needs field inputs and specialist review, not rendered visual detail.
- **Regulation:** R §10 p.12 / W `Rule candidates`!A2:F9 lists candidate laws and local ordinances; none is site-reviewed. Applicability, effective version, exceptions and actual spatial margins are required before a check can produce an affirmative result.
- **Licensing:** W `Read me`!A5:B7 distinguishes evidence, links, requests and untested commercial accounts. Storage, redistribution, derived products and AI use are separate rights. Openly viewable does not mean commercially reusable.
- **AI/analytics:** R §7 p.9 / W `Four analytics`!A2:F5 prioritizes GIS, engineering equations, cash flow, sensitivity and constrained alternatives. LLMs retrieve/orchestrate/explain; no engineering numbers from prose generation.
- **Workflows:** R §8 p.10 / W `Customer workflow`!A2:F9 supplies eight role workflows and interview questions, not validated customer demand. [07](07-customer-workflow-alignment.md) maps these to the actual app.
- **Blockers:** R §11 p.13 / W `Blockers`!A2:C11: no real parcel, survey, drawings, quantities, rights or API accounts. Repository access is now resolved by the supplied checkout; other dependencies remain open.

## Existing co-research evidence

R §2 pp.2–3 reports 124 sources: 40 completed research items, 15 blocked, 9 searched without suitable evidence and 3 deferred (67 statuses in that summary). The underlying 124-row source register was not supplied locally or fetched. Do not reconcile source counts and requirement counts as though they were the same denominator. The current dataset register has 38 requirements, not 124 ingested datasets.

| Municipality | Median DSM m | Tree cover % | Mapped 100-year hazard % | Google detections ≥0.65 | 2024 census population |
|---|---:|---:|---:|---:|---:|
| Capas | 188.1 | 55.8 | 27.4 | 76,827 | 162,724 |
| Bamban | 315.7 | 72.7 | 21.6 | 37,523 | 81,012 |
| Mabalacat | 99.4 | 38.3 | 34.2 | 95,257 | 306,594 |

**PRIOR FINDING:** C rows 2–4 / W `Corridor evidence`!A2:L4. Municipal statistics use provisional COD-AB coverage. They are not parcel flood probabilities, bare-earth survey elevations, verified building inventories or current housing demand. Raw rasters, original municipal polygons, processing code and full reproduction logs are not in these companion artifacts; reproducibility remains unverified. D RE-21's 96.3% directed-road SCC is also historical, not this application's routing accuracy. Census-constrained WorldPop agreement is not independent validation (D RE-34).

## Contradictions requiring explicit disposition

1. **LOCKED old scope vs Estate brief:** this audit follows the latest brief. Formal product decision/documentation cutover is still needed; no historical file was rewritten.
2. **Old suggested CRS vs actual study:** `docs/research/05-base-01-ingest-checklist.md:35-41,158-166` prescribes EPSG:32651; `web/public/geodata/capas/manifest.json:15-16` records source EPSG:32650/display EPSG:4326. Capas longitude 120.5917° is within UTM zone 51; the imagery tile's native CRS need not match the chosen site analysis CRS. Do not relabel either dataset or apply the historical CRS blindly. Record explicit verified transforms and survey datum/vertical reference.
3. **Research provider preference vs implementation:** R §4 p.4 recommends Planetary Computer + Google Open Buildings. Retained imagery actually comes from Element84 Earth Search, and current footprints are OSM (`web/docs/GEOSPATIAL-SOURCES.md:7-27`). Keep working sources; substitute or add only after a quality/rights comparison.
4. **First-stage BIM ambition vs smallest demonstrator:** R §5B p.6 proposes actual BIM ingestion. Recommended P0 uses an authorized architect-supplied footprint/GFA and reviewed quantity schedule with traceable manual mapping; full IFC subset import is P1. This is a proposed delivery sequence, not a claim the report already approved it. No free-form PDF-to-structural model shortcut.
5. **Register P0 vs delivery critical path:** original priorities mean essential research specifications (W `Read me`!A3:B4; S slide 5). [03](03-requirements-traceability-matrix.csv) preserves original priority and separately stages acquisition, screening and advanced simulation. P0 requires relevant utility/soil/hazard evidence or explicit hold/unknown status, not complete network solvers or paid weather integration.
6. **Confidence vocabulary:** historical High/Medium/Low based mainly on source proximity (`docs/research/03-poc-decision-freeze.md:110-122`) is not probability or engineering assurance. Record actual accuracy, calibration, resolution and review independently; never mark a blueprint automatically high accuracy.
7. **Report access blocker:** R §1 p.1 / W `Blockers`!A2:C2 states final repository 404. Resolved for this local audit only; remote permissions/deployment were not tested.

## Primary artifact fingerprints

SHA-256 recorded by local `sha256sum`; no source artifact changed.

| Artifact | SHA-256 |
|---|---|
| Report PDF | `d28aede1672eb5d5c18890ca01c94ee03839bff376a24ccde69197996df38b72` |
| Dataset CSV | `69e00c861db6dc77eaa2d3b8987b224a566f26c08660b3f38d6df7df9ebb856f` |
| Workbook XLSX | `f707ef86e72f2f4310afe371d5d5b27c3b11888c3397deb1559f494f9128cb7f` |
| Corridor CSV | `d89da22250ef839ac3de01b06a1ea6e294b4e601ae12f6638da55894fc657918` |
| Presentation PPTX | `055782e00740e0d2d2250be4f29e734aaf5dc12d68c0892bc585eb1171fea8c7` |

Workbook extraction: standard-library ZIP/XML read after the document reader returned no conversion output. Rows and cells above refer to the workbook itself, not fabricated spreadsheet line numbers. Historical remote repositories were not consulted: supplied evidence suffices for alignment; reproducing municipal figures and verifying current source/licensing claims remain explicitly open.

# Atlan Estate research

Repository-aware research for **property development, architectural planning, engineering constraints and transparent scenario comparison**. This is the research repository, not the product implementation or a professional engineering approval system.

Start with [`INDEX.md`](INDEX.md). The current working research package is [`research-final/`](research-final/README.md). Its final findings supersede provisional/reconciled packages and earlier alignment recommendations where they differ. Original context and alignment are preserved under [`archive/`](archive/README.md) as historical evidence. Industrial traffic-first and franchise studies are historical scope, not the current Estate delivery objective.

## Repository structure and authority

| Path | Purpose / status |
|---|---|
| [`research-final/`](research-final/README.md) | Six supplied final deliverables, source/requirement registers, integration notes and continuation handoff; current research entry point |
| [`archive/research-alignment/`](archive/research-alignment/00-executive-summary.md) | Original repository-aware audit and 15 acceptance criteria; historical baseline and stable ID definitions, not proof that recommendations were implemented |
| [`archive/research_context/`](archive/research_context/) | Five original consolidated report/workbook/presentation/CSV evidence artifacts; preserve provenance and original caveats |
| [`atlan/`](https://github.com/Axon-Enjin/atlan/tree/1878f70b55f12a0503f679d4e4895b32e278abb4) | Private product Git submodule, pinned for code evidence; source is not copied into this research repository |
| [`INDEX.md`](INDEX.md) | Research navigation and priority order |
| [`AGENTS.md`](AGENTS.md) / [`CLAUDE.md`](CLAUDE.md) | Instructions for research and development assistants |
| [`presentation/`](presentation/revised-plan.md) | Current stakeholder presentation, editable PowerPoint, PDF preview, typeface bundle and slide source; research-final remains authoritative |

**Verified product baseline:** `1878f70b55f12a0503f679d4e4895b32e278abb4` (tree `8da4e023e9b2a2db8f9b603466c041fc2937b75d`). The local submodule matches this revision; integration does not update its pointer or source. Research commit `a9335833906cdbbd4fc628439fe7ac701ab2a2f5` is the supplied final package's historical research baseline, not a moving reference to the newest integration commit.

Use the latest stated Estate direction for scope, pinned executable code for implementation status, final research for recommendations, and earlier artifacts for historical evidence. Flag conflicts; do not silently turn a proposed method, source listing or diagram into an implemented capability.

## Current product and limits

At the pinned baseline, Atlan has a Next.js / React / TypeScript application, PostgreSQL project/run persistence, Cesium/MapLibre/SVG views, editable rectangular proposal models, shared placement screening, two scenarios, deterministic illustrative indicators, snapshots and retained Sentinel/OSM context. Google Photorealistic 3D Tiles is an optional display integration, not verified live coverage or analytical geometry. Auxiliary DSM/NDVI/GHSL grids are retained without an active runtime analytical consumer identified by the source audit.

It does **not** establish legal parcels/ownership, approved site rules, surveyed terrain analysis, semantic IFC/BIM quantities, actual construction prices, development cash-flow feasibility, calibrated infrastructure networks, dynamic city simulation or connected ML/LLM services. Local WGS84 placement is not a general survey transformation; prototype collision buffers are not legal setbacks. Existing snapshots are useful traceability, not complete scientific replay. Current anonymous cookie isolation is not authenticated professional collaboration.

Source-backed details: final [completion report](research-final/research-completion-report.md), [44-row requirement register](research-final/pending-research-register.csv) and [151-row source register](research-final/verified-source-and-access-register.csv).

## Research status is not product readiness

| Dimension | Current evidence boundary |
|---|---|
| Desk research | 44 original requirements reconciled: 2 resolved, 32 partial, 6 externally blocked, 4 deferred. These labels describe research questions only |
| Data acquisition | No authorized pilot property, survey/DTM, real design/BOQ, site-reviewed ordinances, utility confirmations or calibration actuals supplied |
| Software implementation | Commit-pinned static evidence for existing capabilities/gaps; no product changes or product runtime tests in this integration |
| Professional/legal validation | No release acceptance gate, engineering design, permit, legal compliance or investment suitability approved |

All **RE-01–RE-38**, **X-01–X-06** and **AC-01–AC-15** retain their original meanings. Source IDs distinguish 69 external records (`S01–S69`), 17 prior research records (`A00–A16`) and 65 product/repository records (`P01–P65`). A source being listed or publicly accessible does not grant commercial analysis, retention, redistribution, derivative or AI rights. Verification grades and dates remain as supplied; this integration does not re-certify external pages or their permissions.

Remaining external dependencies include owner authorization/use, legal boundaries, verified survey coordinates/vertical datum, local zoning and classifications, hazards/design rainfall/ground investigation, service/ROW evidence, architect concepts, reviewed quantities/rates, customer observation and independent calibration. See [NEXT-ACTIONS](research-final/NEXT-ACTIONS.md) for blocked versus implementation-ready work and responsible roles.

## Product stages and immediate P0 objective

- **Stage 1 / P0–P1 — interactive property builder:** first one defensible supervised comparison, then supported professional inputs, private workflows and functional planning.
- **Stage 2 / P2 — interconnected development simulation:** observed/calibrated road, drainage, water, wastewater, power and phasing interactions.
- **Stage 3 / P3 — comprehensive simulation:** validated coupled/agent systems and measured scale, not a mandated game engine or appearance.

**P0:** one authorized real parcel, legal/title evidence, surveyed terrain and verified coordinates, reviewed constraints, two comparable architectural concepts, survey-based earthworks, reviewed quantities/costs, transparent sensitivity and reproducible results. Compare which concept to advance for professional review. Unknown hard constraints produce **hold**, not “feasible.” Do not replace missing site evidence with hypothetical houses, municipal statistics, coarse DSM or synthetic property inputs.

Preserve the existing stack. GIS and explicit engineering/financial calculations come before unnecessary AI or paid APIs. No new database, simulation engine or architectural replacement is mandated by this research.

## Recommended reading order

1. Final [index and evidence boundaries](research-final/README.md).
2. Final [completion report](research-final/research-completion-report.md).
3. [Requirement register](research-final/pending-research-register.csv), alongside the [source register](research-final/verified-source-and-access-register.csv).
4. [Licensing/regulation](research-final/licensing-and-regulatory-findings.md), [engineering/analytics methods](research-final/engineering-and-analytics-methods.md) and [unsent acquisition/validation requests](research-final/acquisition-and-validation-requests.md).
5. [Original acceptance criteria](archive/research-alignment/10-validation-and-acceptance-criteria.md), [continuation handoff](research-final/NEXT-ACTIONS.md) and [integration corrections/validation](research-final/INTEGRATION-NOTES.md).
6. Historical alignment/context only when tracing an earlier claim, scope decision or evidence origin.

## Access and contribution boundary

The [research repository](https://github.com/Axon-Enjin/atlan-estate-research) and product repository currently require authorized access. Reading the research files does not require initializing the product submodule. To inspect the pinned product with appropriate permission:

```sh
git submodule update --init atlan
```

Do not use `--remote` to silently move the verified baseline. Record any future baseline change and review its relevant differences before updating findings. Keep credentials, private property documents, restricted source datasets and copied product source out of research commits. Acquisition requests are drafts; no agency/person is contacted or subscription purchased by publishing this package.

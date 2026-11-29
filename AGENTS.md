# Atlan Estate research handoff

## Start here

Read [INDEX.md](INDEX.md), followed by [research-final/README.md](research-final/README.md). Treat the six final research deliverables and continuation handoff as the primary working context. Read the archive only when a specific source, acceptance criterion, blocker, original workflow or historical decision is needed. Do not repeat the original repository-wide audit by default.

## Authority and scope

- The latest user-confirmed real estate direction governs product scope. Earlier infrastructure, industrial traffic-first and franchise research is historical context, not a requirement for the current product.
- `atlan/` is the separate private product submodule. Executable source code determines implementation status; documentation and proposed research architecture do not establish implemented capabilities. The verified baseline is `1878f70b55f12a0503f679d4e4895b32e278abb4`. Inspect the actual revision before making a code claim and flag differences from this baseline.
- Preserve Next.js, React, TypeScript, PostgreSQL, Cesium, MapLibre and SVG unless a justified, approved change is required. This repository is for research and handoff, not production implementation. Do not modify the product or advance its submodule pointer unless explicitly requested.
- The initial objective is one authorized property comparison with two comparable designs, verified survey/coordinate systems, reviewed constraints, earthworks, quantities, costs, sensitivity and reproducible results. The longer-term stages are an interactive builder, interconnected development simulation, and comprehensive city simulation. Game analogies describe capability, not a required engine or appearance.

## Research and evidence rules

- Distinguish desk research, actual data acquisition, software implementation and professional validation. A source listing, a mapped feature, a passing numerical fixture or an illustrative POC does not prove engineering accuracy, legal compliance, a commercial data grant or a completed customer interview.
- Preserve the original 44 RE-/X- identifiers, 151 source records, 15 AC identifiers, B/O definitions, legacy task crosswalks and cited versions unless a documented correction is necessary. Consult the [original acceptance catalogue](archive/research-alignment/10-validation-and-acceptance-criteria.md) and [blocker register](archive/research-alignment/09-blockers-and-open-decisions.md) when interpreting their IDs.
- Cite the precise file, symbol, line range, source ID and commit/release when possible. Record assumptions, missing evidence, source age, coverage, access and validation limits. Never silently promote an unverified claim or relabel incompatible coordinates or datums.
- Use GIS and deterministic calculations for explainable geometry, reviewed rules, earthworks and cost. Physics-based and statistical/ML models need appropriate observations and validation; optional LLM assistance retrieves and explains verified results without inventing measurements or approving designs. Unknown hard constraints require a hold, not a favorable score.
- Respect data rights independently for access, commercial use, retention, redistribution, derivative use and AI use. Public access is not a license. No restricted property records, credentials, private product source copies, unsupported regulatory claims or fabricated pilot property evidence in research commits. Obtain explicit approval before contacts, subscriptions, private-data intake or other external actions.

## Continuing the work

Start from [NEXT-ACTIONS.md](research-final/NEXT-ACTIONS.md) to select the narrowest dependency-ready task. Use the [requirement register](research-final/pending-research-register.csv) and [source register](research-final/verified-source-and-access-register.csv) for traceability, and the [methods](research-final/engineering-and-analytics-methods.md) for applicable calculation and validation boundaries. For new research, record the evidence and its limits in the final package; preserve original archived artifacts and document material corrections in the [integration notes](research-final/INTEGRATION-NOTES.md).

Before publishing research changes, check affected local references, CSV schemas and ID mappings, historical blob identity and submodule pin. Keep changes limited to the requested task. Use the research branch unless instructed otherwise; do not merge, force-push, or publish private/restricted evidence. The current repository is [Axon-Enjin/atlan-estate-research](https://github.com/Axon-Enjin/atlan-estate-research), separate from the product repository. Do not publish changes to the product as part of a research update.
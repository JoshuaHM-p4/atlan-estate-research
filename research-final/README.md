# Final Atlan Estate research package

**Current research handoff.** The six supplied final deliverables below supersede earlier provisional/reconciled packages. Historical [`research_context/`](../archive/research_context/) and [`research-alignment/`](../archive/research-alignment/) are preserved under the archive and supply stable original requirements, blocker definitions and acceptance criteria. Start with the [repository index](../INDEX.md) for the priority order.

**Product evidence baseline:** `1878f70b55f12a0503f679d4e4895b32e278abb4`; local pinned submodule matches. **Historical research baseline cited by the supplied package:** `a9335833906cdbbd4fc628439fe7ac701ab2a2f5`. New integration commits do not retroactively change those source records.

## Six final deliverables

| File | Read for |
|---|---|
| [research-completion-report.md](research-completion-report.md) | Findings, research status, legacy crosswalk, pinned implementation observations and remaining boundaries |
| [pending-research-register.csv](pending-research-register.csv) | Exactly 44 original requirements; independent desk-research and product-static statuses, dependencies/roles, sources, blockers and original AC mappings |
| [verified-source-and-access-register.csv](verified-source-and-access-register.csv) | Exactly 151 unique source records; source versions/access grades, limitations and six separate rights dimensions |
| [licensing-and-regulatory-findings.md](licensing-and-regulatory-findings.md) | Applicable-rule candidates, unresolved rights, privacy and professional/local review requirements |
| [engineering-and-analytics-methods.md](engineering-and-analytics-methods.md) | GIS/engineering/finance/analytics methods, current-code seams, validation fixtures and integration limits |
| [acquisition-and-validation-requests.md](acquisition-and-validation-requests.md) | Unsent role-specific requests and professional/data review gates, not proof documents have been obtained |

Integration additions: [NEXT-ACTIONS.md](NEXT-ACTIONS.md) separates safe software work from external/professional dependencies; [INTEGRATION-NOTES.md](INTEGRATION-NOTES.md) records material corrections, observed validation and unresolved discrepancies. Neither rewrites the preserved earlier research nor implements product recommendations.

## IDs and resolution rules

- Requirements: `RE-01–RE-38` plus `X-01–X-06`; the 31 historical `T01–T31` task labels are crosswalks, not extra requirements.
- Acceptance: `AC-01–AC-15` remain defined by the original [acceptance catalogue](../archive/research-alignment/10-validation-and-acceptance-criteria.md). Mappings are preserved per requirement; no gate is marked passed.
- Blockers/decisions: `B-00–B-14` and `O-01–O-12` refer to the original [alignment register](../archive/research-alignment/09-blockers-and-open-decisions.md), not similarly numbered historical workbook blockers.
- Source register: `S01–S69` external references, `A00–A16` prior research artifacts, `P01–P65` product files/repository metadata. Source-ID line ranges such as `P01:44-58` resolve via that record's exact pinned file URL. `P64/P65` are metadata, not line-addressable product files.
- Historical research references retain their cited commit and original paths at that commit; the current local copies live under [`archive/`](../archive/README.md). Research repository ownership is now `Axon-Enjin`; access and verification dates still describe the original research.
- Methods/requests: named `Mxx` / `Rxx` references resolve to headings in the engineering/methods or request document. Historical combined forms (`RE-01/24/37`, `AC-01/02`) abbreviate IDs within the same prefix, not arithmetic or new IDs.
- `source_ids` identifies cited supporting records; `direct_code_evidence` also includes prior artifact references where explicitly labeled. Not every reference in that field is executable code.

## Evidence boundaries

The final package's research distribution is **2 desk-resolved / 32 partial / 6 external-blocked / 4 deferred**. Resolution of a narrow research question does not mean its dataset is acquired, its method implemented/calibrated, its permissions granted or its property assessment approved.

Code evidence is static at the pinned revision. File/line/blob integrity does not establish runtime behavior, deployed availability, accuracy, security certification or legal/professional compliance. Original source access dates/grades are retained; external legal/provider pages, current licenses and AOI coverage are not freshly re-verified by this integration. Private GitHub links require authorized access.

No actual pilot property, private survey/DTM/design/BOQ, applicable approved local rule set, service confirmation, local calibration corpus, interview outcome or professional sign-off was supplied. Analytic fixtures test numerical/software behavior only; they cannot stand in for real property evidence. Historical corridor figures remain unreproduced prior findings, not parcel risk or validation labels.

P0 remains an authorized property with surveyed geometry, reviewed constraints and two comparable designs, traceable earthworks/cost/sensitivity and a human advance/hold decision. Keep Next.js/React/TypeScript/PostgreSQL/Cesium/MapLibre/SVG; no new AI/provider/database/engine dependency follows merely from this package.

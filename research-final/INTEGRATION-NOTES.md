# Integration notes and material correction record

Integration date: **2026-11-28**. This document separates the supplied final package's historical November 26/27 evidence from the present documentation/traceability integration. No external research was restarted and no product recommendation was implemented.

## Baseline and preserved content

- Inspected research main: `a9335833906cdbbd4fc628439fe7ac701ab2a2f5`; work proceeds on `research/estate-final-alignment`, not main.
- Inspected local product submodule: `1878f70b55f12a0503f679d4e4895b32e278abb4`; tree `8da4e023e9b2a2db8f9b603466c041fc2937b75d`. Exact match to supplied verified baseline; no differential product audit or pointer update needed. Product working tree was clean before integration.
- Original `research_context/` and `research-alignment/` are preserved. The final package remains six substantive deliverables; indexes, this correction record and NEXT-ACTIONS are integration additions.
- All 44 requirement labels/priorities/stages and original per-row AC sets were retained. Source partition: S01–S69 = 69 external; A00–A16 = 17 prior research; P01–P63 = 63 product files; P64/P65 = two repository metadata records; **151 unique records total**.
- Local Git objects resolve all 80 A/P file URLs and their stated blob SHAs. P64 tree/commit and P65 research metadata/matrix blob agree with the local pinned objects. Git identity confirms content/version, not external source validity or runtime behavior.

## Material corrections and justification

| ID | Supplied issue | Correction / justification |
|---|---|---|
| C-01 | Parent allowlist hid the final package and no root/index handoff existed | `.gitignore` now permits root README and `research-final/` while keeping other root paths excluded; credential/cache exclusions remain. Added root/final indexes and dependency-aware NEXT-ACTIONS. This is publication scope, not product work |
| C-02 | Completion report §7 counted only 69 external + 17 research records, omitting P records; “public-source” overstated uniform access | Corrected to 69 external + 17 prior research + 65 product/repository = 151, consistent with the supplied CSV and report §2. Source access grades are not promoted |
| C-03 | 61 source records reported connector-return line counts as though they were Git blob bounds | Source register now states actual Git blob lines and explicitly retains the historical connector count. Exact affected records/counts are listed below; URLs, blob SHAs, access grades, rights axes and check dates are unchanged. A terminal newline does not create another addressable file line |
| C-04 | RE-15 and RE-23 cited `P25:1-8` | Corrected each `direct_code_evidence` reference to `P25:1-7`: pinned `web/src/app/api/map-config/route.ts` has seven lines. No capability interpretation changes |
| C-05 | Unqualified repository-access/no-change statements could make historical research claims look like current integration claims | Completion report now dates the original connector/research-only scope and distinguishes new documentation integration from the unchanged product. No new dataset, runtime or professional validation is implied |
| C-06 | Supplied statement that integrity checks verified a six-file ZIP could be read as a new integration result | Attributed to the supplied historical research, not this integration. No ZIP was created or verified here; actual integration checks have the separately stated scope below |
| C-07 | Licensing text said the actual retained Sentinel inventory was unavailable | Updated to acknowledge the later pinned Sentinel scene/crop/attribution inventory (P13/P14/P22). Intended-use rights clearance remains incomplete; metadata is not a legal grant |
| C-08 | Licensing text said auxiliary inventory/lineage was missing despite the later DSM/NDVI/GHSL inventory | Acknowledged the retained inventory/release/license labels (P35), while retaining incomplete independent lineage/quality/rights review. R10 now requests completion of the existing manifest rather than restoration of an allegedly absent one |
| C-09 | Malformed licensing sentence about a retained raster/runtime consumer | Corrected to state that no runtime analytical consumer was identified. Preserves the retained-versus-active distinction; no runtime execution occurred |
| C-10 | Methods AC-13 summary said “No forecasts from conditional models” | Clarified that uncalibrated outputs remain conditional scenarios, not validated forecasts. This matches original AC-13 and does not prohibit transparent conditional calculations or relax calibration requirements |
| C-11 | Methods numbering jumped from M12 to M16 without explanation | Added preservation note. No M13–M15 sections or operative references were supplied; no methods were invented or identifiers renumbered. M16 remains a valid heading |
| C-12 | R07's unqualified IFC request could silently become a P0 prerequisite | Clarified proposed P0 architect footprint/GFA/levels + reviewed QS schedule versus P1 semantic IFC/AC-12. Supported by original staging/B-07/AC-12; still a recommendation, not an approved product scope decision |
| C-13 | Historical “public/main” description could be mistaken for present visibility | Retained as a dated supplied claim, with current notice: research remote was observed **PRIVATE** via `gh repo view` on integration date. Access to research/product links requires authorization; prior visibility is not retroactively asserted |

No requirement research status, original acceptance criterion, external licensing conclusion, external verification date, underlying source URL or product implementation was silently changed. Independent research/acquisition/implementation/professional status boundaries are retained. C-07/08/12 correct internal contradictions using already supplied evidence; they are not new acquisitions or professional opinions.

### C-03 — Complete line-count correction ledger

The source register preserves both numbers in each affected metadata cell. “Prior” is the historical connector-return count; “Git” is the pinned blob's addressable line count.

| Source | Prior | Git |
|---|---:|---:|
| P01 | 146 | 145 |
| P02 | 244 | 243 |
| P03 | 124 | 123 |
| P04 | 339 | 338 |
| P05 | 175 | 174 |
| P06 | 170 | 169 |
| P07 | 94 | 93 |
| P08 | 194 | 193 |
| P09 | 100 | 99 |
| P10 | 168 | 167 |
| P11 | 48 | 47 |
| P12 | 45 | 44 |
| P14 | 25 | 24 |
| P15 | 168 | 167 |
| P16 | 105 | 104 |
| P17 | 446 | 445 |
| P18 | 1957 | 1956 |
| P19 | 232 | 231 |
| P20 | 578 | 577 |
| P21 | 59 | 58 |
| P22 | 46 | 45 |
| P23 | 16 | 15 |
| P24 | 13 | 12 |
| P25 | 8 | 7 |
| P26 | 10 | 9 |
| P27 | 7 | 6 |
| P28 | 229 | 228 |
| P29 | 214 | 213 |
| P30 | 120 | 119 |
| P31 | 185 | 184 |
| P32 | 64 | 63 |
| P33 | 14 | 13 |
| P34 | 143 | 142 |
| P36 | 427 | 426 |
| P37 | 239 | 238 |
| P38 | 125 | 124 |
| P39 | 161 | 160 |
| P40 | 119 | 118 |
| P41 | 218 | 217 |
| P42 | 23 | 22 |
| P43 | 20 | 19 |
| P44 | 162 | 161 |
| P45 | 107 | 106 |
| P46 | 48 | 47 |
| P47 | 57 | 56 |
| P48 | 12 | 11 |
| P49 | 16 | 15 |
| P50 | 8 | 7 |
| P51 | 12 | 11 |
| P52 | 18 | 17 |
| P53 | 26 | 25 |
| P54 | 14 | 13 |
| P55 | 9 | 8 |
| P56 | 160 | 159 |
| P57 | 57 | 56 |
| P58 | 138 | 137 |
| P59 | 30 | 29 |
| P60 | 18 | 17 |
| P61 | 71 | 70 |
| P62 | 7 | 6 |
| P63 | 36 | 35 |

P13 (56 lines) and P35 (one line) already matched and were not changed. Binary research artifacts are verified as Git objects/hashes, not line-addressable text.

## Validation scope and publication safeguards

The final offline integration check is performed after all edits, and its observed result is reported in delivery. It covers:

- Exact 44 original RE-/X- IDs, unique schemas/rows, original labels/priorities/stages, per-row original AC mapping and complete AC-01–AC-15 coverage; unchanged 2/32/6/4 research status distribution.
- All 151 unique source IDs and reference resolution, 31 legacy T-task crosswalks, audit B/O references, request/method references and explicit preserved method-number gap.
- Pinned A/P file existence, blob identities and code line bounds; unchanged product/research historical baseline metadata. Source-count/line-count corrections do not re-certify connector access history.
- Local Markdown links/anchors and document references, CSV quoting/field consistency, historical-file and submodule-pointer preservation, allowed publication paths, and credential-pattern scan of candidate text.
- Full candidate Git diff review including newly supplied files, not merely tracked-file diff. No original context/alignment, `.gitmodules`, product source, restricted property files or new secret/config files belong to this commit. Source citations and research summaries are not copied product source files.

Private property/engineering documents are absent from the supplied final package; their authorized intake/retention remains an external/security gate. A pattern scan is not a proof against every possible secret or rights issue. No new private title, blueprint, vendor dataset, raw product file, professional approval or third-party publication permission is inferred.

## Remaining limits / substantive matters not “corrected” away

- External S01–S69 evidence grades, challenged/blocked/index-only access and six rights dimensions remain as supplied. No agency/vendor was contacted, subscription purchased, asset sample downloaded or current legal consolidation/AOI permission independently verified.
- Historical original PDF extraction/workbook-parity limitations remain attributed to the supplied research pass. This integration verifies stored document/source identity and traceability, not all earlier connector activity or the original PDF's substantive claims.
- Corridor figures are unreproduced prior municipal findings (B-14), not parcel hazard probabilities, surveyed grades, building truth or demand calibration.
- Historical LOCKED industrial traffic-first direction versus latest Estate direction remains product-governance B-01; documentation does not invent owner approval.
- Real property/use/rights, surveyed controls/DTM, reviewed applicable ordinances/classifications, ground/hazard/storm and utility evidence, authorized concepts/quantities/prices, interviews/actuals and professional review remain open (B-02–B-11/B-13 as applicable). B-12 input/run/versioning is still software work, not closed by this package.
- No product build, runtime/API/provider test, data-calibration exercise, permit, financial recommendation or professional sign-off was performed. All original AC gates remain proposed/unpassed. Next five data-independent software tasks and external/professional dependencies are in [NEXT-ACTIONS](NEXT-ACTIONS.md).

## Observed offline integration result

The offline final research integration integrity check passed on the integration date:

| Check | Observed result |
|---|---|
| Requirement IDs / schema / original mappings | 44 unique; all original labels, priorities, stages and per-row AC sets retained |
| Source IDs / schema / rights fields | 151 unique; 61 documented line-count metadata cells changed, no other source cells changed |
| Acceptance and historical tasks | All 15 original ACs traceable; all 31 legacy task crosswalks agree |
| Pinned repository evidence | 80 A/P file paths and blob SHAs resolve; 186 direct evidence line ranges in bounds |
| Local document links | 36 resolve; no broken local Markdown target/anchor found |
| Preservation | All 17 historical context/alignment files and submodule configuration unchanged; product HEAD/gitlink/worktree and research main unchanged |
| Publication scope / credential scan | 11 intended research/documentation files; no selected credential patterns found |

The scan is pattern-based, not a universal secret detector. External HTTP availability/rights, raw dataset quality, product runtime/build/tests and professional release gates were not validated. Final candidate-diff review and branch push are separate publication steps; they do not upgrade these evidence boundaries.

## Archive relocation and ownership update (2026-11-29)

The research repository has transferred to `Axon-Enjin/atlan-estate-research`; the destination repository was verified private and both the historical `main` baseline and research branch were found. The five context artifacts and twelve alignment artifacts have moved to [`archive/`](../archive/README.md) without rewriting their historical contents. Live local links point to their new locations. Pinned research-repository citations retain their original commit, file paths and blob identities; only their GitHub repository owner in the URL has changed. Historical access claims, publisher metadata and verification dates remain as recorded. This relocation changes no research conclusion, ID, access grade, license assessment or product commit.

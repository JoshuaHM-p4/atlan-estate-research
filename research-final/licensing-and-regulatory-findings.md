# Atlan Estate — Licensing and regulatory findings

**Revision:** 2.0 · 2026-11-27. Original 44-row matrix and actual product code verified against product commit `1878f70b55f12a0503f679d4e4895b32e278abb4`; research head `a9335833906cdbbd4fc628439fe7ac701ab2a2f5`. Direct pinned static inspection, not runtime execution. S01–S69 retain their earlier check dates; A00–A16 are research evidence and P01–P65 are direct product/repository evidence. See completion report for limits.

Source references S01–S69, A00–A16 and P01–P65 resolve to exact source/access records. Original RE-/X- IDs are restored in the register; legacy T-labels are retained only for continuity. No actual property or jurisdiction is established. No official requests were made.

## 1. Applicability and acquisition rules

| Topic | Supported finding | Required review / release gate |
|---|---|---|
| Title and survey (S01–02) | LRA title copies and survey records have separate acquisition routes. The title, approved plan, technical description and relocation survey have different evidentiary functions. | Lawyer checks annotations, ownership, encumbrances, authority, title-plan correspondence; geodetic engineer resolves boundary discrepancies. Do not treat tax declaration, web-map polygon or occupancy as ownership. |
| Reference systems (S03–06) | EO 45 adopts PRS92. NAMRIA lists control certifications and geoid models; the reported geoid model performance is not a survey accuracy warranty. | Obtain current standards, control IDs, local projection, reference frame/epoch and vertical benchmark; sign off transformation. Do not label everything WGS84. |
| Zoning (S07–08) | RA 7160 sec. 20 establishes CLUP/zoning framework; PD 1096 provides national building regulation. | Identify LGU, obtain certified ordinance including amendments, signed zoning map and schedule. OBO/architect reviews occupancy, setbacks, FAR definition, coverage, height, road width, parking, fire/accessibility and referral codes. Do not assume numerical limits. |
| Agriculture (S09–11) | DAR AO 01 s.2002 baseline distinguishes post-1988 reclassification from conversion and identifies non-negotiable categories including specified irrigated/irrigable lands. | Obtain DAR tenure and conversion/exemption history, DA land classification and NIA irrigation certifications. Consolidate AO 05 s.2007, AO 01 s.2019 and later issuances, DA AO 18 s.2020 and any successors. No conversion eligibility ruling. |
| Water margins (S12) | PD 1067 art. 51 specifies 3 m urban, 20 m agricultural, 40 m forest public-use easements measured along banks or shores. Articles 50, 53–55 also address drainage and flood-control considerations. | These are statute parameters, not default parcel setbacks. Confirm category, legally recognized margin, other easements and flood-control rules. Survey geometry and counsel review required. |
| Power (S13) | RA 11361 sec. 5 ties corridor clearances to approved electrical requirements; secs. 6 and 14 restrict hazardous activities and require coordination. | Obtain operator-confirmed voltage, corridor width and vertical envelope, ROW document, latest applicable clearances; do not derive legal corridor from OSM or imagery. |
| Hazards (S14–16) | Official screening tools report mapped hazard information. HazardHunter referral for locations near faults is not a legal setback. | Request map sheets, feature data, agency-approved interpretation, coverage and date. Susceptibility categories, scenario inundation and recorded events are different. No safety certification. |
| Water and effluent (S12,22–24) | Water appropriation is governed by PD 1067; RA 9275 regulates discharge. | NWRB/utility service rights and supply allocation; EMB or LLDA if applicable to receiving waters; current DAO 2016-08 and amendments including DAO 2021-19, applicable permits and parameters. No universal effluent threshold. |
| Costs and valuation (S27–30) | Measurement rules and government benchmarks are distinct from project quotes. RA 12001 requires valuation under PVS and establishes SMV-based tax framework. | Confirm effective LGU SMV, transitional BIR schedule and tax basis, appraiser-supported comparables and project-specific quotes. No appraisal or tax advice. |

Also screen project-specific applicability of environmental impact assessment/ECC or CNC, protected areas, ancestral domain, heritage, subdivision/housing approvals, road access, fire safety, accessibility and drainage connection. These are referral topics, not findings that the unidentified project requires a particular approval. Obtain current official rules and the competent professional/agency determination after property identification.

### Rule encoding contract

Each reviewed rule must carry jurisdiction, source document and clause, effective and repeal dates, use/occupancy classification, geometry reference, units, comparator, exception, reviewer and review timestamp. Preserve both source text reference and normalized rule. Atlan may produce `screened conflict`, `no conflict against supplied rule`, `unknown/incomplete`, or `not applicable (reviewed)`; it cannot issue `legally compliant`. For ambiguous overlays or conflicting thresholds, retain both sources and stop the affected decision. No arbitrary nationwide default.

## 2. Rights matrix interpretation

Rights columns in the source CSV distinguish access, commercial analysis, retention, redistribution, derived products and AI use. `Not established` means DENY for production use until cleared, not necessarily prohibited by law. Public viewability and paid access do not imply a permission to build a database or train models. Public laws are reference sources, not a grant to associated official geospatial data. Downloaded files must be linked to their exact release and terms, not just a publisher name.

| Dataset / service | Rights evidence and practical decision |
|---|---|
| Google Open Buildings V3 (S35–37) | Choose one of CC BY 4.0 or ODbL 1.0 and record it at ingest. CC BY permits sharing/adaptation within its grant, including commercial use, with attribution and modification notice. ODbL has database share-alike obligations on public use; produced works are treated differently. Neither grants every third-party or personal-data right. |
| Google Maps / Photorealistic 3D Tiles (S38–39) | API terms permit contracted display subject to attribution and use conditions. Do not store tiles as Atlan data, trace mesh, detect buildings, build terrain, compute quantities or use imagery for model training. Keep own proposals independently sourced and attributed. Exact current service-specific terms, billing region and entitlement must be approved before enabling. |
| Planetary Computer (S42) | STAC catalog and SAS token access do not confer uniform data license. Each collection and asset needs terms. Do not persist signed URLs or tokens in snapshots. |
| Microsoft legacy regional footprints (S44) | ODbL; keep license and attribution. The 17,421,764 Philippine footprints are based on imagery dated 2016–2020, not a current building census. |
| Microsoft global footprints (S45–46) | Current global README declares CDLA Permissive 2.0, requiring license notice on sharing data. Results are distinct from data. Older hosting pages still describe ODbL: pin dated index and obtain confirmation if unclear; do not assign newer terms retroactively to legacy files. Current PH tile extent not verified. |
| Meteomatics (S47–48) | General terms limit access to the agreed purpose, term and geography. Third-party client display, raw data retention after expiry, derived products, redistribution and AI require written contractual decisions. Do not buy on assumption of rights. |
| xMap (S49) | Philippine listings are discovery evidence, not a coverage audit or commercial permission. Require SKU contract and sample; do not borrow terms from xMap Flows, which is a separate product. |
| OSM (S50) | Vector data ODbL; tile usage policy separate. Do not blend into proprietary adapted DB without share-alike assessment. No assertion of legal road access or infrastructure capacity. |
| Sentinel/Earth Search (S40–41; P13/P14/P22) | Confirm exact upstream product/release license and required acknowledgement for retained assets. STAC and hosting are distinct from upstream product rights. The later pinned inventory identifies the retained Sentinel scene/crop and attribution; this does not independently clear all intended uses. |
| Copernicus DEM (S43; P35) | Public GLO-30/GLO-90 vs restricted variants must be distinguished. Exact upstream legal text was not reviewed in full; verify attribution and rights before activating retained DSM. The later auxiliary inventory identifies DSM, same-item NDVI and GHSL releases/license labels, but does not establish complete lineage, quality or permission for every intended use. |
| Agency layers / parcel records / BIM / actuals | Request-use terms and owner authority; no public redistribution, customer cross-use, or AI training unless expressly permitted and lawful. Redact PII and limit access. |

### Conflicts and unresolved evidence

- Microsoft regional/global releases differ in license; legacy hosting descriptions cannot override release-specific evidence without reconciliation.
- NAMRIA PGM2018 published accuracy claim does not establish actual orthometric error at a site; verify using surveyed benchmarks. Regional DSM vertical reference may differ from project datum.
- Historical DAR and DA issuances are not a consolidated statement of current conversion procedure; no current amendment completeness asserted.
- LRA FAQ direct page returned access challenge; agency indexed route is provisional. RICS NRM publisher page returned 403; current edition is a candidate until reviewed by QS. PAGASA request examples are not confirmation of data delivery. Planetary Computer direct SAS documentation rendered a shell, so details remain candidate-level.
- No site-specific ordinance, hazard map sheet, geotechnical report, permit, utility letter, supplier quotation or signed contract was reviewed. No exact project coverage or numerical design limits claimed.

## 3. Privacy, authorization and lifecycle

RA 10173 (S31) requires lawful and proportionate processing. A title can contain personal identifiers, signatures and ownership information; access for due diligence is not consent to republish or train. Use a documented legal basis, notice, purpose, least-privilege access, tenant isolation, encryption, redaction, audit log, data-subject request handling, breach procedure, and retention/deletion policy. DPO/counsel assess controller/processor roles, subcontractors, cross-border transfer and security. No private source bytes included in this package.

For each data asset, record owner, source URL, version/hash, acquisition date, coverage, provenance, expiry, allowed roles/purposes, rights evidence and reviewer. Immutable analysis snapshots should store authorized numeric inputs, version references and results, not prohibited copies or credentials. If deletion/expiry applies, preserve only lawful minimal audit metadata; do not use snapshot immutability to override privacy or license duties. Separate inference/retrieval, embeddings, fine-tuning, training, generated exports and redistribution in the approval workflow. Provider terms and underlying data rights both apply.


## 4. Reconciliation of additional source and applicability gates

| Requirement | Evidence and disposition | Rights decision |
|---|---|---|
| RE-02 | PSA Q3 2026 PSGC (S51) provides official administrative identifiers, not polygons; older COD-AB v03 catalog (S65) has 2018 geometry reviewed in 2024. Resolve differences with NAMRIA/LGU for the actual jurisdiction. | No verified original COD-AB asset license or PSA downstream terms; hold retention/redistribution/AI until reviewed. |
| RE-06 | HydroBASINS/HydroRIVERS regional products (S52/53) explicitly offer commercial use under product agreement; website terms (S66) restrict website material separately. | Obtain and archive full product grant, copyright, attribution, redistribution and derived-use conditions before ingestion. No automatic grant from website visibility. |
| RE-07 | JRC Global Surface Water V1.5 includes data through 2024; V1.4 deprecated (S54). | Publisher states unrestricted use and acknowledgement; archive applicable Copernicus regulation and precise version. Historic observations are not legal margins. |
| RE-13/17/34 | SoilGrids, WorldCover, WorldPop Philippines release (S55/56/58) are documented CC BY 4.0; S36 is the legal code. | Commercial analysis, retention, sharing and adaptation with attribution/changes/license obligations; training/inference pipeline still needs privacy and other rights review. |
| RE-21 | Geofabrik Philippines OSM extracts (S63) are distribution channel, OSM rights remain ODbL (S37/50). | Separate derivative database from produced work; evaluate attribution/share-alike obligations before distribution, not automatic copyleft of every application component. |
| RE-32/34/35 | PSA permit/census tables and DPWH request route (S57/59/60/62). | Public statistics or example request do not establish unrestricted commercial data reuse. DPWH page direct access 503; no authority response verified. |
| X-02/X-06 | Direct code inspection confirms the private intake/security AC-11 gap (P05–P08). Optional LLM is P1; NIST profile candidate guidance S64. | No external processor disclosure, embeddings, fine-tuning or training until owner scope, provider terms, retention and authorization are explicitly approved. |

### Rule registry and conflicts (RE-37; AC-04)

Use `candidate`, `reviewed`, `superseded`, `conflict` evidence states separate from evaluation `pass/fail/unknown/conflict`. Rule cards require source authority, jurisdiction and intended use, effective interval, actual ordinance/map version, measurement basis and geometry, exceptions, units, signed reviewer and evaluator version. Unknown hard constraints block affirmative suitability. Audit B-03, B-08, B-12 and B-13 remain open. No municipality was selected; a random ordinance would not resolve RE-24. A national law is not a complete parcel-specific rulebook. For private files, no public geodata or source repository storage. No statutory accuracy/clearance threshold is inferred from fixtures.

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

## 5. Workbook rule candidates recovered (A16)

RE-25: RA 9700 sec.22 amends RA 6657 sec.65 and expressly excludes irrigated/irrigable land from conversion under that section (S67). Confirm current DAR rules, tenure/award/tenancy and NIA determination before any site conclusion. RE-24/29/37: BP 220 (S68) is conditional on qualifying economic/socialized housing, not every project; obtain current DHSUD standards and applicable changes. RA 9514 (S69) establishes fire safety/inspection framework; verify occupancy and current BFP IRR/requirements with architect/fire specialist. Neither law is executable from rectangle dimensions. Do not use older workbook rule candidate parameters as certified rules.


## 6. Direct product-code implications for licensing and applicable rules

- **P03/P08 (RE-12/24/37):** assumed buffers and valid placement booleans are not law. Road line corridor 3 m, water line corridor 5 m, tree 2 m and barrier 0.5 m are prototype collision assumptions. Polygon water is an intersection check, not a legal margin buffer. Do not convert these values, floors limit or area range to regulatory thresholds. Unmapped valid placements and allowed stationary legacy geometry must never yield affirmative site eligibility. Version reviewed applicable rules separately; pass/fail/unknown/conflict and professional disposition must remain explicit.
- **P13/P14/P16/P22 (RE-18/19/21):** retained imagery is an Earth Search Sentinel crop with Copernicus attribution and exact item, date, hash and native/display CRS. Bounded OSM main API extract is identified as ODbL, with separate source/runtime hashes and attribution; excludes relations/POIs. Keep independently licensed sources and proposal layer separate, review database derivative/share-alike and produced-work implications for actual combined product and exports. A manifest's license label is not a fresh legal opinion or proof of upstream rights. Do not claim provider permission just from the presence of an asset in the repo.
- **P35 (RE-03/17/19):** auxiliary raster metadata identifies Copernicus DEM license/attribution, Sentinel terms for same-item NDVI, and CC BY 4.0 for GHSL R2023A height. No runtime analytical consumer of the retained auxiliary raster was identified; qualify metadata, quality, retention/redistribution and commercial/AI uses against actual upstream releases before activation. GHSL average cell height is not actual observed building height.
- **P17/P19/P21/P43 (RE-23):** Google Photorealistic 3D Tiles is optional visualization, conditioned on key/nonlocal mode; fallback implemented; WGS84 ellipsoid picking does not sample the licensed mesh. Do not extract/trade/retain mesh, terrain or inferred structures, or train from Tiles. Browser key configuration is not evidence of live coverage/contract/billing, and no credentials were accessed. Free map is separate OpenFreeMap cartography; if a later analytical service is proposed, review its specific terms. Preserve independent sources and required attribution.
- **P05–P08 (X-02/X-06):** anonymous cookie isolation and workspace checks are not authenticated project membership or rights-scoped file authorization. `Run` pins selected hashes; currently not a full asset-rights ledger; latest 30 display does not set retention, project deletion cascades. Store only authorized inputs/versions in new run dossiers; if retention restrictions/deletion require unavailable replay, disclose missing asset and do not substitute. No shared private intake until AC-11; no external LLM disclosure/training permission inferred. Private product repository itself is read-authorized for this task only; no general reuse, code redistribution or training grant established. Only summaries/path metadata retained in this package.

Prior external source dates and verification grades are unchanged: this code-verification pass did not newly obtain agency documents, licenses, samples, field measurements or approvals. Code evidence supports scope/compatibility only. Actual legal applicability is still B-02/03/06/08; do not close it on the strength of source inspection.

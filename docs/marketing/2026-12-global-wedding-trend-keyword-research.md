# Global wedding trends → keyword gaps, December 2026

**Started:** Sunday 6 Dec 2026, 11:00 WITA (one-hour `/loop` run; each tick appends below).
**Question:** what are the large international wedding sites publishing for 2027, and which of those topics have
search demand in 7Magic's markets (Indonesia, Bali-Australia, Singapore) that the site does not cover yet?
**Status:** research only. No article written, nothing imported.

## Method and limits (same as `2026-11-seo-keyword-research.md`)

- **No search volume.** Ahrefs is installed in Claude Code but not signed in; no Keyword Planner or Search
  Console. "Traffic" below is a **relative demand label from Google Autocomplete**, not a number:
  - **High:** seed returns 8–10 suggestions *and* appears under a broader seed.
  - **Medium:** seed returns 5–10 suggestions.
  - **Low:** 0–3 suggestions.
- Autocomplete: `suggestqueries.google.com`, `client=firefox`; `hl=id&gl=id` (Indonesia), `hl=en&gl=au`
  (Bali-Australia), `hl=en&gl=sg` (Singapore). Fetched 6 Dec 2026. Order is not volume order.
- Coverage checked against the live `sitemap.xml` (235 `/artikel/` URLs) and `apps/web/content/articles/`.
- Trend claims come from trade forecasts (The Knot, Easy Weddings, Bridebook, vendors). The Knot's figures are
  US search/save data from its own platform; treat them as direction, not as Indonesian demand.

---

## Tick 1 (11:00): what the global sites say, and where Indonesia searches too

### What the sources forecast for 2027

| Theme | Who says it | Source |
|---|---|---|
| Multi-day "wedding weekends", destination retreats in one resort or region | The Knot (Sep 2026 report), Axios, Easy Weddings | [The Knot press release](https://secure.businesswire.com/news/home/20260928121826/en/The-Knot-2027-Wedding-Trends-Report-Couples-Embrace-Italian-Beach-Clubs-The-Silver-Age-and-Maximizing-Every-Moment) · [Axios, 18 Oct 2026](https://www.axios.com/2026/10/18/wedding-trends-2027) · [Easy Weddings](https://www.easyweddings.com.au/articles/wedding-trends-to-watch-for-2027/) |
| Silver over gold ("The Silver Age"); merlot, plum, powder blue, moss green palettes | The Knot | [The Knot trends](https://www.theknot.com/content/new-wedding-trends) |
| Monofloral installations, simpler florals | The Knot, Bridebook | [Bridebook](https://bridebook.com/uk/article/wedding-trends) |
| Privacy: phone-free ceremonies, content embargoes, smaller guest lists | thewed, Queensmith | [thewed](https://thewed.com/magazine/major-wedding-trends-for-2027) · [Queensmith](https://www.queensmith.co.uk/journal/2027-wedding-trends-forecast) |
| Smaller weddings in Singapore (planners: big-wedding demand down ~30% in 3 years), overseas packages | The Star / ST, The Independent SG | [The Star, 13 Sep 2026](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/09/13/fewer-marriages-fussier-couples-the-wedding-business-in-singapore-is-getting-tougher) · [The Independent SG](https://theindependent.sg/grand-weddings-no-longer-a-priority-for-many-singapore-couples-as-demand-falls-30-planners-say/) |
| Dessert towers instead of tiered cakes; audio guestbooks; photobooths | Bridestory Market 2026, via Popbela | [Popbela](https://www.popbela.com/relationship/married/tren-pernikahan-di-bridestory-market-2026-00-jclkf-3hy80q) |

### Keyword candidates (gaps only)

| Keyword cluster | Market | Demand | Related suggestions seen | On the site? | Note |
|---|---|---|---|---|---|
| `tren warna pernikahan 2027`, `tema warna pernikahan 2027` | ID | **High** (the base seed `tren warna pernikahan` returns 10, with 2027 second) | `tren warna dekorasi pernikahan`, `tren warna seragam pernikahan`, `tren warna baju pernikahan` | Only `palet-warna-pernikahan-2026` | **Strongest gap.** A 2027 sequel, built from the Knot palette plus Indonesian uses (seragam keluarga, dekorasi). Publish before January planning. |
| `intimate wedding berapa orang` (+ `maksimal`, `minimal`, `semi intimate`) | ID | **High** (`intimate wedding` returns 10, and the question appears under it) | `intimate wedding itu apa`, `artinya`, `berapa jam`, `di rumah` | Partly: `intimate-wedding-100-tamu-jakarta-rincian-biaya`, `micro-wedding-konsep-nikah-super-intimate…` | An explainer answering "how many guests / how long / intimate vs micro vs semi-intimate", linking to the cost article. Check the micro-wedding article first to avoid cannibalising it. |
| `intimate wedding di rumah` (`dekorasi`, `konsep`, `paket`) | ID | Medium (5) | | No | Fits the "smaller weddings" theme; practical piece. |
| `unplugged wedding` (`sign`, `wording on invitation`, `announcement`, `ceremony script`, `phone pouch`) | ID, AU | **High** (10 in ID, 8 in AU) | | No | Indonesians search the English term. Timely hook: Ha Jung Woo's invitation reportedly asks guests not to post (not printed until confirmed). Give Indonesian wording templates for the invitation and MC announcement. |
| `audio guestbook` (`wedding`, `phone`, `adalah`) | ID | **High** (10; `audio guestbook adalah` shows Indonesian intent) | `audio guestbook phone booth`, `with video` | No | Short "apa itu + biaya sewa" piece. **Prices are business data: only from vendors' published price lists.** |
| `souvenir pernikahan yang sedang tren`, `unik dan bermanfaat`, `murah tapi mewah` | ID | **High** (10) | `souvenir pernikahan 2027 terbaru` | No dedicated piece found in sitemap | Evergreen, high intent; also good for Bali (`souvenir pernikahan bali`). |
| `dessert tower wedding` | ID | Medium (appears under `dessert tower`) | `dessert tower cake`, `ideas` | No | Small piece, or a section inside a catering/cake article. |
| `wedding weekend itinerary`, `itinerary template` | AU | Medium | | Partly: Bali "after the wedding" series | Could be a Bali 3-day itinerary for guests, linking the five after-wedding articles. |
| `small wedding singapore`, `intimate wedding venues singapore halal` | SG | **High** (10) | `intimate wedding package singapore`, `restaurant`, `hotel` | Partly: SG micro-wedding venue article, halal venues article | Refresh rather than new. |
| `is it cheaper to get married abroad`, `overseas wedding packages` | SG | Medium (9) | | Partly: `menikah-di-bali-warga-singapura`; Batam vs Singapore research in `docs/marketing/` | Feeds the Batam/Bali vs Singapore piece already being researched. |

**Low / skip:** `wedding 3 hari`, `pernikahan tanpa hp`, `wedding weekend bali`, `kebaya akad 2027` (0 suggestions
in ID). `wedding silver` is jewellery/anniversary intent, not décor.

---

## Tick 2 (11:18): competitors on the tick-1 gaps, and the planning-tool cluster

### Who covers the tick-1 gaps

- **`tren warna pernikahan 2027`:** Indonesian results are all 2026 pieces (Popbela, Popmama, IDN Times); nobody has
  a 2027 article yet. The only 2027 source in the results is thewed.com ("violet replaces sage, marigold replaces
  butter yellow, berry red replaces burgundy": [thewed](https://thewed.com/magazine/2027-wedding-color-trends)),
  plus The Knot (merlot, plum, powder blue, moss green). **Two forecasters disagree on details;** the article should
  cite both and let Indonesian uses (seragam, dekorasi) lead. First-mover window: now to January.
- **`unplugged wedding`:** no Indonesian-language page in the results; all Western (The Knot, Zola, Easy Weddings,
  Rock My Wedding, WedMeGood). **Open field in Indonesian.** Angle: the three levels (ceremony only / no posting /
  no devices), wording for the invitation and for the MC in Indonesian, and how it sits with the Indonesian habit of
  family documentation (keluarga besar, live streaming for relatives who can't attend).

### New candidates this tick

| Keyword cluster | Market | Demand | Related suggestions | On the site? | Note |
|---|---|---|---|---|---|
| `template wedding planner excel gratis`, `template wedding planner indonesia`, `… gratis google sheet` | ID | **High** (10) | `wedding planner spreadsheet template free indonesia`, `wedding planner pdf gratis` | **No.** `/wedding-tools` has six tools, none of them a planner or checklist download | **Biggest find of the run.** Download intent, recurring, not seasonal. A free Google Sheet / Excel (budget, guest list, vendor tracker, timeline) as a new tool page, plus an article. Lead-capture opportunity. |
| `checklist persiapan pernikahan excel / pdf / spreadsheet / lengkap` | ID | **High** (10, nearly all download intent) | `download checklist persiapan pernikahan excel` | Partly: an old listicle `checklist-pernikahan-anti-ribet…` (text only, no download) | Same asset as the row above; refresh the old article to link to the download. |
| `seragam keluarga pernikahan` (`warna mahogany`, `maroon`, `batik`, `modern`, `terbaru`) | ID | **High** (10) | | No | Pairs with the 2027 colour piece: colour → family uniform. Possibly one article, or two linked ones. |
| `budget nikah` (`30 juta`, `50 juta`, `di KUA`, `sederhana`, `intimate`, `di gedung`) | ID | **High** (10) | `rincian nikah budget 30 juta` | Partly: `biaya-nikah-di-jakarta`, Bali budget pieces | A "budget nikah 30 / 50 / 100 juta" breakdown. **Prices are business data: only from 7Magic's own packages or vendors' published lists.** |
| `nikah massal 2027 jakarta`, `nikah massal gratis 2027` | ID | Medium (4) | `info nikah massal 2027` | No | Only if the Pemprov DKI / Kemenag schedule is published; otherwise skip. Not a 7Magic customer, but brand reach. |
| `syarat nikah kua 2027` | ID | Low (2) | | `syarat-dokumen-nikah-2026-kua-catatan-sipil` exists | Retitle/refresh the 2026 article in January rather than a new one. |
| `wedding 2027 colors / dates / dress` | ID (English) | **High** (10) | | | Indonesians search English for this too; the colour piece's EN version can target `wedding 2027 colors`. |

**Low / skip:** `persiapan nikah 2027`, `welcome dinner pernikahan` (0), `after party pernikahan` (1), `sewa audio
guestbook` (2: so audio guestbook demand is "what is it", not rental yet; keep it a short explainer).
Hitched UK and Vogue's most-read lists could not be found by search; guest-etiquette content from Zola / Real
Weddings AU is generic and the site already has guest-list pieces.

---

## Tick 3 (11:20): Bali for Australians, Singapore

| Keyword cluster | Market | Demand | Related suggestions | On the site? | Note |
|---|---|---|---|---|---|
| `bali wedding guest dress` (`female`, `male`, `outfit men`, `summer`), `what to wear to a bali wedding` | AU, SG | **High** (10 in AU; also under the broad `bali wedding` seed in both markets) | | **ID only:** `baju-kondangan-ke-bali-musim-hujan` has no English version | **Cheapest win of the run:** translate and adapt the existing article for AU/SG guests (men's outfit, temple dress code, rain). |
| `bali elopement` (`packages all inclusive`, `for two`, `cost`, `waterfall`, `photographer`) | AU | **High** (10) | `bali elopement reddit` | ID article `apa-itu-elopement-menikah-berdua-di-bali` exists **and its EN file exists**; check the EN page targets `bali elopement packages` / `cost` | Likely an on-page refresh (title, cost section from 7Magic's own packages), not a new piece. |
| `are bali weddings legal in australia`, `is a bali wedding legal in uk`, `getting married in bali legal requirements` | AU | **High** (8) | | Yes: `/legally-married-in-bali` landing page + four legal articles (Nov) | Covered. Check the landing page answers the exact "legal in Australia / UK" phrasing in a heading. |
| `bali wedding traditions` (`teeth`, `filling teeth`, `knife`) | AU | Medium (appears under `bali wedding etiquette`) | | Partly: Balinese stages/traditions articles (ID + EN, Nov) | Tooth filing (mepandes/metatah) as its own explainer, linked from the traditions article. |
| `batam wedding package` (`cost`, `venue`, `planner`, `photoshoot`, `montigo batam wedding`) | SG | **High** (10) | | Only a haze/prewedding piece; Batam vs Singapore cost research sits in `docs/marketing/` | Turn the existing research into the article; this is its demand evidence. Prices from vendors' published packages only. |
| `rom ceremony singapore` (`meaning`, `in chinese`, `rom or tea ceremony first`, `rom and ceremony separate`) | SG | **High** (10) | `solemnisation vs rom`, `solemnisation outfit` | No | Singapore explainer: ROM vs solemnisation vs tea ceremony, order of events. Needs the ROM's current rules (official site) before writing. |
| `wedding banquet price list 2027 singapore` | SG | **High** (10, 2027 already suggested) | | No | **Don't compete:** SingaporeBrides owns this with a venue-by-venue list. At most, link to it from a Batam/Bali comparison. |
| `wedding checklist singapore excel / template` | SG | Medium–High (9) | `wedding timeline singapore`, `malay wedding checklist singapore` | No | **Confirms tick 2:** one planner template, with ID and SG/EN versions, serves both markets. |
| `wedding angbao rates 2027` | SG | Low (2) | | No | Skip for now; `blissfulbrides`, `moneysmart`, `seedly` already rank. Revisit in January. |

**Low:** `bali wedding packing list` (0).

---

## Tick 4 (11:24): Indonesian planning staples

| Keyword cluster | Market | Demand | On the site? | Note |
|---|---|---|---|---|
| `rundown acara pernikahan` (`pdf`, `word`, `excel`, `sederhana`, `di gedung`, `adat jawa`, `kristen`) | ID | **High** (10, download intent) | Only lamaran and Buddhist rundowns | Third download cluster: belongs in the planner template (a rundown tab) plus a resepsi rundown article. |
| `mc pernikahan` (`teks`, `bahasa indonesia`, `singkat`, `islami`, `sederhana`, `resepsi`) | ID | **High** (10) | No | MC script templates in Indonesian; the unplugged-wedding announcement wording can live here too. |
| `kebaya akad nikah` (`simple elegan`, `modern`, `putih`, `hijab`, `kutu baru`) | ID | **High** (10) | No | Fashion/inspiration; needs licensed images. Lower priority for a venue/organiser site. |
| `honeymoon murah` (`di indonesia`, `luar negeri`, `paket`) | ID | **High** (10) | Partly: `bulan-madu-setelah-menikah-panduan-anggaran` | Refresh the existing piece; no new article. |
| `undangan digital pernikahan` (`gratis`, `bali`, `website`) | ID | **High** (10) | Old listicle exists | Competitive (invitation-app vendors rank); skip. |
| `prewedding 2027` | ID | Low (0) | | Skip. |

The EN elopement page is titled "What Is an Elopement? … Making It Legal in Bali": it does **not** target
`bali elopement packages` / `cost`, the AU suggestions. A cost/packages section would fit it.

---

## Final ranking (end of run, 6 Dec 2026, 11:25 WITA)

Ranked by demand × gap × fit with what 7Magic sells. "Demand" is the Autocomplete label, not a volume.

| # | Piece | Type | Market | Demand | Why now |
|---|---|---|---|---|---|
| 1 | **Free wedding planner template** (Google Sheet / Excel: budget, guest list, vendors, checklist, rundown) + article `template wedding planner excel gratis` | New tool + article | ID, SG | High × 3 clusters (`template wedding planner`, `checklist persiapan pernikahan excel`, `rundown acara pernikahan pdf/excel`) + SG `wedding checklist singapore excel` | Download intent, evergreen, no tool on the site, lead capture. Biggest find. |
| 2 | **Tren warna pernikahan 2027** (+ section on seragam keluarga) | Article ID + EN (`wedding 2027 colors`) | ID | High | No Indonesian 2027 piece yet; couples plan 2027 colours in Dec–Jan. Sequel to the 2026 palette article. |
| 3 | **Bali wedding guest dress** (EN version of `baju-kondangan-ke-bali-musim-hujan`) | Translation + adaptation | AU, SG | High | Cheapest win: the ID article already exists. |
| 4 | **Unplugged wedding** in Indonesian (levels, invitation and MC wording) | Article ID | ID, AU | High | No Indonesian page ranks; tie-in with the December celebrity weddings. |
| 5 | **Intimate wedding berapa orang** (vs micro vs semi-intimate, how long, at home) | Article ID | ID | High | Question-led; links to the existing 100-guest cost piece. Check against the micro-wedding article first. |
| 6 | **Batam wedding package vs Singapore** | Article EN (+ ID) | SG | High | Research already sits in `docs/marketing/`; this is the demand evidence. Vendor-published prices only. |
| 7 | **MC pernikahan: contoh teks** | Article ID | ID | High | Templates people copy; pairs with #1 and #4. |
| 8 | **ROM vs solemnisation vs tea ceremony (Singapore)** | Article EN | SG | High | Needs current official ROM rules first. |
| 9 | **Seragam keluarga pernikahan** | Article ID, or a section of #2 | ID | High | Decide with #2. |
| 10 | **Souvenir pernikahan yang sedang tren** | Article ID | ID | High | Evergreen. |

**Refreshes instead of new pages:** EN elopement (add packages/cost from 7Magic's own prices), `checklist-pernikahan-anti-ribet…`
(link to #1), `bulan-madu…` (`honeymoon murah`), `syarat-dokumen-nikah-2026…` (retitle 2027 in January),
`/legally-married-in-bali` (answer "legal in Australia / UK" in a heading).

**Skip:** wedding banquet price list 2027 SG (SingaporeBrides owns it), angbao rates 2027 (low, crowded),
undangan digital (vendor-dominated), nikah massal 2027 (no schedule published yet).

**Before any of this goes into the editorial calendar:** sign in to Ahrefs or pull Search Console to put real
volumes on #1–#10. The ranking above is relative, and the order of #5–#10 in particular could change.

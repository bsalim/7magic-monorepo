# Wedding Planner Template Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A gated, free `.xlsx` wedding planner (ID + EN) on a new tool page, emailed to the couple, plus an ID article and its EN translation.

**Architecture:** A script builds both workbooks with openpyxl and uploads them to R2 under `downloads/`. The page reuses `LeadGate` (gaining an optional pre-ticked quote box) and posts through the existing `/api/tool-lead` proxy to a new `/planner/leads` endpoint that stores the lead via `lead_service.create_tool_lead` and emails the download link, mirroring Ba Zi's `_send_copy`.

**Tech Stack:** FastAPI, Pydantic, openpyxl, boto3 (R2), SvelteKit + Svelte 5, Paraglide, vitest, pytest.

**Spec:** `docs/superpowers/specs/2026-12-07-wedding-planner-template-design.md`

## Global Constraints

- Indonesian copy is the source; English is a translation.
- No 7Magic prices in the file or articles. Budget amounts blank.
- Suggested % column only with a citable published source named on the sheet; otherwise the column is omitted.
- Quote box ticked by default; consent box stays separate and unticked.
- WhatsApp required only when the quote box is ticked.
- A failing email never fails the request; the download is revealed on 201.
- Wire format snake_case (`wants_quote`, `source_path`).
- Before editing any existing symbol, run GitNexus `impact` upstream on it (CLAUDE.md); report HIGH/CRITICAL before proceeding.
- File names: `template-wedding-planner-7magic.xlsx` (id), `wedding-planner-template-7magic.xlsx` (en); R2 keys `downloads/<name>`.
- Route: `/wedding-tools/template-wedding-planner`.

## Review Focus

1. Untick quote box, leave WhatsApp blank → submit succeeds; tick it with blank WhatsApp → field error, no request. (Task 3 test)
2. Email provider throws → endpoint still 201, lead stored. (Task 2 test)
3. Honeypot filled → 201, nothing stored, no email sent. (Task 2 test)
4. EN edition of the page → downloads the EN file and the email is in English. (Task 2 + Task 4 tests)
5. Workbook formulas: totals and RSVP counts refer to the right ranges when rows are blank (Task 1 test opens the file and checks the formula strings).

---

### Task 1: Workbook builder + R2 upload script

**Files:**
- Create: `apps/api/scripts/build_wedding_planner.py`
- Create: `apps/api/app/services/planner_workbook.py` (pure builder, no I/O, so it is testable)
- Test: `apps/api/tests/test_planner_workbook.py`
- Modify: `apps/api/pyproject.toml` (add `openpyxl`; `uv add openpyxl`)

**Interfaces:**
- Produces: `build_workbook(locale: Literal["id", "en"]) -> bytes`; `PLANNER_FILES: dict[str, str] = {"id": "template-wedding-planner-7magic.xlsx", "en": "wedding-planner-template-7magic.xlsx"}`; `planner_url(locale: str) -> str | None` (R2 public base + `downloads/` + name; `None` when `r2_public_base_url` unset).

- [ ] **Step 1: Failing tests**

```python
def test_id_workbook_has_the_six_tabs_in_order():
    wb = load_workbook(BytesIO(build_workbook("id")))
    assert wb.sheetnames == ["Mulai di sini", "Budget", "Daftar Tamu", "Vendor", "Checklist", "Rundown"]

def test_en_workbook_has_english_tab_names():
    wb = load_workbook(BytesIO(build_workbook("en")))
    assert wb.sheetnames == ["Start here", "Budget", "Guest list", "Vendors", "Checklist", "Rundown"]

def test_budget_amounts_are_blank_and_totals_are_formulas():
    ws = load_workbook(BytesIO(build_workbook("id")))["Budget"]
    # every Estimasi cell in the category rows is empty; the total row is a SUM
    assert all(ws.cell(r, 2).value is None for r in category_rows(ws))
    assert str(total_cell(ws).value).startswith("=SUM(")

def test_guest_counts_are_countif_formulas():
    ws = load_workbook(BytesIO(build_workbook("id")))["Daftar Tamu"]
    assert any(str(c.value).startswith("=COUNTIF(") for row in ws.iter_rows(max_row=5) for c in row)

def test_quote_row_links_to_7magic_whatsapp():
    ws = load_workbook(BytesIO(build_workbook("id")))["Budget"]
    assert any(c.hyperlink and "wa.me" in c.hyperlink.target for row in ws.iter_rows() for c in row)
```

`category_rows`/`total_cell` are small helpers in the test module, finding rows by the label in column A.

- [ ] **Step 2: Run** `cd apps/api && uv run pytest tests/test_planner_workbook.py -v` → FAIL (module missing).
- [ ] **Step 3: Implement `planner_workbook.py`.** Tab contents per the spec's table. Copy dicts keyed by locale at the top of the module. The WhatsApp number comes from where the site already keeps it (`rg -n "wa.me" apps/web/src/lib` to find it; mirror the same number as a constant with a comment pointing there). Suggested % column: include only after finding a citable source; put the citation in a note row under the table. If none, omit the column and say so in the commit message.
- [ ] **Step 4: Run tests** → PASS. `uv run ruff check .` → clean.
- [ ] **Step 5: Script** `build_wedding_planner.py` with module docstring (what, when to re-run), `--out DIR` to write files locally and `--upload` to put them at `downloads/<name>` with content type `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`, via `R2VenuePhotoStorage(settings)._upload_bytes`. Run `--out /tmp/...` (scratchpad) and open both files once to eyeball.
- [ ] **Step 6: Commit** `feat(api): wedding planner workbook builder and upload script`.

### Task 2: `planner` tool + `/planner/leads` endpoint

**Files:**
- Modify: `apps/api/app/schemas/content.py:336` (`WeddingTool` += `"planner"`)
- Modify: `apps/api/app/services/leads.py:44` (`TOOL_LABELS["planner"] = "Wedding Planner"`; label `wants_quote` in the readable-inputs map as `"Minta penawaran"`)
- Create: `apps/api/app/api/v1/public/planner.py` (router registered beside `bazi.py`'s, same way)
- Create: `apps/api/app/services/planner_email.py`: `planner_email(locale: str, url: str) -> tuple[str, str, str]` (subject, text, html), rendering only
- Test: `apps/api/tests/test_planner_leads.py`

**Interfaces:**
- Consumes: `planner_url` (Task 1).
- Produces: `POST /api/v1/public/planner/leads`, body = `ToolLeadCreate` fields + `locale: Literal["id","en"]` (`PlannerLeadCreate(ToolLeadCreate)` with `tool: Literal["planner"]`); 201 `{"ok": true, "url": str}`. `PlannerLeadResponse(ToolLeadResponse)` adds `url`.

- [ ] **Step 1: Failing tests** (reuse fixtures from `test_tool_leads.py`: `api`, `recorder`)
  - `test_a_planner_lead_is_stored_as_tool_planner_with_wants_quote` → row `source == "tool_planner"`, `metadata_json["inputs"]["wants_quote"] is True`.
  - `test_the_couple_is_emailed_the_link_in_their_locale` → `send_email` called once, `to == [email]`, EN subject for `locale="en"`, body contains `wedding-planner-template-7magic.xlsx`.
  - `test_the_response_carries_the_download_url`.
  - `test_failing_email_still_answers_201_and_keeps_the_lead`.
  - `test_a_filled_honeypot_stores_and_sends_nothing`.
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement.** Endpoint mirrors `create_bazi_lead` + `_send_copy` (same try/except and logging rule; reply_to = first lead recipient). If `planner_url` is `None`, answer 503 before storing (misconfiguration, not the couple's fault). Email copy: short, ID and EN, the link, a line inviting a WhatsApp reply for a quote.
- [ ] **Step 4: Run** `uv run pytest tests/test_planner_leads.py tests/test_tool_leads.py -v` → PASS.
- [ ] **Step 5: Commit** `feat(api): planner lead endpoint that emails the download link`.

### Task 3: LeadGate quote box

**Files:**
- Modify: `apps/web/src/lib/components/tools/LeadGate.svelte`
- Modify: `apps/web/src/lib/tools/lead.ts:21` (`WeddingTool` += `'planner'`)
- Modify: `apps/web/src/routes/api/tool-lead/+server.ts` (route `tool === 'planner'` to `/api/v1/public/planner/leads`; pass the body through as today)
- Modify: `apps/web/messages/{id,en}.json` (quote label, WhatsApp-needed error)
- Test: `apps/web/src/lib/components/tools/LeadGate.test.ts` (create), `apps/web/src/routes/api/tool-lead/server.test.ts` (extend)

**Interfaces:**
- Produces: LeadGate prop `quoteLabel?: string`. When set: a checkbox, default checked, merged into the posted `inputs` as `wants_quote`; WhatsApp required while checked, optional otherwise (overrides `phoneOptional`). `onUnlocked` receives the parsed response body: signature becomes `onUnlocked: (body?: { url?: string }) => void` (existing callers ignore the arg).

- [ ] **Step 1: Failing tests**
  - quote box renders checked when `quoteLabel` set; absent otherwise.
  - checked + empty WhatsApp → error shown, `fetch` not called.
  - unchecked + empty WhatsApp → `fetch` called, body `inputs.wants_quote === false`.
  - proxy: `tool: 'planner'` → fetch URL ends `/public/planner/leads`.
- [ ] **Step 2: Run** `pnpm --filter @7magic/web test LeadGate server` → FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** tests and `pnpm check` → PASS.
- [ ] **Step 5: Commit** `feat(web): optional pre-ticked quote box on the tool lead gate`.

### Task 4: Tool page + hub card

**Files:**
- Create: `apps/web/src/routes/wedding-tools/template-wedding-planner/+page.svelte`, `content.ts`, `page.test.ts`
- Modify: `apps/web/src/routes/wedding-tools/content.ts` (card, `PLANNER_PATH`), `apps/web/src/lib/seo/static-paths.ts` (add path), `ToolIcon.svelte` (`'planner'` icon, in the set's style)

**Interfaces:**
- Consumes: `LeadGate` with `tool="planner"`, `inline`, `quoteLabel`, `extra={{ locale }}`, `phoneOptional`; `onUnlocked(body)` → `window.location.assign(body.url)` and show a fallback link to `body.url`.

- [ ] **Step 1: Failing tests:** page renders ID heading and the six tabs list; EN edition renders the EN copy; after a mocked successful gate, the fallback link `href` equals the URL from the response; static-paths test includes the route.
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement** in `ToolShell` like the other tools: hero, what's inside (one line per tab), the inline gate, an FAQ (3 items: free? opens in Google Sheets? what happens with my email?), link to the article.
- [ ] **Step 4: Run** `pnpm --filter @7magic/web test` and `pnpm check` → PASS. Open `https://7magic.localhost/wedding-tools/template-wedding-planner` and `/en/...` and submit once against local API with R2 configured; the file downloads.
- [ ] **Step 5: Commit** `feat(web): wedding planner template tool page`.

### Task 5: Articles (ID + EN)

**Files:**
- Create: `apps/web/content/articles/template-wedding-planner-excel-gratis.md`, `apps/web/content/articles/en/template-wedding-planner-excel-gratis.md`
- Create: `apps/web/content/drafts/briefs/template-wedding-planner.md` (keywords from the research doc, outline)

- [ ] **Step 1:** Brief: primary `template wedding planner excel gratis`; secondary `checklist persiapan pernikahan excel`, `rundown acara pernikahan excel`, `budget pernikahan excel`. EN: `free wedding planner template excel`, `wedding checklist excel`.
- [ ] **Step 2:** ID article, front matter as `intimate-wedding-100-tamu-jakarta-rincian-biaya.md` (`status: draft`, `category` from an existing article in `wedding-preparation`). Sections: what's in the template (tab by tab), 12-month checklist summary, rundown akad/resepsi example, how to open it in Google Sheets on a phone, CTA to the tool page. Internal links: guest list, intimate wedding cost, Bali budget. No prices.
- [ ] **Step 3:** EN translation in `en/` with `slug_en: "free-wedding-planner-template-excel"`, `title_en`, `excerpt_en`.
- [ ] **Step 4:** Import locally with the article import script (same command the November batch used; see its `finish_article_*` docstring) and view both URLs.
- [ ] **Step 5: Commit** `content: wedding planner template article, ID and EN`.

### Task 6: Release

- [ ] Run `detect_changes` (GitNexus) on the branch; `uv run pytest`, `pnpm test`, `pnpm check` all green.
- [ ] On prod: run `build_wedding_planner.py --upload`, deploy, import the articles, publish (per the release memory: Claude releases on prod via `ssh jampiserver` + `sudo -n -u 7magic`). Submit one real test lead and delete it from the CMS afterwards.

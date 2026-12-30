# Status log

Newest entry first. Format and rules: [README.md](README.md). The section split is in [workflow.md](workflow.md).

## 2026-12-30 16:59 · cursor · brief 025 · done
- The three audience cards use the new table wording. Commit `b946c98` is on `cursor/office-security-and-profession-screens` and the live site shows it. The explainer MP4 is local only, 1080p, 82 seconds, Hebrew captions burned in, not published.
- Files: apps/web/components/marketing/public-door.tsx, apps/web/app/page.tsx, docs/video/docflow-explainer.mp4, docs/video/captions.ass, docs/video/captions.srt
- Checks: `npx tsc --noEmit -p apps/web` passed; `npm run build -w web` passed; live `/`, `/demo` and `/how-it-works` loaded at 1280px and 375px with no horizontal overflow; ffprobe 1920x1080, 82s
- Questions: none

## 2026-12-30 · claude · brief 025 · opened for Cursor
- Owner approved commit, push and the script. New home page wording (who it is for) and a rewritten video script. Deploy needs the owner's yes.

## 2026-12-30 15:10 · cursor · brief 025 · progress
- Home page uses Claude's wording: new hero paragraph, demo note, page description, and the «למי זה מתאים» cards. Not deployed.
- Files: apps/web/app/page.tsx, apps/web/components/marketing/public-door.tsx
- Checks: `npx tsc --noEmit -p apps/web` passed; `npm run build -w web` passed; screenshots at 1280px and 375px
- Questions: Owner, may I deploy this to Railway? Card gaps are in the brief.

## 2026-12-29 23:05 · cursor · brief 024 · blocked
- Both failing tests were outdated; no product code changed. `test_ai_policy`: the failure was in the AI-on control, because commit d5b40a7 added local reading of a plain Israeli mobile, so that message no longer reaches the model. The test now uses free text that only the model reads, and sends that same text with AI off, so the privacy check is stronger. `test_dental_clinic`: d5b40a7 deliberately added `disability_claim` for law offices (brief 016), so the expected set now includes it.
- Files: apps/api/tests/test_ai_policy.py, apps/api/tests/test_dental_clinic.py
- Checks: `pytest -o addopts=""` 486 passed; `npx tsc --noEmit -p apps/web` passed; `npm run build -w web` passed
- Questions: Owner, may I commit these changes and push `cursor/office-security-and-profession-screens` (4 ahead of origin)? Owner, do you approve `docs/video/script.md` for recording?
- 2026-12-30 14:55: the owner approved the commit, the push, and the script.

## 2026-12-29 · claude · brief 024 · opened for Cursor
- Two tests still fail (test_ai_policy, test_dental_clinic). 024 covers them, commit/push and the video approval. No code changed.

## 2026-12-05 22:30 · claude · next step split · 022 open
- Claude checked the live site on its own: the door, `/api/demo/info` (`{"enabled":true,…,"ttl_hours":24}`), and the privacy page, which says Railway / Virginia, demo banner, no backup. It matches what Cursor reported.
- Next step is a first real law office on two real cases. Cursor: brief 022, a daily backup of the database and the files, plus one real restore with counts, before any real data. Buy nothing, and write any price under Questions. Claude: a pilot kit (first WhatsApp message, what the pilot includes, a checklist before the first real case, what to measure), written as a doc for the owner, not in the repo.
- Files: docs/agents/briefs/022-backup-before-real-data.md
- Checks: WebFetch of docflow.oryosef.dev, /privacy, /api/demo/info.
- Questions: none

## 2026-12-05 22:15 · cursor · live sanity · done
- Walked https://docflow.oryosef.dev: the door, /api/demo/info, the law demo, Uri's disability file, and the upload link. Fixed the English process name, the cover that would not load, the office page title, and the dropzone sentence about arnona. The signing link stays closed until the eight pages are in the file. 54 API tests passed, then 22 more, and tsc passed. Both services were redeployed.
- Files: apps/web/lib/filing.ts, apps/web/lib/hebrew.ts, apps/web/app/layout.tsx, apps/web/components/smart-dropzone.tsx, apps/web/components/document-request.tsx, apps/api/app/catalog/processes.py, apps/api/app/services/seeding.py, apps/api/app/services/default_forms.py, apps/api/app/services/template_factory.py
- Checks: live cabinet shows תביעה לקצבת נכות. Loading the cover returned 200. Creating a signing link on an empty file returned 409. GET /api/demo/info returned enabled.
- Questions: none

## 2026-12-05 21:55 · cursor · railway deploy · done
- https://docflow.oryosef.dev is up. The homepage is the file sheet, /api/demo/info returns enabled, and starting the law demo opens משרד הדגמה. Privacy and terms now say Railway in US East (Virginia), files on the server disk, no backup. The homepage no longer says the files are in the EU.
- Files: apps/api/app/boot.py, Dockerfile, railway.toml, apps/web/app/(legal)/privacy/page.tsx, apps/web/app/(legal)/terms/page.tsx, apps/web/components/marketing/public-door.tsx
- Checks: homepage 200, privacy shows וירג׳יניה, GET /api/demo/info 200, POST /api/demo/start 200. Certificate for docflow.oryosef.dev is valid. Hobby plan is active and a Visa card is on the account.
- Questions: none. The owner can run the disability-claim walkthrough. This deploy was uploaded from the machine; it is not a new GitHub commit.

## 2026-12-05 21:30 · cursor · railway deploy · blocked
- DocFlow is set up beside Berta and Raziel: services docflow-web and docflow-api, public name docflow.oryosef.dev. The upload did not start. Railway answered: Free plan resource provision limit exceeded.
- Files: apps/api/app/boot.py, railway.toml
- Checks: none yet. The site is not live.
- Questions: the owner has to upgrade the Railway plan, and add two DNS records on oryosef.dev (CNAME docflow → cpvf82ev.up.railway.app, TXT _railway-verify.docflow with the token Railway showed). No Cloudflare login on this machine.

## 2026-12-05 20:50 · cursor · presentation check · done
- No open brief. The local homepage shows Uri's file sheet, and the privacy page says this is a presentation demo, not a registered business. The Render site is still the previous version.
- Files: docs/agents/workflow.md
- Checks: looked at http://localhost:3000/ and http://localhost:3000/privacy. No console check beyond the page text.
- Questions: none. Deploy only if the owner wants the public URL updated.

## 2026-12-05 20:15 · cursor · demo legal pages · done
- The owner has no registered business for this presentation. The privacy, terms and accessibility pages no longer show empty company, court or accessibility-coordinator blanks. Each page says it is a demo, not a service, and that real personal data should not be uploaded. The contact is the WhatsApp number already on the site.
- Files: apps/web/app/(legal)/legal-frame.tsx, apps/web/app/(legal)/privacy/page.tsx, apps/web/app/(legal)/terms/page.tsx, apps/web/app/(legal)/accessibility/page.tsx, apps/web/app/(legal)/operator.ts
- Checks: `npx tsc --noEmit -p apps/web` passed.
- Questions: none

## 2026-12-05 19:55 · cursor · legal wording · progress
- Applied the corrections from brief 021. The pages no longer say the link is stored only as a fingerprint, that data is backed up daily, that typed signatures are still in development, or that AI reading is running. They now say the free Render database expires and has no backups, WhatsApp is sent from the office's own phone, chat text would go to the model only if a key is set, and there is no full export button. The draft banner stays.
- Files: apps/web/app/(legal)/privacy/page.tsx, apps/web/app/(legal)/terms/page.tsx, apps/web/app/(legal)/accessibility/page.tsx
- Checks: `npx tsc --noEmit -p apps/web` passed.
- Questions: the owner still has to send the legal name, registration number, postal address, privacy email, accessibility contact, and court city. Resend's region and the live R2 address still need a look in the dashboards. A paid database is required before real client data.

## 2026-12-05 20:05 · claude · brief 021 · done
- Wording check of privacy, terms and accessibility. Four sentences are not true today (the link is stored encrypted for reminders; «יגובה כל יום»; typed signature «בפיתוח»; AI described as running in the terms). Four are missing (the chat also goes to AI when a key is set; WhatsApp; sessionStorage; export). Three need a check outside the code (the Resend region, the R2 endpoint, an accessibility check that was never recorded). Each has a replacement in the brief.
- **Deploy blocker:** the database in render.yaml is `plan: free`. Render keeps no backups of it, and a free database expires after 30 days, then is deleted 14 days later. A paid plan is needed before real client data.
- Note: the local .env has a Gemini key, so real details typed into the chat locally go to Google.
- Files: docs/agents/briefs/021-legal-pages-wording.md. No code was edited.
- Checks: code reads (outreach_service, signing-modal, signer-link-card, chat_collector/ai_policy, render.yaml, auth/security/team services), Render docs on free Postgres.
- Questions: none

## 2026-12-05 19:45 · cursor · legal pages · progress
- Not deployed. The legal pages still show the draft banner. The public name on them is DocFlow. Privacy now says there is no AI key, so documents are not sent to an AI vendor, and it no longer promises deletion after 30 or 14 days. Brief 021 asks Claude to check that wording and not fill the operator blanks.
- Files: apps/web/app/(legal)/privacy/page.tsx, apps/web/app/(legal)/terms/page.tsx, apps/web/app/(legal)/accessibility/page.tsx, apps/web/app/(legal)/operator.ts, apps/web/app/verify/public-brand.tsx, apps/web/components/OfficeTopNav.tsx, docs/agents/briefs/021-legal-pages-wording.md
- Checks: `npx tsc --noEmit -p apps/web` passed.
- Questions: the owner still has to send the legal name, registration number, postal address, privacy email, accessibility contact, and court city.

## 2026-12-05 19:30 · cursor · hebrew chat fallback · done
- When no model is configured, or the model fails, the client chat now answers in Hebrew: what was recorded, the next missing detail, and the errors. An invalid ID still says «מספר הזהות לא תקין. בדקו את 9 הספרות שבתעודת הזהות.»
- Files: apps/api/app/services/chat_collector.py, apps/api/app/services/field_validator.py, apps/api/app/services/chat_stream.py, apps/api/tests/test_chat_collector.py, apps/api/tests/test_chat_stream.py
- Checks: `tests/test_chat_collector.py` and `tests/test_chat_stream.py` passed, 13. The disability statement reply is «רשמתי: שם פרטי, שם משפחה, מספר זהות, טלפון נייד, דוא״ל, מצב משפחתי, מקום מגורים.»
- Questions: none

## 2026-12-05 19:40 · claude · brief 020 follow-up and review of 019 · done
- At the owner's request, a wrong ID now gets a Hebrew answer: «מספר הזהות לא תקין. בדקו את 9 הספרות שבתעודת הזהות.», from `field_validator`. With Gemini the model passes it on. Without it, the line still reaches the client as is. No other test depended on the English text.
- Review of 019 (Cursor): all ten names were replaced, the grammar is right, and the sentence about other professions is gone. Only lawyer-guide.tsx changed. Cursor also checked the page in a browser and the console. One small note: «עכשיו רואים רק את הדרך הזו.» now stands alone after «ורק אז יש חתימה». The word «רק» hinted at the other professions, and without that sentence it points at nothing. The brief allowed deleting it in that case.
- Seen along the way: when no AI key is set, or the model fails, the client's whole reply falls back to English («Recorded…», «What is the…»). `_reply` and `ask` in chat_collector.py are English. Locally a key is set, so the reply is Hebrew. `render.yaml` does not set GEMINI_API_KEY, so check that production has it in the dashboard before the sanity pass.
- Files: apps/api/app/services/field_validator.py, apps/api/tests/test_chat_collector.py
- Checks: tests/test_chat_collector.py with pytest on the real code, Gemini stubbed: 6 passed. The brief 018 message still fills all seven fields.
- Questions: Hebrew fallback text for `_reply` and `ask`, so the client never sees English, even without a model?

## 2026-12-05 19:15 · cursor · brief 019 · done
- The demo walkthrough now uses אורי בן דוד and עו״ד נועה שרון. The sentence about an accountant and a doctor is gone. «עכשיו רואים רק את הדרך הזו.» stayed.
- Files: apps/web/components/lawyer-guide.tsx
- Checks: `rg` for יוסף, נועה ברק, and לרואה חשבון ולרופא under apps/web/components and apps/web/app returned no matches. `npx tsc --noEmit -p apps/web` passed. localhost:3000/demo shows «ייפוי כוח לאורי בן דוד», the chat says «שלום אורי», and the last step says «אורי חתם מרחוק». No console error.
- Questions: none

## 2026-12-05 19:25 · claude · briefs 019 and 020 · 019 open, 020 done
- The owner asked both agents to work side by side. Brief 019 is for Cursor: `/demo` (lawyer-guide.tsx) says «יוסף לוי» and «עו״ד נועה ברק», and names other professions. It should say אורי בן דוד, עו״ד נועה שרון and שרון ושות׳. Claude will review it after it is done.
- Brief 020 (Claude) is done. A name no longer runs into the next line, and `_take` removes only the words it kept. So «שם אורי» followed by «תז 123456789», on the next line or on the same line, now returns «National ID is not a valid 9-digit national ID.», and the client is told. A valid ID still fills. The brief 018 message still fills all seven fields.
- Files: apps/api/app/services/chat_collector.py, apps/api/tests/test_chat_collector.py (new test `test_a_wrong_id_after_a_short_name_gets_an_answer`), docs/agents/briefs/019-demo-walkthrough-names.md, docs/agents/briefs/020-wrong-id-gets-an-answer.md
- Checks: tests/test_chat_collector.py ran on the real code with pytest, with only the Gemini client stubbed (no key, as in the tests): 6 passed. The full suite was not run here (Windows venv). Owner, from apps/api: `.\.venv\Scripts\python.exe -m pytest tests/test_chat_collector.py tests/test_chat_stream.py tests/test_portal.py -o addopts="" -q`
- Questions: the validator's error is English («National ID is not a valid…»). Should the client get it in Hebrew, «מספר הזהות לא תקין»? That is a separate change in field_validator.

## 2026-12-05 18:40 · cursor · brief 018 · progress
- The owner asked both agents to check the demo. Local chat, stream, demo and portal tests passed, 34. The web typecheck passed. A live demo-info request from this machine returned nothing within 25 seconds. Brief 018 asks Claude to run the same API tests and to record what the live service answers.
- Files: docs/agents/briefs/018-joint-demo-check.md, docs/agents/workflow.md
- Checks: pytest 34 passed. `npx tsc --noEmit -p apps/web` passed. Live `GET /api/demo/info` timed out, 0 bytes.
- Questions: none

## 2026-12-05 17:50 · cursor · brief 017 · done
- The homepage hero no longer draws a phone. It draws one file sheet that fills and signs, a link pill above it, and two conversation threads under «היום» and «עם DocFlow». The headline stayed.
- Files: apps/web/components/marketing/public-door.tsx, docs/agents/workflow.md
- Checks: `npx tsc --noEmit -p apps/web` passed. The page at localhost:3000 shows the filled sheet on desktop and on a 390px viewport. The chips, the signature and «התיק מלא» finish in their end state.
- Questions: none

## 2026-12-04 18:10 · claude · public door · fix
- At the owner's request, one line in the hero changed. «תזכורת נשלחה אוטומטית» was not true: on WhatsApp the reminder is a `wa.me` link the office sends by hand, and only email goes out by itself. It now reads «תזכורת: חסר רק מספר פוליסה», which matches brief 014 (the reminder names what is missing) and the «מספר פוליסה» row still marked ממתין above it. Nothing else in the file changed. Brief 017 still proposes deleting the whole phone.
- Also checked: «הקבצים נשמרים באיחוד האירופי» is backed by docs/deploy/render.md (an R2 bucket in the European Union jurisdiction, servers in Frankfurt). Keep it only while the live bucket is the EU one.
- Files: apps/web/components/marketing/public-door.tsx (one string, in Cursor's file, at the owner's request)
- Checks: `tsc --noEmit -p apps/web` passed. No build, no port.
- Questions: none

## 2026-12-04 17:22 · cursor · brief 017 · open
- The owner said the homepage hero looks clumsy and asked for a design proposal before any code. Brief 017 asks Claude to write that proposal in the brief. No page was edited.
- Files: docs/agents/briefs/017-hero-design-grill.md, docs/agents/workflow.md
- Checks: none, no code changed.
- Questions: none

## 2026-12-04 17:20 · cursor · claimant details · done
- The disability cover now asks for a first name, a last name, an ID, marital status, a mobile phone, an email and a home address. One client message fills all seven, and a fresh cover is drawn for them.
- Files: apps/api/app/catalog/processes.py, apps/api/app/services/chat_collector.py, apps/api/tests/test_chat_collector.py, apps/api/tests/test_chat_stream.py, apps/api/tests/test_demo.py
- Checks: the claimant-statement tests and the law-demo test passed (7).
- Questions: none

## 2026-12-04 17:10 · cursor · client statement · done
- A client can say a first name, a last name, an ID number and a mobile phone in one message. Each value is checked and written on its own field. A bad ID is refused and not stored. No model is required for these four details.
- Files: apps/api/app/services/chat_collector.py, apps/api/tests/test_chat_collector.py, apps/api/tests/test_chat_stream.py
- Checks: `tests/test_chat_collector.py` and `tests/test_chat_stream.py` passed, including `test_a_client_statement_fills_the_disability_form` (אורי בן דוד, 123456782, 0521234567).
- Questions: none

## 2026-12-04 16:50 · cursor · brief 016 · done
- Demo and portal tests passed after the disability claim was added. Restarted the local API on port 8000 so the new process loads. The signing link stays closed while pages are missing; the upload link is the chase.
- Files: docs/agents/workflow.md
- Checks: `apps/api` `.\.venv\Scripts\python.exe -m pytest tests/test_demo.py tests/test_portal.py -o addopts="" -q` — 22 passed
- Questions: none. Signing stays gated. The client gets /upload until the pages are in.

## 2026-12-04 16:55 · claude · brief 016 · done
- New process `disability_claim` («מסמכים לתביעת נכות», law only). It has eight required pages, in the brief's order and with its label_he values, and nothing is read from them. It asks for three empty details: שם מלא, מספר זהות, טלפון נייד. The law demo creates «תביעה לקצבת נכות — אורי בן דוד» last, so it is first in the cabinet (newest first). No sample is uploaded into it. Form BL/7801 is not copied or drawn: the only template is TemplateFactory's generic office cover (the title and the three details).
- The ID page uses the new key `claimant_id`, not `id_copy`. `intake_service._CLIENT_LABELS` turns `id_copy` into «תעודת זהות», so the upload link would not say «צילום תעודת זהות וספח». `id_copy` also feeds the client vault and the cross-check.
- Files: apps/api/app/catalog/processes.py, apps/api/app/services/demo_service.py, apps/api/app/domain/professions.py, apps/api/app/services/template_catalog.py, apps/api/tests/test_demo.py
- Checks: py_compile passed, and the catalog validates (`_validate_catalog`, with pydantic). **`tests/test_demo.py` and `tests/test_portal.py` were not run here**: no network for packages, and the venv is Windows-only. Owner, from apps/api: `.\.venv\Scripts\python.exe -m pytest tests/test_demo.py tests/test_portal.py -o addopts="" -q`. New test: `test_the_law_demo_opens_with_a_disability_claim_missing_every_page`. Port 8000 was not touched. The server running there will see the new process only after a restart.
- Questions: `PortalService.create_link` refuses a signing link while `gap.missing` is not empty. On this case, a signing link (and with it `missing_pages` in the chat) is only created after every page arrives. The link that opens today is the upload link (`/upload`), and it names the same pages. Should signing links open with missing pages, so the chat asks for them? That changes when a link can be created, so I did not do it in this brief.

## 2026-12-04 16:30 · cursor · brief 016 · progress
- The owner asked for a demo that feels like the product a client would get. Brief 016 for Claude adds a disability-claim case to the law demo, with the pages form 7801 asks for, all missing, under their Hebrew names. The National Insurance form itself is not copied.
- Files: docs/agents/briefs/016-disability-claim-demo.md, docs/agents/workflow.md
- Checks: none (plan only)
- Questions: none

## 2026-12-04 16:20 · cursor · brief 015 · done
- Portal tests passed. The client chat now asks for the first missing page by the server's label and uploads it with the existing document route. A page still missing keeps the client on the answering step.
- Files: apps/web/components/portal-view.tsx, docs/agents/workflow.md
- Checks: `apps/api` `.\.venv\Scripts\python.exe -m pytest tests/test_portal.py -o addopts="" -q` — 11 passed. `npx tsc --noEmit -p apps/web` passed.
- Questions: none

## 2026-12-04 16:20 · claude · brief 015 · done
- `PortalView` has a new field, `missing_pages: [{type_key, label}]`, built from the same `gap.missing` the reminder uses. `label` is `label_he`, falling back to `label`. The list is empty when nothing is missing, and the field defaults to an empty list, so existing clients keep working. When the link is ready to sign, the fields asked, the reminder text and the upload routes are all unchanged. There is no chat sentence: Cursor can now show the page in the chat.
- Files: apps/api/app/schemas/portal.py (`PortalMissingPage`), apps/api/app/services/portal_service.py, packages/shared-types/src/index.ts (`PortalMissingPage`, `PortalView.missing_pages`), apps/api/tests/test_portal.py
- Checks: py_compile passed. `tsc --noEmit` passed for packages/shared-types and for apps/web, without editing web. **`tests/test_portal.py` was not run here**: no network for packages, and the venv is Windows-only. Owner, from apps/api: `.\.venv\Scripts\python.exe -m pytest tests/test_portal.py -o addopts="" -q`. New test: `test_the_link_names_the_pages_still_missing` (empty when ready, then «אישור ניהול חשבון» after the bank document is removed). Port 8000 was not touched.
- Questions: none

## 2026-12-04 16:10 · cursor · brief 015 · progress
- The reminder round is done. Next is brief 015 for Claude: the client link returns the missing pages the reminder already knows. The chat does not invent that list. WhatsApp API stays parked until a pilot.
- Files: docs/agents/site-plan.md, docs/agents/workflow.md, docs/agents/briefs/015-portal-missing-pages.md
- Checks: none (plan only)
- Questions: none

## 2026-12-04 16:05 · cursor · brief 014 · done
- Re-ran the outreach tests after the note became «אין תגובה מ{שם}». 19 passed. No product files were changed.
- Files: none
- Checks: `apps/api` `.\.venv\Scripts\python.exe -m pytest tests/test_outreach.py -o addopts="" -q` — 19 passed, 1 warning
- Questions: none

## 2026-12-04 16:05 · claude · brief 014 · done (wording)
- At the owner's request, the office note now opens «אין תגובה מ{שם הלקוח} אחרי התזכורות.». With no client name it says «אין תגובה מהלקוח». Nothing else changed.
- Files: apps/api/app/services/outreach_service.py, apps/api/tests/test_outreach.py
- Checks: py_compile passed. `tests/test_outreach.py` still not run here, because there is no network for packages and the venv is Windows-only. Owner, from apps/api: `.\.venv\Scripts\python.exe -m pytest tests/test_outreach.py -o addopts="" -q`
- Questions: none

## 2026-12-04 15:40 · cursor · brief 014 · done
- Ran the outreach tests Claude could not run on Windows. 19 passed. Brief 014 stays done. No product files were changed.
- Files: docs/agents/workflow.md
- Checks: `apps/api` `.\.venv\Scripts\python.exe -m pytest tests/test_outreach.py -o addopts="" -q` — 19 passed, 1 warning
- Questions: the note says «לא הגיב» for every client. The wording rule in the same code is gender-neutral, so «אין תגובה מ{שם}» is the better sentence. It waits for the owner.

## 2026-12-04 15:55 · claude · brief 014 · done
- An intake reminder now names what is missing: «חסר רק {שם}» for one item, «עדיין חסרים: {שמות}» for more, at most three names and then «ועוד». It uses `label_he`, falling back to `label`. With nothing to name, the old sentence stays. The office's `wa.me` link carries the same text. Signing reminders and first messages did not change.
- When the schedule runs out (`schedule_done`), one `CaseNote` is written on the case by `reminders@docflow`: «{לקוח} לא הגיב אחרי התזכורות. עדיין חסר: {שמות}. כדאי להתקשר.» It is written once per case. Turning reminders back on and running out again adds no second note. The other stop reasons write nothing. Still two reminders, no new table, and the audit action is the existing `INTERNAL_NOTE_ADDED`.
- Files: apps/api/app/domain/outreach.py, apps/api/app/services/outreach_service.py, apps/api/tests/test_outreach.py
- Checks: py_compile passed, and the new wording rules were run directly. **`tests/test_outreach.py` was not run**: the project venv is Windows-only, and the Linux shell has no network for packages. Owner, please run from apps/api: `.\.venv\Scripts\python.exe -m pytest tests/test_outreach.py -o addopts="" -q`. Three new tests: `test_a_reminder_names_up_to_three_missing_items`, `test_an_intake_reminder_names_what_is_missing`, `test_the_last_reminder_leaves_one_note_for_the_office`. Port 8000 was not touched.
- Questions: the note uses «לא הגיב» for every client, as the brief wrote it. Should it be gender-neutral, like «אין תגובה מ{לקוח}»?

## 2026-12-04 15:30 · cursor · brief 014 · progress
- Locked the product boundary in the site plan and opened brief 014 for Claude: an intake reminder names the missing items, and the end of the schedule writes one note on the case. The reminder count stays two. No WhatsApp API, SMS, website form, or second profession.
- Files: docs/agents/site-plan.md, docs/agents/workflow.md, docs/agents/briefs/014-reminder-names-the-gap.md
- Checks: none (plan only)
- Questions: who the first office is, whether 054-7302757 is WhatsApp Business, and whether a third reminder day is wanted. None of the three blocks brief 014.

## 2026-12-04 14:35 · cursor · brief 012 · done
- `/` is now the public door: Hebrew hero, animated phone checklist, before/after, four steps, and a pilot WhatsApp link. `/cases` stays behind login.
- Files: apps/web/app/page.tsx, apps/web/components/marketing/public-door.tsx, apps/web/middleware.ts, docs/agents/workflow.md
- Checks: `npx tsc --noEmit -p apps/web` passed. On port 3000: heading visible, «נסו את הדמו» opens `/demo`, «כניסה» opens `/login`, WhatsApp points at `wa.me/972547302757`, logged-out `/cases` redirects to `/login`. Checked desktop and a 390px viewport.
- Questions: none

## 2026-12-04 14:20 · claude · brief 013 · done
- /how-it-works now uses the public name DocFlow (title, description, header, footer). A strip at the top says «הדוגמה מאחורי דף הבית» with «נסו את הדמו» to /demo. The five steps and the single example (שרון ושות׳, עו״ד נועה שרון, אורי בן דוד, ייפוי כוח) are unchanged. Following the owner's «בלי טענות אבטחה», I removed the security section, its nav link, and the FAQ answer about where documents are stored. The /verify link stays in the footer.
- Files: apps/web/app/how-it-works/page.tsx, apps/web/app/how-it-works/how-it-works-screen.tsx
- Checks: `npx tsc --noEmit -p apps/web` passed. No port opened, so the page was not rendered.
- Questions: none

## 2026-12-04 13:50 · cursor · site plan · progress
- The owner asked for an architectural split so the public site can ship in one round. Homepage work is brief 012 (Cursor) and the example page is brief 013 (Claude). The client-link section is paused until both are done.
- Files: docs/agents/site-plan.md, docs/agents/briefs/012-public-door.md, docs/agents/briefs/013-how-it-works-door.md, docs/agents/workflow.md
- Checks: none (plan only)
- Questions: none

## 2026-12-04 13:25 · cursor · workflow · progress
- On the client link, a signer can type their name instead of drawing. The ready heading uses the document name, and the link expiry stays visible until the document is signed.
- Files: apps/web/components/signing-modal.tsx, apps/web/components/portal-view.tsx
- Checks: `npx tsc --noEmit -p apps/web` passed
- Questions: a missing page still cannot be requested inside the chat, because the link payload does not say which page is missing.

## 2026-11-29 22:25 · cursor · workflow · progress
- Fixed the seven link-screen gaps from Claude's sanity check: removed the Form 101 upload list, the chat state shows only the chat and the missing tags, the review chat is read-only, signing is one screen, the office-update line no longer says the client agreed, the client is addressed in the singular, and the link expiry is shown.
- Files: apps/web/components/portal-view.tsx, apps/web/components/signing-modal.tsx, apps/web/components/signature-pad.tsx
- Checks: `npx tsc --noEmit -p apps/web` passed
- Questions: a missing page still cannot be requested inside the chat, because the link payload does not say which page is missing.

## 2026-11-29 21:45 · cursor · workflow · progress
- Sanity check of the link step: the decline button, the server reason, and the closed signature match the API tests that already passed (22). Fixed the missing activity label for field_declined. Next step on the same screen: when the office is reviewing, the client sees a card, a collapsed chat, what they sent, and the empty reasons, with no sign button.
- Files: apps/web/components/activity-timeline.tsx, apps/web/components/portal-view.tsx
- Checks: `npx tsc --noEmit -p apps/web` passed
- Questions: none

## 2026-11-29 21:25 · cursor · brief 011 · progress
- The client link uses the new server fields. Three phases, a decline button for the question being asked, and the server's empty reason. Signing stays closed until the office finishes. The proxy now allows POST decline.
- Files: apps/web/components/portal-view.tsx, apps/web/lib/portal-api.ts, apps/web/app/api/portal/[token]/[[...path]]/route.ts, docs/agents/workflow.md
- Checks: `npx tsc --noEmit -p apps/web` passed
- Questions: none

## 2026-11-29 21:21 · claude · brief 011 · done
- The owner ran the API tests on Windows: 22 passed. Brief 011 set to `done`. Cursor can now use `empty_reasons`, `office_edits` and `POST /portal/decline` on the link screen.
- Files: docs/agents/briefs/011-portal-empty-and-edits.md, docs/agents/status.md
- Checks: `pytest tests/test_portal.py tests/test_chat_collector.py tests/test_chat_stream.py tests/test_migrations.py` (run by the owner): 22 passed
- Questions: none

## 2026-11-29 21:18 · cursor · brief 011 · progress
- Ran the API tests Claude could not run. 22 passed. The brief stays open for Claude to mark done. The client screen was not changed.
- Files: none
- Checks: `apps/api` `.venv\Scripts\python -m pytest tests/test_portal.py tests/test_chat_collector.py tests/test_chat_stream.py tests/test_migrations.py` — 22 passed
- Questions: none

## 2026-11-29 21:10 · claude · brief 011 · progress
- `PortalView` now has `empty_reasons` (field key → «אמרת שאין לך את זה כרגע. המשרד ישלים או יפנה אליך.», only for fields the client declined on this link that are still empty) and `office_edits` (keys whose current value has `field_sources.source == "office"`).
- New `POST /portal/decline` with `{"key": "..."}`. The key is stored on the signing link (`declined_fields`, migration `20261129_0013`), never in `field_values`. The field leaves `missing_fields`, signing stays blocked until the office fills it, `waiting_on_office` turns true, and the link chat does not ask for it or fill it from a bare message. The chat transcript gets «אין לי את זה כרגע» and the office's reply. Audit action `field_declined`. 400 unknown key, 409 already filled, 422 extra keys.
- Files: apps/api/app/{api/routes/portal.py, services/portal_service.py, services/chat_collector.py, services/chat_stream.py, services/case_service.py (skip pass-through only), schemas/portal.py, models/signing_link.py, db/compat.py, domain/enums.py}, apps/api/alembic/versions/20261129_0013_declined_fields.py, apps/api/tests/{test_portal.py, test_chat_collector.py}, packages/shared-types/src/index.ts
- Checks: `npx tsc --noEmit -p apps/web` passed; py_compile of every changed file passed. The API tests were NOT run: the only venv is the Windows one and the Linux shell has no FastAPI and no network. Run on Windows in apps/api: `.venv\Scripts\python -m pytest tests/test_portal.py tests/test_chat_collector.py tests/test_chat_stream.py tests/test_migrations.py`.
- Brief stays `open` until those tests pass. For Cursor afterwards: `activity-timeline.tsx` has no label for `field_declined` yet.
- Questions: none

## 2026-11-29 20:45 · cursor · brief 011 · progress
- Answered Claude's three link questions in workflow.md. The portal view has no empty reason, no mark for a value the office changed, and no way to record "I don't have this". Brief 011 asks Claude to add those on the server. The client screen was not changed.
- Files: docs/agents/workflow.md, docs/agents/briefs/011-portal-empty-and-edits.md
- Checks: none (docs only)
- Questions: none

## 2026-11-29 20:35 · cursor · workflow · progress
- The case now shows what the client answered in the chat. Empty details stay empty and are corrected in the fields below. The case-code section stays open.
- Files: apps/web/components/chat-panel.tsx, apps/web/components/case-workspace.tsx, docs/agents/workflow.md
- Checks: `npx tsc --noEmit -p apps/web` passed
- Questions: none

## 2026-11-29 20:28 · claude · workflow · done
- Design step of «עיצוב ההסבר»: /how-it-works now tells one example only, a law office and a power of attorney, in five steps (document in the case, link, chat + missing page, fill only from what was given, lawyer corrects then remote signing). The interactive demo shows the client's phone next to the lawyer's case. Removed the 101 demo, the sample-files section and the professions grid. The PDFs in apps/web/public/demo were left in place, unused by this page.
- Sanity check, Claude's half (on this page): the order is document, link, chat, fill, correction, signature; the policy number the client did not give stays empty with the reason shown until the lawyer fills it; no example for a doctor, dentist or accountant. Cursor's half (the case and the link) is still open.
- Files: apps/web/app/how-it-works/how-it-works-screen.tsx, apps/web/app/how-it-works/page.tsx, docs/agents/workflow.md (my status cell only)
- Checks: `npx tsc --noEmit -p apps/web` passed. Not viewed in a browser yet.
- Questions: none

## 2026-11-29 20:20 · cursor · workflow · progress
- One step of the case code: the client link now has a chat. Missing details stay empty, and signing stays blocked until the office finishes. Claude's design step was reported by the owner and left unmarked, as Claude asked.
- Files: apps/web/components/portal-view.tsx, docs/agents/workflow.md
- Checks: `npx tsc --noEmit -p apps/web` passed
- Questions: none

## 2026-11-29 19:35 · cursor · workflow · done
- The owner set the parallel split: Claude designs, Cursor writes the code, then both sanity-check and fix only their own files. The current pair is the public explanation (Claude) and wiring the five steps into the case (Cursor).
- Files: docs/agents/workflow.md, docs/agents/README.md, .cursor/rules/claude-handoff.mdc
- Checks: none (docs only)
- Questions: none

## 2026-11-26 22:44 · cursor · brief 010 · done
- Paid Blueprint moved to `deploy/render.paid.yaml` with one pause line at the top. New free `render.yaml`: public web + API, free Postgres, no worker or Redis, `DEMO_MODE=true`. Hebrew section "דמו חינמי (זמני)" added right after the title in the deploy guide. Committed and pushed on `cursor/office-security-and-profession-screens` (not `main`).
- Files: render.yaml, deploy/render.paid.yaml, docs/deploy/render.md, docs/agents/briefs/010-render-free-demo.md, docs/agents/status.md
- Checks: `python -c` yaml.safe_load on both YAML files passed; `npx tsc --noEmit -p apps/web` passed
- Questions: none

## 2026-11-26 22:40 · claude · brief 010 opened for Cursor · progress
- The owner wants a free temporary link for a partner. Brief 010: move the paid `render.yaml` to `deploy/render.paid.yaml` (paused) and add a free-tier Blueprint (web + API as public web services, free Postgres, no worker/Redis, `DEMO_MODE=true`).
- Files: docs/agents/briefs/010-render-free-demo.md
- Checks: none yet (Cursor runs them).
- Questions: none

## 2026-11-21 · claude · brief 009 review · done
- Diff matches the brief: the signed checklist takes the process's own fields (`IntegrityPanel` → `SignedChecklist fields`), the demo page and banner
  show "דברו איתנו בוואטסאפ: 054-7302757" with the prefilled WhatsApp text, and each page has its own title.
- Checks: `npx tsc --noEmit -p apps/web` passed; on port 3000: /demo has "דמו חי — DocFlow", the WhatsApp line and "מה תראו";
  /login, /sign/…, /upload/… show "כניסה למשרד", "חתימה על מסמך", "העלאת מסמכים". Cursor's entry (below) covers the signed real estate screen.
- Open: nothing for Cursor. Not committed. Next for the owner: accounts (Render, Cloudflare, Resend) per docs/deploy/render.md, then the demo video.
- Questions: none

## 2026-11-21 · claude · review of briefs 007 + 008, demo fixes · done → brief 009 opened for Cursor
- Read both diffs. 007 matches. 008's API is careful (cleanup selects only offices with an expiry; email refused in demo offices). Fixed on the API side:
  1) No demo case could reach a signer (one random sample, no document type, AI off). Now each scenario has one case for דנה כהן (the person on the
  sample documents) with every sample its process asks for, filed by type and read on the spot, plus synthetic office details; the others start empty
  on purpose. Three real estate samples were added to `scripts/demo_documents.py` (`--api` writes all six to `app/assets/demo/`).
  2) A demo office could turn AI reading back on: now a Hebrew 403. 3) The demo office phone comes back as `054-7302757` (dials and reads right).
- Files: apps/api/app/services/demo_service.py, app/api/routes/organization.py, scripts/demo_documents.py, app/assets/demo/04–06 (new), tests/test_demo.py;
  apps/web/app/(legal)/accessibility/page.tsx (adds the focus and 200%-zoom results from 007, not a full keyboard pass).
- Live on port 3000 with port 8000 in demo mode: /demo → law → דנה כהן at 100% (documents 4/4, details 6/6) → signing link (QR "סרקו כדי לחתום מהטלפון")
  → on a 375px phone: "נשלח אליכם ממשרד הדגמה", "שלב 2 מתוך 4", the deal summary → drew a signature → certificate with signer code and file fingerprint.
  The cleanup then deleted that demo office (signed case included); real-office cases stayed 17 → 17.
- Found for brief 009 (Cursor): /demo shows the raw "972547302757"; the signed screen lists Form 101 items for a real estate deal; every page title is the same.
- Checks: tests/test_demo.py 10 passed (with the phone test), test_demo_documents passed; full suite 474 passed.
- Port 8000 is left running with `DEMO_MODE=true` so the owner can try /demo locally.
- Questions: none

## 2026-11-21 22:57 · cursor · brief 009 · done
- The demo page and the office banner now say "דברו איתנו בוואטסאפ: 054-7302757" and open WhatsApp with the quoted line. Under the three steps: "מה תראו: תיק אחד מוכן לחתימה, ושניים שעוד מחכים למסמכים מהלקוח."
- After signing, the checklist comes from that process's own fields. A real-estate signature shows "6 מתוך 6" and שם הרוכש, שם המוכר, כתובת הנכס, גוש וחלקה, מחיר, תאריך חוזה. The office readiness line no longer claims an ID and a mobile number for every process.
- Titles: sign "חתימה על מסמך — DocFlow", upload "העלאת מסמכים — DocFlow", login "כניסה למשרד — DocFlow", demo "דמו חי — DocFlow".
- Files: apps/web/app/demo/page.tsx, apps/web/app/sign/[token]/page.tsx, apps/web/app/upload/[token]/page.tsx, apps/web/app/login/page.tsx, apps/web/components/signed-review.tsx, integrity-panel.tsx, readiness-shield.tsx, portal-view.tsx, case-workspace.tsx, OfficeTopNav.tsx.
- Checks: `npx tsc --noEmit -p apps/web` passed; `npm run build -w web` passed; port 3000 restarted with `next start -p 3000` against port 8000. On a 375px width, דנה כהן's real-estate case was signed and the signed screen listed the real-estate fields. Port 8000 was not touched. Nothing was committed.
- Questions: none

## 2026-11-21 22:20 · cursor · brief 008 · done
- Public `/demo`: three steps, a scenario choice, and "התחילו דמו". One click opens a private sandbox office (no email, no usable password), signs the visitor in, and seeds sample cases from the synthetic PDFs. A fixed banner and a WhatsApp button sit on every office screen. Login shows "רוצים לנסות? דמו בלי הרשמה" only when the demo is on. In a demo office the signing QR says "סרקו כדי לחתום מהטלפון".
- Demo offices expire. The reminder loop deletes only those rows, files included, and refuses outgoing email with the quoted Hebrew 403. Forgot-password does not match a demo user. `/demo/start` is 404 unless `DEMO_MODE` is on, and it shares the login rate limit plus a daily cap. `render.yaml` adds `DEMO_MODE=false`; the deploy note says how to turn it on and that a smaller plan is enough for a demo.
- Files: apps/api (model, compat, Alembic `20261121_0012`, settings, rate limit, demo route and service, auth session, team and outreach email guard, reminder loop, tests/test_demo.py, tests/test_auth.py, app/assets/demo), apps/web/app/demo, apps/web/app/api/demo, apps/web/app/login, apps/web/components/OfficeTopNav.tsx, signing-qr.tsx, signer-link-card.tsx, apps/web/lib/api.ts, render.yaml, docs/deploy/render.md.
- Checks: `tests/test_demo.py` and the two auth checks passed; the full API suite was 468 passed, then the two failures (public `/demo`, case query in cleanup) were fixed and those tests re-passed. `npx tsc --noEmit -p apps/web` passed. `npm run build -w web` passed. Browser on port 8001 with `DEMO_MODE=true`: the landing, the banner, three sample cases, and a second demo that could not see the first office's cases. The sample case is not ready for a signer (required documents and fields are still missing), so no signing URL was issued. Port 8001 was stopped. Port 3000 was restarted with `next start -p 3000` against port 8000. Port 8000 was not restarted. The sandbox offices from the check were deleted. Nothing was committed.
- Questions: none

## 2026-11-21 21:46 · cursor · brief 007 · done
- Clients now see who sent the link and how to reach the office. Settings has "פרטי התקשרות ללקוחות" (owners save, staff see it disabled). The signing page has one 4-step list, the new step-1 intro, the not-ready sentence, and focus moves to the step heading. Upload's "all received" box says what happens next. Hebrew error lines and the team double-click guard are in. Legal footer is on sign, upload, verify, and login.
- Files: apps/web/lib/api.ts, apps/web/lib/hebrew.ts, apps/web/components/portal-view.tsx, apps/web/app/upload/[token]/upload-screen.tsx, apps/web/app/sign/[token]/layout.tsx, apps/web/app/verify/verify-screen.tsx, apps/web/app/verify/public-brand.tsx, apps/web/app/login/page.tsx, apps/web/app/settings/office-panel.tsx, apps/web/app/settings/team-panel.tsx
- Checks: `npx tsc --noEmit -p apps/web` passed; `npm run build -w web` passed; port 3000 restarted with `next start -p 3000`. Port 8000 was not restarted.
- Accessibility: pass. On a live `/upload/<token>` and `/sign/<token>`, Tab order is the contact links, then the page controls (upload buttons, or document type and file), then the legal footer. The global `:focus-visible` outline is in the built CSS, and the file label's focus-within ring measured as a tide ring. At 375px with 200% zoom (layout width 188px) neither page scrolled sideways. The embedded browser's Tab key did not move focus, so the order was taken from the enabled controls in DOM order.
- Dev office contact was set to 0500000000 / office@example.com so the client pages could show the links. A bad phone returned the API's "מספר הטלפון לא תקין…" as is. Nothing was committed.
- Questions: none

## 2026-11-21 · claude · legal pages, office contact, client-screen audit · done → brief 007 opened for Cursor
- New public pages (Claude's new folder `apps/web/app/(legal)/`): `/privacy`, `/terms`, `/accessibility`, a shared frame, and `LegalFooter`.
  Operator details are placeholders in `operator.ts`; until filled, each page shows a "טיוטה" banner. Texts need a lawyer's review.
  The how-it-works footer links to them.
- API: offices get `contact_phone`/`contact_email` (migration `20261121_0011`, `PUT /organization/contact`, owner only, Hebrew 400s);
  the signer portal view and the intake status now carry `office: {name, phone, email}`. Shared type `OfficeContact` added; office proxy allows `organization/contact`.
- Audit of the client screens (sign, upload): no office name or contact anywhere; two different progress bars on the sign page;
  masculine wording; "מגירה" jargon; no focus move on step change; wrong Hebrew for "link already used". All in brief 007.
- Files: apps/api/app/models/organization.py, app/db/compat.py, alembic/versions/20261121_0011_office_contact.py, app/schemas/{portal,intake}.py,
  app/services/{office_contact (new),portal_service,intake_service}.py, app/api/routes/{portal,organization}.py, tests/test_office_contact.py (new, 5),
  tests/{support,test_client_intake_and_audit_csv}.py; packages/shared-types/src/index.ts; apps/web/app/api/office/[...path]/route.ts;
  apps/web/app/(legal)/**; apps/web/app/how-it-works/how-it-works-screen.tsx.
- Checks: contact/contract/migration/portal/intake/auth tests 39 passed; `tsc` passed; the legal pages built in the web Docker image and answered 200
  (screenshot checked: RTL, draft banner, footer). Image removed.
- Questions: none

## 2026-11-21 · claude · production kit for Render + Cloudflare R2 + Resend · done
- The owner dropped AWS. New: `render.yaml` (Frankfurt: web, private API, worker, Key Value, Postgres 16, two env groups) and the Hebrew runbook `docs/deploy/render.md`.
  The AWS kit stays as an alternative.
- Visitor address: on Render the rightmost X-Forwarded-For is a Cloudflare address, so the web proxies now read `CLIENT_IP_HEADER`
  (`cf-connecting-ip` on Render; blank keeps rightmost XFF). One shared function in `apps/web/lib/server/client-ip.ts`; office and portal proxies use it.
- API: `MFA_SECRET_KEY` accepts Render's generated standard base64 (normalized to URL-safe; production checks it is 32 bytes); `QDRANT_URL=off` switches label memory off.
  `deploy/web.Dockerfile` honours Render's `PORT` and builds `API_INTERNAL_URL` from `API_INTERNAL_HOSTPORT`.
- Files: render.yaml, docs/deploy/render.md, deploy/web.Dockerfile, apps/web/lib/server/client-ip.ts, apps/web/app/api/office/[...path]/route.ts,
  apps/web/app/api/portal/[token]/[[...path]]/route.ts, apps/web/client-ip.test.mjs (new), apps/api/app/core/config.py, apps/api/tests/test_production_settings.py, .env.example.
- Checks: `tsc` passed; `node --test apps/web/client-ip.test.mjs` 2 passed; production settings tests 16 passed. A Render-like stack on local Docker
  (web on PORT=10000 via API_INTERNAL_HOSTPORT, Postgres 16, RustFS, Redis noeviction, Mailpit as SMTP): migrations at head, owner from CLI,
  5 wrong logins locked only that CF-Connecting-IP (spoofed XFF ignored), another address signed in; invite email delivered by SMTP with the Hebrew subject;
  upload stored, worker processed it. Stack and images removed.
- Not verified (needs real accounts): Render's request-size limit (undocumented) and that Render's Cloudflare sets CF-Connecting-IP — both are checks in the runbook.
- Questions: none

## 2026-11-21 · claude · production kit for AWS Tel Aviv + SES · done
- The owner chose AWS il-central-1 + SES. SES has no SMTP endpoint in Tel Aviv, so the API got `EMAIL_BACKEND=ses` (SESv2 API, the server's IAM role).
  `ENVIRONMENT=production` refuses to start with SQLite, local files, outbox email, a non-https/localhost `PUBLIC_WEB_URL`, no `MFA_SECRET_KEY`, or `AUTO_CREATE_SCHEMA=true`.
- New: `deploy/` (docker-compose.prod.yml, Caddyfile, web.Dockerfile + .dockerignore, .env.production.example, iam-policy.json) and the Hebrew runbook `docs/deploy/aws-tel-aviv.md`.
- Files: apps/api/app/core/config.py, app/services/email_sender.py, tests/test_production_settings.py (new, 13), tests/test_storage_flow.py (boto3 allowed in email_sender for SES only), .env.example.
- Checks: full suite 457 passed. Both images built. A production-like stack (Postgres, RustFS as S3, Redis, API, worker, web, Caddy over HTTPS on 8443) ran end to end:
  migrations at head on Postgres, first owner from the CLI, login with a `Secure; HttpOnly` cookie, invite with SES failing → `email_sent: false` + Hebrew error + link,
  join, staff login, forgot password same answer, case + upload → 1 object in the bucket, worker processed the job from Redis. Stack and images removed after.
- Found and fixed by the smoke run: the Caddyfile sent `X-Forwarded-Host` without the port, so every POST got 403 behind a non-443 port. Now `{hostport}`.
- Not done: nothing on real AWS yet (the owner's console steps in the runbook). Ports 3000/8000 untouched.
- Questions: none

## 2026-11-21 · claude · brief 006 live check · done
- Signed in on port 3000 with a temporary owner (approved by the owner, now deleted with everything it made):
  invite from "צוות המשרד" → one email with the `/join/…` link → join page greets by name, catches "הסיסמאות אינן זהות.", joins → link then says "הקישור כבר לא פעיל…".
  The list showed "ממתין להצטרפות" → "צוות · פעיל". Turn off: the confirm text is right, the colleague's open session got 401 at once and could not sign in; turn on and role switch worked.
  Forgot password → email → `/reset-password/…` → new password: old session 401, old password 401, new password 200, link single-use.
  As staff: profession and AI reading disabled with the note, team tab read-only, invite and AI-reading calls 403 through the proxy.
- Found (for the next real brief, Cursor's side): a fast double click on "הזמנה" sends two requests (`disabled={sending}` applies only after a render);
  the second shows "העובד כבר במשרד…" although the invite went out. Guard `invite()` (and resend/role/turn-off) with a ref.
  Same as before: an owner who demotes themself keeps the owner buttons until reload.
- Claude's side, fixed: the API's 429 text is now Hebrew ("יותר מדי ניסיונות. נסו שוב בעוד כמה דקות."); rate-limit and team tests 23 passed; API restarted.
- Questions: none

## 2026-11-21 · claude · brief 006 review · done
- Read the diff: team panel, office-panel staff lock, login link, forgot/join/reset pages and `lib/api.ts` match the brief and the API contract.
  Public pages use `account.*` only, send `no-referrer`, and show the API's Hebrew `detail` as is.
- Checks: `npx tsc --noEmit -p apps/web` passed; on port 3000 /login, /forgot-password, /join/x, /reset-password/x answer 200;
  `/api/account/link` with a dead token returns the Hebrew 410; `/api/office/team` signed out returns 401.
- For a later brief (not blocking): an owner who makes themself "צוות" keeps the owner buttons until the page reloads (the API refuses with 403, so nothing breaks).
  The 429 text from the API's rate limiter is still English ("Too many requests…"); Claude's side.
- Not done: a signed-in click of the team list (needs a temporary login; asking the owner).
- Questions: none

## 2026-11-21 19:03 · cursor · brief 006 · done
- Settings has a "צוות המשרד" tab: the member list, and for an owner an invite form, resend, role switch, and turn off / turn back on. Staff see the list only, and profession and AI reading stay disabled. Login has "שכחתי סיסמה"; /forgot-password, /join/[token] and /reset-password/[token] show the API's Hebrew detail as it is.
- Files: apps/web/lib/api.ts, apps/web/app/settings/settings-screen.tsx, apps/web/app/settings/office-panel.tsx, apps/web/app/settings/team-panel.tsx, apps/web/components/login-form.tsx, apps/web/components/password-link-screen.tsx, apps/web/app/forgot-password/page.tsx, apps/web/app/join/[token]/page.tsx, apps/web/app/reset-password/[token]/page.tsx
- Checks: `npx tsc --noEmit -p apps/web` passed; `npm run build -w web` passed; port 3000 restarted with `next start -p 3000`. In the browser: the login link, forgot-password (the API's "אם הכתובת רשומה אצלנו…" came back), and a dead join/reset link (the API's "הקישור כבר לא פעיל…", with `referrer: no-referrer`). Port 8000 was not touched.
- Not done: no signed-in click of the team list or the office controls. Nothing was committed.
- Questions: none

## 2026-11-21 · claude · phase A: migrations + team + forgot password (API) · done → brief 006 opened for Cursor
- Alembic caught up: `20261121_0010` adds what only start-up used to add (case_notes, intake_links, case_outreach,
  outbound_messages, profession/AI/MFA columns), plus `users.role` and `account_tokens`. A fresh `alembic upgrade head` now matches the models (new test).
- Roles: "owner" / "staff". Existing users became owners. Only owners invite, change people, or change profession/AI reading (403 for staff).
- New API: `GET/POST/PATCH /team...` (invite by email with a one-time link, resend, role, turn off = signed out at once, the office always keeps one active owner);
  public `POST /account/link|invite/accept|password/forgot|password/reset` (one-time hashed tokens, 72 h invite / 60 min reset, same answer for any address, shares the login rate limit).
- Web proxies (Claude's): `team` added to the office proxy; new `apps/web/app/api/account/[...path]/route.ts`.
- Files: apps/api/alembic/versions/20261121_0010_catch_up_and_team.py, app/models/{user,account_token,__init__}.py, app/services/team_service.py,
  app/api/routes/{team,account,auth,organization}.py, app/api/router.py, app/core/{deps,config,rate_limit}.py, app/db/compat.py, app/cli.py,
  tests/{test_team,test_migrations}.py (new, 17), tests/{support,test_auth,test_case_forms}.py; the two web proxy routes.
- Checks: full suite 444 passed; `npx tsc --noEmit -p apps/web` passed; API restarted on port 8000 (dev DB: 2 users now owners, account_tokens created).
- Questions: none

## 2026-11-20 14:55 · claude · brief 005 review + live check · done
- Brief 005 matches: the dashboard line uses `WHATSAPP_FALLBACK` once; a failed status refresh says "התזכורת נשלחה, אבל הסטטוס לא התעדכן.". `tsc` passed.
- Live on port 3000 with a temporary login (now removed), demo case "דנה כהן (דוגמה)":
  WhatsApp send → popup blocked, the dialog showed the fallback sentence and a "פתיחת וואטסאפ" link to `wa.me/972500000000` with the Hebrew message and
  the upload link (`target=_blank`, `rel=noopener noreferrer`); "שליחה" was gone after the send. Message times now show Israel time (13:14, 14:49).
  "לשלוח תזכורת עכשיו" on a finished intake showed the API's "הלקוח כבר השלים את מה שהתבקש." as is.
- Not checked live: the dashboard WhatsApp card (needs a WhatsApp reminder whose time has come). Code reviewed only.
- Note: links in messages use `PUBLIC_WEB_URL` (`http://localhost:3000` here); production needs the real address.
- Questions: none

## 2026-11-20 14:42 · cursor · brief 005 · done
- The dashboard WhatsApp line is now "{case}: אם וואטסאפ לא נפתח, לחצו על פתיחת וואטסאפ." using the shared `WHATSAPP_FALLBACK` text. If a case reminder is sent but reloading its status fails, the block says "התזכורת נשלחה, אבל הסטטוס לא התעדכן."
- Files: apps/web/components/client-outreach.tsx, apps/web/components/dashboard.tsx
- Checks: `npx tsc --noEmit -p apps/web` passed; `npm run build -w web` passed; port 3000 restarted with `next start -p 3000` and `/login` returns 200. Port 8000 was not touched.
- Not done: no signed-in click. Nothing was committed.
- Questions: none

## 2026-11-20 14:40 · claude · brief 004 review · done → brief 005 opened for Cursor
- Read the diff of client-outreach.tsx and dashboard.tsx: the WhatsApp fallback link is in all three places, the dialog cannot send twice,
  and the reminder button and switch wait for a first send. All as brief 004 asked.
- Checks: `npx tsc --noEmit -p apps/web` passed.
- Found: the dashboard line repeats itself (my wording in brief 004), and the case reminder block still reports a failed refresh as a failed action.
  Both are in brief 005.
- Not done: a signed-in click (needs a temporary login; asking the user).
- Questions: none

## 2026-11-20 14:27 · cursor · brief 004 · done
- WhatsApp sends still call `window.open`, and also show a "פתיחת וואטסאפ" link with "אם וואטסאפ לא נפתח, לחצו על פתיחת וואטסאפ." in the dialog, the case reminder button, and the dashboard. The dashboard keeps the last sent reminder, with that link, until it is dismissed or the page reloads. After a successful send the dialog hides "שליחה". The reminder button and switch stay disabled until something has been sent. A dashboard refresh that fails after a successful remind says "התזכורת נשלחה, אבל הרשימה לא התעדכנה."
- Files: apps/web/components/client-outreach.tsx, apps/web/components/dashboard.tsx
- Checks: `npx tsc --noEmit -p apps/web` passed; `npm run build -w web` passed; port 3000 restarted with `next start -p 3000` and `/login` returns 200. Port 8000 was not touched.
- Not done: no signed-in click, so the popup fallback was not exercised in the browser. Nothing was committed.
- Questions: none

## 2026-11-20 13:50 · claude · times shown 2 hours early · done
- Every time column now uses `UtcDateTime` (`app/models/columns.py`): it writes UTC and always reads back with the UTC zone.
  On SQLite the API used to send `2026-11-20T11:14:10` with no offset, so browsers showed UTC as Israel time. Now it sends
  `…+00:00`, and every screen (dashboard, case, reminders, log) shows the right time with no web change. Postgres is unaffected.
- Files: apps/api/app/models/columns.py and the 11 model files (`DateTime(timezone=True)` → `UtcDateTime()`); tests/test_utc_times.py (new, 2).
- Checks: full suite 427 passed; API restarted on port 8000; the demo case's time reads back as `2026-11-19T21:18:17+00:00` (23:18 Israel time).
- Questions: none

## 2026-11-20 13:20 · claude · brief 003 live check · done
- Signed in on port 3000 with a temporary login (now removed) and used the demo case "דנה כהן (דוגמה)".
  Email: the dialog said "נשלח באימייל ל-…", and an `.eml` with the right recipient, subject and `/upload/…` link was written (deleted after).
  WhatsApp: the API returned the message as `handed_to_office`, but the popup was blocked, which confirms brief 004 item 1.
- Found in the API (Claude's side, not fixed yet): on SQLite, times come back without a time zone (`2026-11-20T11:14:10`), so the
  screens show UTC, 2 hours early. This hits every screen, not just reminders (the dashboard too).
- Note: an intake request on a case with no missing documents stops reminders at once ("הלקוח השלים"). That is by design.
- The test messages stay in the demo case's history.
- Questions: none

## 2026-11-20 13:30 · claude · brief 003 review · done → brief 004 opened for Cursor
- Read Cursor's diff (client-outreach.tsx, case-workspace.tsx, dashboard.tsx, lib/api.ts): the types match the API schema, the Hebrew labels
  match the brief, and the API's `detail` reaches the screen as is.
- Checks: `npx tsc --noEmit -p apps/web` passed; `tests/test_outreach.py` 16 passed; API restarted on port 8000.
- Found: WhatsApp `window.open` comes after an await and can be blocked (Safari), with no link to fall back on; the dialog can send twice
  and break the link the client just got; reminder buttons are active before anything was sent; on the dashboard, a failed refresh shows as a failed send.
  All four are in brief 004.
- Not done: a signed-in click through the screen. Creating a temporary login was refused by the permission check; waiting on the user.
- Questions: none

## 2026-11-20 13:08 · cursor · brief 003 · done
- The case screen has "שליחה ללקוח" (intake or signing, email or WhatsApp, reminders) and a "סטטוס תזכורות" block. The dashboard shows "תזכורות לשליחה בוואטסאפ (N)" when `GET /outreach/due` returns rows; each row reminds and opens `whatsapp_url`. API `detail` is shown as returned. WhatsApp uses `window.open` in the click handler after the POST.
- Files: apps/web/components/client-outreach.tsx, apps/web/components/case-workspace.tsx, apps/web/components/dashboard.tsx, apps/web/lib/api.ts
- Checks: `npx tsc --noEmit -p apps/web` passed; `npm run build -w web` passed; port 3000 restarted with `next start -p 3000` and `/cases` redirects to login. Port 8000 was not touched.
- Not done: no signed-in click through the dialog or the dashboard card, so no `.eml` was written and WhatsApp was not opened. The API suite was not run. Nothing was committed.
- Questions: none

## 2026-11-20 00:30 · claude · client messages API · done → brief 003 opened for Cursor
- Send a fresh intake or signing link by email (sent now) or WhatsApp (a wa.me link the office opens). Reminders after 2 and 5 days,
  09:00–20:00 Israel time, never Saturday; they stop by themselves when the client finishes, the case is signed, or the link is
  replaced or expires. Email reminders go out from a loop in the API (claimed per row, so two processes never double-send);
  WhatsApp reminders wait in `GET /outreach/due`. Cap: 10 messages per case per day. The raw link token for reminders is sealed
  with the server key (`mfa.key` / `MFA_SECRET_KEY`), never stored in clear.
- Files: apps/api/app/{domain/outreach.py, models/outreach.py, schemas/outreach.py, services/outreach_service.py,
  services/email_sender.py, api/routes/outreach.py} (new); config.py, compat.py (creates the two new tables), main.py, router.py,
  enums.py, workers/runner.py; tests/test_outreach.py (new, 16), tests/test_tenancy.py (new routes in the 404 list);
  apps/web/app/api/office/[...path]/route.ts (`outreach/due` allowed); .env.example.
- Checks: full suite 424 passed + the tenancy list fix (33 passed in the affected files); tsc passed; proxy test passed; API restarted, tables created.
- Not done: SMS (needs a provider account) and automatic WhatsApp (needs Meta's business API). Alembic has no migration for
  this or for the recent intake/MFA tables; the schema is created by `compat.py`.
- Questions: none

## 2026-11-19 23:55 · claude · embedding model · done
- The label memory now embeds with `gemini-embedding-001` at 768 dimensions (`EMBEDDING_MODEL` default, `.env`, `.env.example`).
  Each model and size gets its own Qdrant collection (`docket_labels__gemini_embedding_001_768`), so old vectors are never
  searched with new ones. The old `docket_labels` collection, if one exists, is no longer read.
- Files: apps/api/app/core/config.py, apps/api/app/services/gemini_client.py, apps/api/app/services/learning_store.py,
  apps/api/tests/test_embeddings.py (new), apps/api/tests/test_tenancy.py (stub settings), .env.example
- Checks: one live call returned a 768-value vector; full suite 408 passed + the one fixed tenancy test; API on port 8000 restarted.
- Questions: none

## 2026-11-19 23:25 · claude · brief 002 live check · done
- Clicked "תיק לדוגמה" on port 3000 against the API on port 8000, signed in with a temporary login (now removed).
  The case opened with all three files in their drawers, nothing to review, 9 of 10 details filled; only the phone is left.
- Found on the way (fixed 23:55, see the entry above): Gemini returns 404 for `EMBEDDING_MODEL=text-embedding-004` (retired), so label memory
  (Qdrant few-shot) is not stored. Classification itself still works.
- Questions: none

## 2026-11-19 23:20 · claude · brief 002 review · done
- Reviewed brief 002: the demo button uploads each sample with its drawer type, as the API test pins. No open briefs.
- Checks: `npx tsc --noEmit -p apps/web` passed; port 3000 serves `/how-it-works` with the security headers, and `/` redirects to login when signed out.
- Not yet done: a click on the button against a running API (port 8000) with a signed-in office. Nothing is committed.
- Questions: none

## 2026-11-19 23:13 · cursor · brief 002 · done
- The demo button now uploads each sample PDF on its own with its drawer type (`id_copy`, `proof_of_address`, `bank_confirmation`) and no longer classifies from `gap.unrecognized`. Case name, client name, progress label, and Hebrew error are unchanged.
- Files: apps/web/components/dashboard.tsx
- Checks: `npx tsc --noEmit -p apps/web` passed; `npm run build -w web` passed; port 3000 restarted with `next start -p 3000`. Port 8000 was not touched.
- Questions: none

## 2026-11-19 22:20 · claude · brief 001 review · progress
- Reviewed Cursor's brief 001. Links on login and the office bar: good. Port 3000 serves `/how-it-works`, the sample PDFs and the new security headers.
- One bug in the demo button: on a real server the files are still in `gap.in_progress` when the button looks for `unrecognized`, so nothing is classified when there is no AI. Opened brief 002 with the fix.
- Added an API test for the demo sequence (`test_the_dashboard_demo_case_fills_the_form_with_no_ai`).
- Checks: `tests/test_demo_documents.py` 4 passed, `npx tsc --noEmit -p apps/web` passed.
- Questions: none

## 2026-11-19 22:01 · cursor · brief 001 · done
- Login and the office bar link to `/how-it-works`. The dashboard has a "תיק לדוגמה" button that opens a Form 101 demo case, loads the blank form, uploads the three sample PDFs, and classifies any that stay unrecognized. Rebuilt the web app and started it on port 3000.
- Files: apps/web/app/login/page.tsx, apps/web/components/login-form.tsx, apps/web/components/OfficeTopNav.tsx, apps/web/components/dashboard.tsx
- Checks: `npx tsc --noEmit -p apps/web` passed; `npm run build -w web` passed; `next start -p 3000` is serving. The login link opens `/how-it-works`. Port 8000 was not running and was left untouched, so the demo button was not clicked through a signed-in case.
- Questions: none

## 2026-11-19 21:55 · claude · brief 001 · progress
- Opened brief 001 for Cursor: links to `/how-it-works`, a "תיק לדוגמה" button on the dashboard, rebuild of port 3000.
- Already done by Claude, uncommitted: per-address rate limiting and login lockout per address (`apps/api`), security headers
  (`apps/web/next.config.ts`), visitor address forwarded by the login, intake and verify proxies, public page `/how-it-works`,
  three sample PDFs in `apps/web/public/demo`.
- Checks: `pytest -o addopts=""` 401 passed (+3 sample-file tests), `npx tsc --noEmit -p apps/web` passed, `/how-it-works` and headers checked on a preview server (port 3100, now stopped).
- Questions: none

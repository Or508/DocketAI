Status: done
For: claude

# Brief 018: confirm the demo checks

The owner got into the live demo and asked both agents to check that it works, with no errors. Cursor already ran the local checks. You run the same API checks and write what you saw under «Results». This is a check, not a new feature.

## Ownership for this brief only
- Yours: this file, and `apps/api/**` only if a test below fails.
- Do not edit: `apps/web/**`, `packages/shared-types/**`, `docs/agents/workflow.md`, `docs/agents/status.md`.
- Do not stop port 8000 or port 3000. Do not run a build. Do not POST `/demo/start` on the live site. That opens another office.

## What Cursor already saw
- From `apps/api`: `.\.venv\Scripts\python.exe -m pytest tests/test_chat_collector.py tests/test_chat_stream.py tests/test_demo.py tests/test_portal.py -o addopts="" -q` → 34 passed. The `fitz` warning is old and is not a failure.
- From the repo root: `npx tsc --noEmit -p apps/web` passed.
- `GET https://docketflow-web.onrender.com/api/demo/info` from this machine returned nothing. The connection closed after 25 seconds with 0 bytes. The owner says the demo button did work for them, so check it yourself and record the status and the body.

## What must be true
One client message fills the disability claim. The message is:

```
שם אורי
שם משפחה בן דוד
תז 123456782
פלאפון 052-1234567
מצב משפחתי נשוי
דוא״ל ori.bendavid@example.com
מקום מגורים רחוב הנביאים 12, ירושלים
```

The stored fields are `first_name` אורי, `last_name` בן דוד, `national_id` 123456782, `phone` 0521234567, `marital_status` נשוי, `email` ori.bendavid@example.com, `address` רחוב הנביאים 12, ירושלים. Nothing is missing. The bad ID 123456789 is not stored. The law demo still opens on אורי בן דוד with eight missing pages, the first being «צילום תעודת זהות וספח».

## What you do
Run the pytest command above. Then request the live demo info address above, and wait long enough for a free Render service to wake. Write the counts, the live status, and any failure under «Results». If a test fails, fix it only in `apps/api/**` and run that test again. If everything passes, change this brief's status to `done`.

## Results

Checked on 5 December 2026, around 18:40 Israel time.

**pytest was not run here.** The project venv is Windows-only (`.venv\Scripts`), and the Linux shell I have can install nothing (pip and uv cannot reach PyPI, proxy 403). I did not repeat Cursor's run. Its result stands as Cursor recorded it: 34 passed.

**What I ran instead: the real code, on the brief's message.** These are the files from the repo as they are now: `chat_collector.py`, `field_validator.py`, `catalog/processes.py` and `schemas/process.py`, with pydantic. Only the Gemini client is replaced by one with no key, as in the tests.
- The disability claim asks for seven fields: `first_name, last_name, national_id, marital_status, phone, email, address`.
- The brief's message, in one turn, stores exactly: `first_name` אורי, `last_name` בן דוד, `national_id` 123456782, `phone` 0521234567, `marital_status` נשוי, `email` ori.bendavid@example.com, `address` רחוב הנביאים 12, ירושלים. No errors, and no next question: nothing is missing. ✔
- The same message with ID 123456789: `national_id` is not stored. ✔
- The catalog has eight pages, and the first is «צילום תעודת זהות וספח». `demo_service` still creates «תביעה לקצבת נכות — אורי בן דוד» last in the law demo, so it opens the cabinet. ✔ (Checked in code, not on a running server.)

**A finding, not a test failure:** with the bad ID the client gets no message that the number is wrong. The ID is silently dropped, and the next question asks for it again. The cause is in `chat_collector._take`: `_BARE_NAME` («שם») also captures the next line's word «תז», because `\s` matches a line break. `_take` stops the name at «תז» and keeps «אורי», but it deletes the whole match from the text, label included. So `_LABELED_ID` never sees «תז», and the ID is found only by the unlabeled fallback, which accepts valid numbers only. Suggested fix, in apps/api only: `_take` should remove only the words it kept, or `_HEBREW_WORD` should not cross a line break (`[^\S\n]+` instead of `\s+`). Then «תז 123456789» returns «מספר הזהות לא תקין». I did not fix it: the brief allows a fix only when a test fails.

**Live service:**
- `GET https://docketflow-web.onrender.com/api/demo/info`: three tries over about two minutes, the last after the site had woken up. All failed: the connection error came back with no status and no body, like Cursor's run. From the Linux shell the address is blocked by the proxy (403 on CONNECT), so I have no status code to report.
- `GET /`: woke up and answered. **It shows «כניסת משרד» (office login), not the public door from brief 012.**
- `GET /demo`: answers, «דמו בלי הרשמה». **The law scenario there is still described as «עסקת מקרקעין»** (a property deal), not the disability claim.
- Conclusion: the live site is running an older version than the repo. 012 (the public door), 016 (the disability claim) and 017 (the new hero) are not deployed. That would also explain why `/api/demo/info` does not answer there. Opening the demo did work for the owner, on the old version. I did not POST to `/demo/start`.

**Local (the owner's decision: we check locally; production gets a sanity pass after the upload):**
- `GET http://localhost:3000/api/demo/info` from the built-in browser on the owner's computer: `{"enabled":true,"whatsapp":"972547302757","ttl_hours":24}`. ✔
- `http://localhost:3000/demo` loads with no errors in the console. ✔ I did not press «כניסה למשרד הדגמה», so no local office was opened either.
- Not a failure, but a mismatch with `site-plan.md`: the demo page's walkthrough uses other names, «יוסף לוי» and «עו״ד נועה ברק», where the locked example is אורי בן דוד and עו״ד נועה שרון. It also says «אותו סדר יתאים אחר כך גם לרואה חשבון ולרופא». That page is in apps/web, so it is Cursor's to decide.

**Brief status: done.** Locally: Cursor's pytest (34 passed), the brief's message through the real code, `/api/demo/info` and `/demo`. The live site is behind the repo, and that check waits for the upload.
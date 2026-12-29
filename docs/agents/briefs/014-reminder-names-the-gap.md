Status: done
For: claude

# Brief 014: the reminder names what is missing

Read the sections «גבול המוצר» and «הסבב הבא» in `docs/agents/site-plan.md`. Do only this brief. The public site is done. Do not reopen briefs 012 or 013.

## Ownership for this brief only
- Yours: `apps/api/**`, and the tests you already have under `apps/api/tests/`.
- Do not edit: `apps/web/**`, `docs/agents/site-plan.md`, `docs/agents/workflow.md`.
- Do not stop whatever is listening on port 8000. The owner is using it for the demo. Run pytest only; do not start a second server.

## What is already true
Reminders already go out on day 2 and day 5, only between 09:00 and 20:00 Israel time, never on Saturday, with a daily cap. They already stop when nothing is missing, when the case is signed, or when the link is closed. Email is sent by the loop. WhatsApp is a `wa.me` link the office sends by hand (`handed_to_office`). Do not change that schedule, and do not add a WhatsApp Business API, SMS, a website form, or another profession.

`wording()` in `app/domain/outreach.py` still says «עדיין חסרים כמה מסמכים» for an intake reminder. `_stop_reason` already knows the gap (`gap.missing`, each item has `label_he` or `label`). `_advance` sets `stopped_reason = "schedule_done"` and tells nobody.

## What changes
1. An intake reminder names the missing items. Pass those labels into `wording()`. One item: «חסר רק {השם}». More than one: «עדיין חסרים: {שמות}». Use `label_he` when it is set, otherwise `label`. At most three names, then «ועוד» if there are more. The link stays in the message. If there is no label to name, keep the current sentence. Signing reminders stay as they are: the form is waiting for a signature.
2. The same text is what the office gets inside the manual `wa.me` link. Do not send WhatsApp yourself.
3. When `_advance` sets `schedule_done`, write one `CaseNote` on that case. Body, in Hebrew: «{שם הלקוח} לא הגיב אחרי התזכורות. עדיין חסר: {השמות}. כדאי להתקשר.» If there is no client name, start with «הלקוח». `author_email` is the literal `reminders@docflow`. Write it once, on the transition. A later pass must not add a second note. Do not write it when the reason is `done`, `case_signed`, `link_closed`, `link_replaced`, or `turned_off`. Do not write it for a WhatsApp reminder the office has not sent: `schedule_done` already means the scheduled reminders were handed or mailed.
4. Do not add a task list, a new table, or a new audit action. The note already shows on the case.

## Checks
From `apps/api`, with the project venv:

`.\.venv\Scripts\python.exe -m pytest tests/test_outreach.py -o addopts="" -q`

Cover two cases in that file: an intake reminder contains the missing label, and exhausting the schedule writes exactly one note.

## Done
Set this brief to `done`, add a status entry, and stop. Do not start a brief for Cursor.

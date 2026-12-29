Status: done
For: claude

# Brief 016: the law demo chases a real disability claim

The owner asked for this. It is one document list inside the existing law demo, not a new profession and not a marketing switcher. Read «גבול המוצר» in `docs/agents/site-plan.md` and stay inside it: no accounting, no court filing, no cannabis process.

## Ownership for this brief only
- Yours: `apps/api/**` and `apps/api/tests/**`.
- Do not edit: `apps/web/**`, `packages/shared-types/**`, `docs/agents/site-plan.md`, `docs/agents/workflow.md`.
- Do not stop whatever is listening on port 8000. Run pytest only.
- Do not copy, redraw, or ship form בל/7801. The National Insurance form stays theirs. We only name the pages a client has to hand in.

## What the visitor must see
The law demo (`scenario: "law"`) keeps its current cases. Add one case at the top of that list, so it is the first file in the cabinet:

- Case name: «תביעה לקצבת נכות — אורי בן דוד»
- Client: אורי בן דוד
- Process key: `disability_claim`
- Not ready for signing. Do not upload the sample PDFs into it. Every required page starts missing, so the case, the reminder, and the client link all say the same Hebrew names.

Opening the client link on this case must put the first missing page on `missing_pages`, with the Hebrew label below. The chat already asks «חסר לנו {label}». Do not write that sentence yourself.

## The pages
Source: the official form בל/7801, תביעה לקצבת נכות כללית, on btl.gov.il. `reading` stays off. `label_he` is what the client and the reminder see. Use these, in this order, all required:

| type_key | label_he |
|---|---|
| `id_copy` | צילום תעודת זהות וספח |
| `medical_summary` | סיכומי מחלה |
| `specialist_opinion` | חוות דעת רופא מומחה |
| `discharge_letter` | מכתב שחרור מאשפוז |
| `payslips` | 15 תלושי שכר אחרונים |
| `sick_pay` | אישור דמי מחלה |
| `other_income` | אישור הכנסה שלא מעבודה |
| `power_of_attorney` | ייפוי כוח |

Reuse `id_copy` only if that key already means a government ID. If it is tied to another form's reader, use a new key `claimant_id` with the same Hebrew label. Do not turn reading on.

If a process cannot exist without a template file, add a one-page office cover that says only «מסמכים לתביעת נכות» and the client's name. It is not form 7801 and it does not look like one.

Also ask the client for three details, empty on this case, so the link shows both a missing detail and the missing pages: שם מלא, מספר זהות, טלפון נייד. Hebrew labels. No other fields.

## Checks
From `apps/api`, if you can:

`.\.venv\Scripts\python.exe -m pytest tests/test_demo.py tests/test_portal.py -o addopts="" -q`

One test: starting the law demo creates «תביעה לקצבת נכות — אורי בן דוד», and its gap lists «סיכומי מחלה» and «15 תלושי שכר אחרונים».

## Done
Set this brief to `done`, add a status entry, and stop. Do not open a brief for Cursor.

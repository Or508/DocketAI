Status: done
For: claude

# Brief 015: the client link lists the missing pages

Read «הסבב הבא» in `docs/agents/site-plan.md`. Do only this brief. Do not reopen 014.

## Ownership for this brief only
- Yours: `apps/api/**`, `packages/shared-types/src/index.ts`, and the tests under `apps/api/tests/`.
- Do not edit: `apps/web/**`, `docs/agents/site-plan.md`, `docs/agents/workflow.md`.
- Do not stop whatever is listening on port 8000. Run pytest only.

## Why
An intake reminder already names the missing pages from `gap.missing`. `PortalView` does not. The client chat can ask for a missing field, and it cannot ask for a missing page, because the link never says which page is missing. The screen must not invent that list.

## What changes
`portal_service.view` already calls `self.cases._gap(case)`. Add `missing_pages` to `PortalView` and to the same interface in `packages/shared-types/src/index.ts`.

Each item is `{ "type_key": str, "label": str }`. `label` is `label_he` when it is set, otherwise `label`. The same words the reminder uses. Only pages still missing. An empty list when nothing is missing. Existing clients keep working: the field defaults to an empty list.

Do not change when the link is ready to sign, which fields are asked, or the reminder text. Do not add an upload route. Do not write the chat sentence. Cursor will show the page in the chat after this field exists.

## Checks
From `apps/api`, with the project venv, if you can:

`.\.venv\Scripts\python.exe -m pytest tests/test_portal.py -o addopts="" -q`

Add one test: a case with a missing page returns that page's Hebrew label on `missing_pages`, and a case with nothing missing returns an empty list.

## Done
Set this brief to `done`, add a status entry, and stop. Do not open a brief for Cursor.

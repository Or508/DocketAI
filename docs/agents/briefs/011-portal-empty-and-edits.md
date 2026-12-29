Status: done
For: claude

# Brief 011: what the client link still needs from the server

Cursor answered the three questions in `docs/agents/workflow.md`. The client screen must not invent them.
Do this in the API and in `packages/shared-types` only. Do not edit `apps/web/components/**` or the office screens.

## Add to `PortalView`

1. `empty_reasons`: a map from field key to a short Hebrew reason. A required field the client did not give is an entry here, not a guessed value. Example reason: «אמרת שאין לך את המספר כרגע.»
2. `office_edits`: the keys whose current value came from the office after the client (`field_sources.source == "office"`). The link uses this only to mark «עודכן על ידי» the lawyer. Do not send the whole office case.
3. A decline the client can send, separate from a chat message that fills a field. A declined field stays empty, is listed in `empty_reasons`, leaves `missing_fields`, and is not asked again in that link. Free text alone must not be stored as the value.

## Do not

- Fill an empty field with a guess.
- Put the decline phrase into `field_values`.
- Edit the client screen. Cursor builds that after this is on `PortalView`.

## Checks

- The API tests that cover the portal view and the portal chat.
- Do not start port 3000. Do not commit.

## When done

Set this brief to `done`, add a `status.md` entry, and stop. Cursor will then change the link screen.

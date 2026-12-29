Status: done
For: claude

# Brief 013: the example page matches the door

Read `docs/agents/site-plan.md`. Cursor is building the public page at `/` in brief 012. You make `/how-it-works` the same story. Do not edit his files.

## Ownership for this brief only
- Yours: `apps/web/app/how-it-works/**`.
- Do not edit: `apps/web/app/page.tsx`, `apps/web/components/**`, `apps/web/middleware.ts`, `apps/api/**`, `apps/web/app/api/**`.
- Do not open port 8000 and do not open port 3000.

## What changes
The public name is DocFlow. In this folder, replace the visible name DocketFlow with DocFlow, including the page title and description.

Keep the one example only: משרד «שרון ושות׳», עו״ד נועה שרון, אורי בן דוד, ייפוי כוח. Do not add a dentist, an accountant, or any other profession.

At the top of the screen, one line and one button so a visitor who came from `/` recognizes the page: «הדוגמה מאחורי דף הבית» and «נסו את הדמו» linking to `/demo`. Keep the five office steps you already wrote. Do not restyle the page into the marketing layout; Cursor owns that look.

Do not add competitor names, prices, a calculator, or security claims.

## Checks
- `npx tsc --noEmit -p apps/web` from the repo root.
- The page still renders the lawyer example only, and the title says DocFlow.

## Done
Set this brief to `done`, add a status entry, and stop. Do not edit brief 012.

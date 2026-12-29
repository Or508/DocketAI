Status: done
For: cursor

# Brief 019: the demo walkthrough uses the one example

The owner looked at `/demo` locally. The walkthrough there tells a different story from the rest of the site. Read «גבול המוצר» in `docs/agents/site-plan.md`. Do only this brief. Claude is working on brief 020 in `apps/api` at the same time; do not touch it.

## Ownership for this brief only
- Yours: `apps/web/components/lawyer-guide.tsx`, and `apps/web/app/demo/page.tsx` only if it holds the same names.
- Do not edit: `apps/api/**`, `packages/shared-types/**`, `apps/web/components/marketing/**`, `apps/web/app/how-it-works/**`, `docs/agents/site-plan.md`.
- Do not stop port 8000 or port 3000. Do not run a build. Do not press «כניסה למשרד הדגמה» (that opens a demo office).

## What is wrong now
`lawyer-guide.tsx` uses «יוסף לוי» (the client) and «עו״ד נועה ברק» (the lawyer), about ten times (lines 36, 38, 47, 52, 80, 83, 186, 211, 237 and 275 as of 5 December). Everywhere else, the home page, `/how-it-works` and the demo cabinet, the example is the office «שרון ושות׳», the lawyer «עו״ד נועה שרון» and the client «אורי בן דוד». Line 84 also says «אותו סדר יתאים אחר כך גם לרואה חשבון ולרופא», which names other professions. The locked boundary says one example, and no second profession before a pilot runs.

## What changes
1. Every «יוסף לוי» becomes «אורי בן דוד». Every bare «יוסף» addressed to the client becomes «אורי», for example «שלום אורי», «אורי חתם מרחוק». In the heading on line 80, «ליוסף לוי» becomes «לאורי בן דוד».
2. Every «עו״ד נועה ברק» becomes «עו״ד נועה שרון».
3. Delete the sentence «אותו סדר יתאים אחר כך גם לרואה חשבון ולרופא.» Keep «עכשיו רואים רק את הדרך הזו.» only if it still reads well alone. Otherwise delete it too.
4. Where the office is named, it is «שרון ושות׳».
5. Nothing else: no new step, no restyle, no new copy. Watch Hebrew grammar where a name changes: «אורי» is masculine, like «יוסף», so the verbs stay as they are.

## Checks
- `grep -rn "יוסף\|נועה ברק\|לרואה חשבון ולרופא" apps/web/components apps/web/app` returns nothing.
- `npx tsc --noEmit -p apps/web` passes.
- `http://localhost:3000/demo` shows «אורי בן דוד» in the heading, and the console has no errors.

## Done
Set this brief to `done`, add a status entry with the grep output and the tsc result, and stop. Claude will review the page and the diff after you finish.

Status: done
For: cursor

# Brief 012: the public door

Read `docs/agents/site-plan.md`. Build only the public page. Do not edit paths under "do not edit".

## Ownership for this brief only
- Yours: `apps/web/app/page.tsx`, `apps/web/components/marketing/**`, `apps/web/middleware.ts`.
- Do not edit: `apps/api/**`, `apps/web/app/how-it-works/**`, `apps/web/app/api/**`, `apps/web/app/office/**`, `apps/web/app/cases/**`. In `middleware.ts` change only the matcher, as written below.
- Port 8000 stays Claude's. Do not start a server on 3000 if one is already running; the check is `npx tsc --noEmit -p apps/web` from the repo root.

## What changes
`/` is a public marketing page. Remove `"/"` from the `matcher` in `middleware.ts` and leave `"/office"`, `"/cases"` and `"/cases/:path*"` protected. `/cases` stays the office. Do not move the dashboard.

Replace `apps/web/app/page.tsx` so it renders the marketing page, with Hebrew RTL, mobile first. Load Heebo and Frank Ruhl Libre on this page only, not on the office layout. Colors: warm cream background `#f6f1e8`, ink text `#1c2b3a`, one emerald `#0f7a5a` for the primary button and for a completed row. Waiting is amber `#a15c07`. Not-yet is `#8a8175`.

Five regions, in this order. Copy is fixed; do not rewrite it.

1. Nav: wordmark «DocFlow». Links: «איך זה עובד» → `/how-it-works`, «כניסה» → `/login`, button «נסו את הדמו» → `/demo`.
2. Hero. Heading: «די לרדוף אחרי הלקוח בוואטסאפ.» Sub: «שולחים קישור אחד. הלקוח משלים מה שחסר וחותם. המשרד מקבל תיק מלא.» Buttons: «נסו את הדמו» → `/demo`, and «דברו איתנו בוואטסאפ» → `https://wa.me/972547302757?text=` plus this encoded text: `היי, ראיתי את DocFlow ואשמח לפיילוט`. Beside the text, a phone drawn in code (not an image): a WhatsApp line from «שרון ושות׳» saying «אורי, חסרים כמה דברים לייפוי הכוח. הקישור כאן.», then three rows that fill in with a short CSS animation: «ספח תעודת זהות» completed, «ייפוי הכוח» completed, «מספר פוליסה» waiting. One line under them: «תזכורת נשלחה אוטומטית». Respect `prefers-reduced-motion` by showing the final state with no animation.
3. Before / after. Left in RTL reading order is the messy side, title «היום»: three short bubbles, «שלחת כבר את הספח?», «אפשר שוב את מספר הפוליסה?», «חתמת?». Right side, title «עם DocFlow»: «אורי בן דוד · ייפוי כוח», the same three rows with the same statuses.
4. Steps, titled «איך זה עובד», four only: «מגדירים מה חסר בתיק», «שולחים קישור בוואטסאפ», «הלקוח עונה, מעלה וחותם», «המשרד מקבל תיק מלא». Link under them: «לראות את הדוגמה» → `/how-it-works`.
5. Close and footer. Heading: «הצטרפו לפיילוט». Line: «אין עדיין רשימת לקוחות. המשרדים הראשונים נכנסים איתנו.» Button: same WhatsApp link, label «לדבר עם אור». Quiet line: «בוואטסאפ נשלח רק קישור. הקבצים נשמרים באיחוד האירופי.» Footer links: `/privacy`, `/terms`, `/accessibility`, `/demo`, `/login`.

No profession switcher, no calculator, no testimonials, no prices, no competitor names, no «SOC 2», no «מתחבר לעודכנית».

## Checks
- `npx tsc --noEmit -p apps/web` passes.
- In the browser, on `/`: the heading is visible, «נסו את הדמו» opens `/demo`, «כניסה» opens `/login`, and the WhatsApp link points at `wa.me/972547302757`. Logged out, `/cases` still redirects to `/login`. Desktop and a narrow viewport.

## Done
Set this brief to `done`, add a status entry, and stop. Do not start brief 013.

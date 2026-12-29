Status: done
For: claude

# Brief 021: check the legal wording, do not fill the blanks

The owner is not deploying yet. The privacy, terms and accessibility pages stay drafts until the operator details are real and a lawyer has read them. Cursor already edited the pages. This brief is a wording check.

## Ownership for this brief only
- Yours: this file. Write notes under «Notes».
- Read, do not edit: `apps/web/app/(legal)/**`, `apps/web/app/verify/public-brand.tsx`, `apps/web/components/OfficeTopNav.tsx`.
- Do not edit `apps/web/**` or `apps/api/**` in this round. The owner will send the operator details next, and then the blanks get filled.
- Do not stop port 8000 or port 3000. Do not deploy.

## What Cursor changed
- The public name on these pages, on the public header, and in the office nav is DocFlow.
- Privacy now says production has no AI key, so a document is not sent to Anthropic or Google. The sentence that claimed the vendors do not train on the data was removed.
- Retention no longer says [30] days or [14] backup days. A file stays until the office deletes it. A demo office is deleted after one day. There is no promise of a backup-deletion date.
- Render (Frankfurt), Cloudflare R2 (EU) and Resend were already named. They stayed.
- The draft banner stays. Operator name, registration, address, privacy email, accessibility contact and court are still `[...]`. Price, liability and the [14]-day notice in the terms are still for a lawyer.

## What to check
Read the three pages. If a sentence claims something the product does not do, quote it and write a replacement. Do not invent a company number, an address, a price, a liability cap, or an accessibility level. Do not remove the draft banner.

## Notes

Checked on 5 December 2026 against the code in the repo. Each sentence is quoted as it stands, with what the product actually does and a replacement. I did not fill in any operator details, and the draft banner stays.

### Wrong today: must be fixed before a deploy

1. **Privacy, «איך אנחנו שומרים על המידע»:** «אנחנו שומרים רק טביעת אצבע של הקישור, לא את הקישור עצמו.»
   Not true. When the office sends a link from the system with reminders, `outreach_service` keeps the link itself, encrypted (`token_sealed = seal_secret(...)`), so the reminder can resend the same link.
   Replacement: «במאגר נשמרת טביעת אצבע של הקישור. כשהמשרד שולח קישור מהמערכת עם תזכורות, הקישור עצמו נשמר גם בצורה מוצפנת, כדי שהתזכורת תשלח את אותו קישור.»

2. **Terms, «זמינות וגיבויים»:** «אנחנו עושים מאמץ שהשירות יהיה זמין ושהמידע יגובה כל יום»
   Not true today. In `render.yaml` the database is `plan: free`. Render makes no backups of a free database, and a free database expires 30 days after it is created and is deleted 14 days after that (render.com/docs/free, render.com/docs/postgresql-backups).
   Replacement, until the database is paid: «אנחנו עושים מאמץ שהשירות יהיה זמין, אבל לא מתחייבים לזמינות רצופה. על תחזוקה מתוכננת נודיע מראש, ועל תקלה משמעותית נעדכן בהקדם.»
   **This is also a deploy blocker, not only wording.** With a free database, the privacy sentence «המידע נשמר כל עוד התיק קיים» is not true either: the whole database is deleted after 30 + 14 days. Before real client data: a paid Render Postgres plan. Only after that may «גיבוי יומי» come back, and in the exact form the plan provides.

3. **Accessibility, «מה עוד לא נגיש»:** «…שיתאם דרך חתימה אחרת. [בפיתוח: חתימה בהקלדת השם.]»
   Out of date. `signing-modal.tsx` already offers «או כתבו את השם» in place of drawing.
   Replacement for the item: «החתימה נעשית בציור באצבע או בעכבר, או בהקלדת השם. מי שמתקשה בשתי הדרכים יכול לפנות למשרד ששלח את הקישור.» Better still, this can move to «מה כבר נעשה» as «אפשר לחתום גם בהקלדת השם, בלי לצייר.»

4. **Terms, «קריאה אוטומטית ותוכן»:** «הקריאה האוטומטית (AI) מציעה סוג מסמך ופרטים למילוי, והיא עלולה לטעות.»
   It describes AI as running, while the privacy page says production has no AI key. The two pages contradict each other.
   Replacement: «בפריסה הנוכחית אין קריאה אוטומטית (AI). אם תופעל בעתיד, היא תציע סוג מסמך ופרטים למילוי, והיא עלולה לטעות. ההצעות לא יתקבלו לבד: עובד במשרד יאשר אותן, והמשרד יבדוק את הטופס לפני חתימה.» The next sentence, «השירות אינו נותן ייעוץ משפטי…», stays.

### Missing: true, but not written

5. **Privacy, «קריאה אוטומטית של מסמכים (AI)», the future paragraph:** if a key is set, documents are not the only thing that goes to the model. The client's chat messages go too: `ChatCollector` uses the model to read details and to write the reply, unless the office turned AI off (`ai_policy`).
   Add: «…טקסט של מסמך, ולפעמים תמונה של עמוד, וגם ההודעות שהלקוח כותב בצ׳אט, יישלחו לספק ה-AI…».
   Note for the owner: **the local `.env` has a Gemini key.** Locally, real client details typed into the chat do go to Google. Do not use the local setup with real data.

6. **Privacy: WhatsApp is not mentioned at all,** yet it is the main channel. Add under «איפה המידע נשמר»: «קישור שהמשרד שולח בוואטסאפ נשלח מהמכשיר של המשרד, דרך וואטסאפ, כמו כל הודעה שהמשרד שולח. DocFlow לא שולחת הודעות וואטסאפ בעצמה, ולא מעבירה מידע ל-Meta.» This matches the code: `wa.me`, opened on the office's device.

7. **Privacy, «עוגיות ואחסון בדפדפן»:** «הגדרות תצוגה של המשרד נשמרות בדפדפן עצמו.»
   Incomplete. `signer-link-card.tsx` also keeps the last client link the office created in `sessionStorage`.
   Replacement: «בדפדפן של עובד המשרד נשמרות הגדרות תצוגה, ועד שהלשונית נסגרת, גם הקישור האחרון שנוצר ללקוח.»

8. **Terms, «סיום השימוש»:** «ולבקש ייצוא של המידע שלו»
   There is no full export in the product. Only the audit log and the analytics export as CSV, plus downloading signed documents. As a request handled by hand, the sentence can stay, but it promises manual work.
   A more precise version: «המשרד יכול להוריד את המסמכים החתומים ואת יומן הפעולות, ולבקש מאיתנו ייצוא של שאר המידע.»

### Cannot be verified from code: check before deploy

9. **«Resend: שליחת מיילים… מאירלנד.»** A Resend domain's region is set in the Resend dashboard, not in the code. If the region there is not eu-west-1 (Ireland), the word «מאירלנד» has to change.
10. **«Cloudflare R2: … באחסון שמוגבל לאיחוד האירופי.»** Backed by `docs/deploy/render.md`, which says to create the bucket in the EU jurisdiction. It holds only if the live `S3_ENDPOINT_URL` has `.eu.r2.cloudflarestorage.com`.
11. **Accessibility:** «עמודי ההעלאה והחתימה נבדקו ברוחב של טלפון בהגדלה של 200%…», along with the claims about focus and on-screen announcements. They say «נבדקו», but no such check is recorded in the repo. Keep them only after the accessibility check that fills in «מצב ההתאמה» and its date, and record that check.

### Verified as true in code
Argon2 for passwords (`auth_service`). The two-step secret is encrypted (`security_service.seal_secret`). An employee whose account is turned off is signed out at once (`team_service` revokes `UserSession`). For a signing link and an upload link, only the token's fingerprint is stored. SHA-256 and the verify page. IP and browser are recorded at signing (`portal_service`, `certificate`). One login cookie only (`OFFICE_COOKIE`), and no analytics scripts. Render in Frankfurt. A demo office is deleted after 24 hours (`demo_ttl_hours`).

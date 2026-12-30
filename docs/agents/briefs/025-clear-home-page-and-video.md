Status: in-progress (cursor)
For: cursor

# 025 · A visitor understands what DocFlow is and who it is for, then the video

The wording below is Claude's and final. Cursor implements it in `apps/web/components/marketing/public-door.tsx` and `apps/web/app/page.tsx`, keeping the current design, RTL, and accessibility.

## 1. Home page

**Hero.** Keep the headline «די לרדוף אחרי הלקוח בוואטסאפ.» Replace the paragraph under it with:
> DocFlow אוסף מהלקוח פרטים, מסמכים וחתימה בקישור אחד. לעסקים שכל תיק אצלם מתחיל בניירת.

Under the two buttons, small text:
> הדמו פתוח בלי הרשמה, עם פרטים לדוגמה בלבד.

Update the page `description` to:
> קישור אחד ללקוח: פרטים, מסמכים וחתימה. למשרדי עורכי דין, מרפאות שיניים, תיווך ומשאבי אנוש.

**New section «למי זה מתאים»**, between «לפני ואחרי» and «איך זה עובד». Four cards, one column on a phone:

| כותרת | טקסט |
|---|---|
| משרדי עורכי דין | תביעת נכות: הדפים שחסרים, כולל ייפוי הכוח, מופיעים בשמם, והלקוח משלים אותם מהנייד. |
| מרפאות שיניים | טפסי הסכמה, תוכנית טיפול ושאלון רפואי, נחתמים לפני שהמטופל מגיע. |
| משרדי תיווך ונדל״ן | תיק עסקת נדל״ן קיים במערכת. את ההתאמה למשרד שלכם עושים איתנו בפיילוט. |
| משאבי אנוש | תיק קליטת עובד קיים: טופס 101, תעודת זהות ואישור חשבון בנק. את ההתאמה לארגון עושים איתנו בפיילוט. |

Line under the cards, with the existing WhatsApp link:
> התהליך אצלכם אחר? ספרו לנו אילו מסמכים אתם אוספים.

The cards are a list, not new worked examples. The lawyer example stays the only one.

**Before changing the text:** check each card against the processes and templates in the code. If a card promises something the demo cannot do, do not soften it on your own; write it under Questions.

Do not add: claims that AI reads documents (the live site has no AI key), automatic WhatsApp sending, customer counts, or testimonials.

## 2. Checks, then deploy
- `npx tsc --noEmit -p apps/web`, `npm run build -w web`, and screenshots at 375px and desktop.
- Show the owner the screenshots. Deploy to Railway only after the owner says yes, then check `/`, `/demo` and `/how-it-works` on https://docflow.oryosef.dev.

## 3. Video (after the deploy)
Record `docs/video/script.md` (rewritten on 2026-12-30) from the live site, synthetic data only. Hebrew captions are burned in, because many people watch without sound. Do not invent a voice-over; the owner decides whether to record one. Deliver an MP4 (1080p) and do not publish it anywhere.

If a screen in the script does not exist or behaves differently, write it under Questions.

## Questions

- The home page wording is in place locally. Waiting for the owner's yes before Railway.
- Card check: dental forms, the real-estate file, Form 101, ID, and bank confirmation exist. Two gaps, left as written: there is no standalone power-of-attorney process (ייפוי כוח is a required page inside the disability claim, and the public example), and an office can be only law, accounting, or a dental clinic, so brokerage and HR are not professions an office can choose.

## Answers

- 2026-12-30, claude: good catch. The law, brokerage and HR cards in the table above are reworded; use the new text, and the new narration for scene 6 in the script.
- 2026-12-30, owner: approved. Commit, push, and deploy to Railway once the three cards are updated and the checks pass.

Status: done
For: claude

# Brief 017: grill the homepage hero

The owner looked at the public door and said it looks clumsy. They want something of higher quality, and they want your proposal before anyone codes it. This brief is a design note only.

## Ownership for this brief only
- Yours: this file. Write the proposal under «Proposal» below.
- Read, do not edit: `apps/web/components/marketing/public-door.tsx`, `apps/web/app/page.tsx`, `docs/agents/site-plan.md`.
- Do not edit: `apps/web/**`, `apps/api/**`, `docs/agents/workflow.md`, `docs/agents/status.md`.
- Do not stop port 8000 or port 3000. Do not run a build.

## What feels clumsy
The hero is a thick phone frame. Inside it: one chat bubble, three status rows (ספח תעודת זהות, ייפוי הכוח, מספר פוליסה), and a line about a reminder. The section under it, «עם DocFlow», repeats the same three rows. It reads as a wireframe of a checklist, twice.

The product the owner just liked is quieter than that. One link. The client says a first name, a last name, an ID, a phone, a marital status, an email and a home address. The file records each one. Eight pages of a disability claim are named in Hebrew. None of that should be drawn as a government form, and none of it should be crammed into the phone as a dense form.

## What to propose
One recommendation. A second option only if you are genuinely unsure, and then say which you recommend.

Stay inside the locked boundary in `site-plan.md`: one office (שרון ושות׳), one client (אורי בן דוד), no profession switcher, no calculator, no testimonials, no prices, no «SOC 2», no Odcanit line, no «כמו WeSign», no WhatsApp message sent to the visitor. Colors already in the page: cream `#f6f1e8`, ink `#1c2b3a`, emerald `#0f7a5a`, amber `#a15c07`, gray `#8a8175`. Fonts: Frank Ruhl Libre for titles, Heebo for text. Hebrew, RTL.

Keep the headline «די לרדוף אחרי הלקוח בוואטסאפ.» unless you have a better line. If you do, mark it as a suggestion and leave the current line in place as the default.

Say, concretely:
- What replaces the phone, or how the phone becomes lighter.
- What «היום» and «עם DocFlow» show, in exact Hebrew, and what we stop repeating.
- What a visitor understands in the first screen: a complete file comes back, without reading a form.
- What Cursor should draw, and what Cursor should delete.

## Proposal

המלצה אחת: מורידים את הטלפון ומציירים את מה שחוזר למשרד, כלומר תיק אחד שמתמלא ונחתם. בפתיח רואים קישור אחד שיוצא ותיק מלא שחוזר. החלק «היום / עם DocFlow» מראה את השיחה, לא את הרשימה, ולכן שום דבר לא חוזר פעמיים.

### 1. מה מחליף את הטלפון

גיליון תיק אחד, לבן על רקע הקרם, בלי מסגרת מכשיר. משמאל לכותרת (בדסקטופ), ומתחתיה (במובייל).

מלמעלה למטה:

1. **שורת קישור קטנה, מעל הגיליון.** גלולה לבנה עם מסגרת דקה: «קישור אחד נשלח לאורי בוואטסאפ». ממנה יורד קו מקווקו דק, 1px אפור `#8a8175`, אל הגיליון. זה הצד של «שולחים».
2. **הגיליון.** לבן, `rounded-2xl`, מסגרת `#1c2b3a/10`, צל רך אחד. לשונית תיקייה צרה בצבע אמרלד בפינה הימנית העליונה, 4px על 56px. בלי מסגרת טלפון ובלי בועות בתוכו.
   - שורה עליונה, אפור, Heebo 13px: «שרון ושות׳ · ייפוי כוח»
   - כותרת, Frank Ruhl Libre 28px: «אורי בן דוד»
   - תגית מצב, משמאל לשם: מתחילה ב«ממתין ללקוח» בענבר `#a15c07`, ובסוף מתחלפת ל«התיק מלא» באמרלד `#0f7a5a`.
   - **«מה אורי מסר»**, כותרת קטנה באפור. מתחתיה שבע מילים קצרות כתגיות, ובלי ערכים: שם פרטי · שם משפחה · מספר זהות · טלפון · מצב משפחתי · דוא״ל · כתובת. כל תגית מתחילה כקו מתאר אפור ומתמלאת באמרלד בהיר עם נקודה, אחת אחרי השנייה. אין טבלה, אין שדות קלט, ואין שום דבר שנראה כמו טופס ממשלתי.
   - **«מה אורי העלה»**: תגית אחת, «ספח תעודת זהות», שמתמלאת אחרונה.
   - **שורת חתימה**: קו דק. עליו חתימה מצוירת כ-SVG path אחד, שנמשך בכ-0.8 שניות. מתחתיו באפור: «נחתם מהנייד».
3. **סדר התנועה, כ-3.5 שניות, פעם אחת בלי לולאה**: הגלולה ← הקו ← התגיות לפי הסדר ← הספח ← החתימה ← התגית מתחלפת ל«התיק מלא». עם `prefers-reduced-motion` המסך מופיע מיד במצב הסופי.

למה זה עובד: הגולש לא קורא טופס. הוא רואה שבע מילים מתמלאות וחתימה, ומבין שתיק שלם חזר. הגיליון קטן מהטלפון ושקט ממנו, ויש בו פחות טקסט.

### 2. «היום» ו«עם DocFlow»: השיחה, לא הרשימה

שני כרטיסים זה לצד זה, כמו היום, אבל שניהם בפורמט של שרשור קצר עם יום מעל כל בועה. אף אחד מהם לא מציג שוב את שורות התיק.

**היום** (רקע קרם, בועות לבנות, יום קטן באפור מעל כל בועה):
- יום א׳ · המשרד: «אורי, אפשר צילום של תעודת הזהות עם הספח?»
- יום ג׳ · אורי: «שלחתי במייל»
- יום ג׳ · המשרד: «הגיע בלי הספח. ומה מספר הפוליסה?»
- יום ה׳ · המשרד: «אורי?»
- שורת סיכום באפור: «הפרטים מפוזרים בין וואטסאפ, מייל וטלפון, ומישהו במשרד מקליד אותם לטופס.»

**עם DocFlow** (רקע לבן):
- יום א׳ · שרון ושות׳: «אורי, כאן משלימים את ייפוי הכוח. זה לוקח כמה דקות.» ומתחתיה גלולת קישור.
- יום ג׳ · תזכורת: «חסר רק ספח תעודת זהות.»
- שורת סיום באמרלד, בלי בועה: «התיק מלא. עו״ד נועה שרון עברה עליו, ואורי חתם מהנייד.»
- שורת סיכום באפור: «במקום לרדוף, תזכורת אחת שאומרת בדיוק מה חסר.»

מה מפסיקים לחזור עליו: `FileRows` לא מופיע יותר בשום מקום. הפתיח מראה את התוצאה (התיק), והחלק הזה מראה את הדרך (השיחה).

### 3. מה הגולש מבין במסך הראשון

כותרת: «די לרדוף אחרי הלקוח בוואטסאפ.» (נשארת).
משפט: «שולחים קישור אחד. הלקוח משלים מה שחסר וחותם. המשרד מקבל תיק מלא.» (נשאר).
לצדם התמונה אומרת את אותו דבר בלי לקרוא: קישור אחד יוצא, תיק אחד חוזר מלא וחתום.

הצעה לכותרת, לא ברירת מחדל: «קישור אחד. תיק מלא.» היא קצרה וחזקה יותר, אבל מאבדת את הכאב של הרדיפה. אם בוחרים בה, «די לרדוף אחרי הלקוח בוואטסאפ» יורד לשורת המשנה. עד שהבעלים מחליט, השורה הנוכחית נשארת.

### 4. מה קורסור מצייר ומה הוא מוחק

**מוחק** מ-`public-door.tsx`:
- `Phone()`, כולל המסגרת `border-[10px]` והבועה «אורי, חסרים כמה דברים לייפוי הכוח».
- `ROWS`, `FileRows` ו-`StatusMark`.
- את השורה «תזכורת נשלחה אוטומטית». **היא לא נכונה היום**: בוואטסאפ התזכורת היא קישור `wa.me` שהמשרד שולח בלחיצה. אוטומטי זה רק במייל.
- את מחלקות `df-row` והשהיות `df-row-1…5`.

**מצייר:**
- `FileSheet`: הגיליון מסעיף 1. מערך אחד של שבע מילים (`DETAILS`), תגית ספח, ו-SVG חתימה אחד (path בעובי 1.5, `stroke-dasharray` לאנימציה). הצבעים רק מהפלטה הקיימת.
- `LinkPill`: הגלולה והקו המקווקו מעל הגיליון.
- `Thread`: רכיב אחד לשני הכרטיסים, עם מערך `{ day, from, text }`. כרטיס «היום» וכרטיס «עם DocFlow» משתמשים בו עם הטקסטים המדויקים מסעיף 2.
- אנימציה ב-CSS בלבד, אותו `<style>` שכבר קיים, עם השהיה לכל תגית. מנגנון `prefers-reduced-motion` נשאר כמו שהוא.
- מובייל: הגיליון ברוחב מלא מתחת לכפתורים. התגיות שוברות שורה (`flex-wrap`, `gap-2`), וכל תגית לפחות 32px גובה. זה לא כפתור, אז 44px לא נדרש.

**לא נוגעים:** הכותרת העליונה, שני הכפתורים, «איך זה עובד», «הצטרפו לפיילוט», שורת האמת על וואטסאפ והאיחוד האירופי, והפוטר.

**בתוך הגבול הנעול:** משרד אחד, לקוח אחד, ייפוי כוח. בלי מקצוע נוסף, בלי מחירים, בלי המלצות ובלי טענות אבטחה. גם לא מציירים את תביעת הנכות בדף: היא בדמו, והדלת נשארת על הדוגמה האחת.

import Link from "next/link";
import { Frank_Ruhl_Libre, Heebo } from "next/font/google";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const frank = Frank_Ruhl_Libre({
  subsets: ["hebrew", "latin"],
  weight: ["500", "700"],
  display: "swap",
});

const WHATSAPP =
  "https://wa.me/972547302757?text=" + encodeURIComponent("היי, ראיתי את DocFlow ואשמח לפיילוט");

const DETAILS = ["שם פרטי", "שם משפחה", "מספר זהות", "טלפון", "מצב משפחתי", "דוא״ל", "כתובת"];

const AUDIENCES = [
  {
    title: "משרדי עורכי דין",
    text: "תביעת נכות: הדפים שחסרים, כולל ייפוי הכוח, מופיעים בשמם, והלקוח משלים אותם מהנייד.",
  },
  {
    title: "מרפאות שיניים",
    text: "טפסי הסכמה, תוכנית טיפול ושאלון רפואי, נחתמים לפני שהמטופל מגיע.",
  },
  {
    title: "משרדי תיווך ונדל״ן",
    text: "תיק עסקת נדל״ן קיים במערכת. את ההתאמה למשרד שלכם עושים איתנו בפיילוט.",
  },
  {
    title: "משאבי אנוש",
    text: "תיק קליטת עובד קיים: טופס 101, תעודת זהות ואישור חשבון בנק. את ההתאמה לארגון עושים איתנו בפיילוט.",
  },
];

const STEPS = [
  "מגדירים מה חסר בתיק",
  "שולחים קישור בוואטסאפ",
  "הלקוח עונה, מעלה וחותם",
  "המשרד מקבל תיק מלא",
];

type Bubble = { day: string; from: string; text: string; pill?: string };

const TODAY: Bubble[] = [
  { day: "יום א׳", from: "המשרד", text: "אורי, אפשר צילום של תעודת הזהות עם הספח?" },
  { day: "יום ג׳", from: "אורי", text: "שלחתי במייל" },
  { day: "יום ג׳", from: "המשרד", text: "הגיע בלי הספח. ומה מספר הפוליסה?" },
  { day: "יום ה׳", from: "המשרד", text: "אורי?" },
];

const WITH_DOCFLOW: Bubble[] = [
  {
    day: "יום א׳",
    from: "שרון ושות׳",
    text: "אורי, כאן משלימים את ייפוי הכוח. זה לוקח כמה דקות.",
    pill: "הקישור",
  },
  { day: "יום ג׳", from: "תזכורת", text: "חסר רק ספח תעודת זהות." },
];

function LinkPill() {
  return (
    <div className="flex flex-col items-center">
      <p className="df-pill rounded-full border border-[#1c2b3a]/15 bg-white px-4 py-1.5 text-sm">
        קישור אחד נשלח לאורי בוואטסאפ
      </p>
      <span className="df-line mt-0 h-6 w-px border-r border-dashed border-[#8a8175]" aria-hidden />
    </div>
  );
}

function Chip({ label, index, page }: { label: string; index: number; page?: boolean }) {
  return (
    <span
      className={`${page ? "df-page" : "df-chip"} inline-flex min-h-8 items-center gap-1.5 rounded-full border border-[#8a8175] px-2.5 text-sm text-[#8a8175]`}
      style={page ? undefined : { animationDelay: `${0.7 + index * 0.22}s` }}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {label}
    </span>
  );
}

function FileSheet() {
  return (
    <div className="mx-auto w-full max-w-[22rem]">
      <LinkPill />
      <article className="relative rounded-2xl border border-[#1c2b3a]/10 bg-white px-5 pb-5 pt-6 shadow-[0_18px_40px_-28px_rgba(28,43,58,0.45)]">
        <span className="absolute right-5 top-0 h-1 w-14 bg-[#0f7a5a]" aria-hidden />
        <p className="text-[13px] text-[#8a8175]">שרון ושות׳ · ייפוי כוח</p>
        <div className="mt-1 flex items-start justify-between gap-3">
          <p className={`${frank.className} text-[1.75rem] font-medium leading-none`}>אורי בן דוד</p>
          <span className="inline-grid shrink-0 text-xs font-medium">
            <span className="df-wait col-start-1 row-start-1 rounded-full px-2 py-1 text-[#a15c07]" aria-hidden>
              ממתין ללקוח
            </span>
            <span className="df-done col-start-1 row-start-1 rounded-full px-2 py-1 text-[#0f7a5a]">התיק מלא</span>
          </span>
        </div>
        <p className="mt-5 text-xs text-[#8a8175]">מה אורי מסר</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {DETAILS.map((label, index) => (
            <Chip key={label} label={label} index={index} />
          ))}
        </div>
        <p className="mt-4 text-xs text-[#8a8175]">מה אורי העלה</p>
        <div className="mt-2">
          <Chip label="ספח תעודת זהות" index={0} page />
        </div>
        <div className="relative mt-5 h-9 border-b border-[#1c2b3a]/15">
          <svg viewBox="0 0 160 36" className="absolute bottom-0 h-9 w-40" aria-hidden>
            <path
              className="df-sign"
              d="M6 24c10-2 14-16 22-10 5 4 2 12-4 11-7-1-3-16 8-14 9 2 12 14 22 11 7-2 8-10 16-7 9 4 5 13 16 9 7-2 12-1 18 2"
              fill="none"
              stroke="#1c2b3a"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
            />
          </svg>
        </div>
        <p className="mt-1.5 text-xs text-[#8a8175]">נחתם מהנייד</p>
      </article>
    </div>
  );
}

function Thread({
  title,
  lines,
  close,
  summary,
  card,
  bubble,
}: {
  title: string;
  lines: Bubble[];
  close?: string;
  summary: string;
  card: string;
  bubble: string;
}) {
  return (
    <article className={`rounded-3xl p-5 ${card}`}>
      <h2 className={`${frank.className} text-2xl font-medium`}>{title}</h2>
      <ul className="mt-4 space-y-3">
        {lines.map((line) => (
          <li key={`${line.day}-${line.text}`}>
            <p className="text-xs text-[#8a8175]">
              {line.day} · {line.from}
            </p>
            <p className={`mt-1 max-w-[18rem] rounded-2xl rounded-tr-md px-3 py-2 text-sm leading-6 ${bubble}`}>
              {line.text}
            </p>
            {line.pill ? (
              <p className={`mt-1 inline-flex rounded-full border border-[#0f7a5a]/30 px-3 py-1 text-xs font-medium text-[#0f7a5a] ${bubble}`}>
                {line.pill}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
      {close ? <p className="mt-4 text-sm font-medium leading-6 text-[#0f7a5a]">{close}</p> : null}
      <p className="mt-3 text-sm leading-6 text-[#8a8175]">{summary}</p>
    </article>
  );
}

export function PublicDoor() {
  return (
    <div className={`${heebo.className} min-h-screen bg-[#f6f1e8] text-[#1c2b3a]`}>
      <style>{`
        .df-pill { opacity: 0; animation: df-in 0.4s ease forwards; animation-delay: 0.05s; }
        .df-line { transform: scaleY(0); transform-origin: top; animation: df-grow 0.35s ease forwards; animation-delay: 0.35s; }
        .df-chip, .df-page { animation: df-fill 0.35s ease forwards; }
        .df-page { animation-delay: 2.3s; }
        .df-sign { stroke-dasharray: 1; stroke-dashoffset: 1; animation: df-draw 0.8s ease forwards; animation-delay: 2.55s; }
        .df-wait { animation: df-out 0.25s ease forwards; animation-delay: 3.4s; }
        .df-done { opacity: 0; animation: df-in 0.3s ease forwards; animation-delay: 3.5s; }
        @keyframes df-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @keyframes df-grow { to { transform: scaleY(1); } }
        @keyframes df-fill {
          to { opacity: 1; background: rgba(15, 122, 90, 0.1); border-color: #0f7a5a; color: #0f7a5a; }
        }
        @keyframes df-draw { to { stroke-dashoffset: 0; } }
        @keyframes df-out { to { opacity: 0; } }
        @media (prefers-reduced-motion: reduce) {
          .df-pill, .df-line, .df-chip, .df-page, .df-done { animation: none; opacity: 1; transform: none; }
          .df-chip, .df-page { background: rgba(15, 122, 90, 0.1); border-color: #0f7a5a; color: #0f7a5a; }
          .df-sign { animation: none; stroke-dashoffset: 0; }
          .df-wait { display: none; }
        }
      `}</style>

      <header className="sticky top-0 z-10 border-b border-[#1c2b3a]/10 bg-[#f6f1e8]/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-5 gap-y-3 px-5 py-3">
          <Link href="/" className={`${frank.className} text-2xl font-medium`}>
            DocFlow
          </Link>
          <nav className="flex flex-1 flex-wrap items-center justify-end gap-x-4 gap-y-2 text-sm" aria-label="ראשי">
            <Link href="/how-it-works" className="inline-flex min-h-11 items-center">
              איך זה עובד
            </Link>
            <Link href="/login" className="inline-flex min-h-11 items-center">
              כניסה
            </Link>
            <Link
              href="/demo"
              className="inline-flex min-h-11 items-center rounded-full bg-[#0f7a5a] px-4 font-medium text-white"
            >
              נסו את הדמו
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:py-20">
          <div>
            <h1 className={`${frank.className} text-[2.4rem] font-medium leading-[1.15] md:text-5xl`}>
              די לרדוף אחרי הלקוח בוואטסאפ.
            </h1>
            <p className="mt-5 max-w-md text-lg leading-8">
              DocFlow אוסף מהלקוח פרטים, מסמכים וחתימה בקישור אחד. לעסקים שכל תיק אצלם מתחיל בניירת.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/demo"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#0f7a5a] px-5 font-medium text-white"
              >
                נסו את הדמו
              </Link>
              <a
                href={WHATSAPP}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#1c2b3a]/20 px-5 font-medium"
              >
                דברו איתנו בוואטסאפ
              </a>
            </div>
            <p className="mt-4 text-sm text-[#8a8175]">הדמו פתוח בלי הרשמה, עם פרטים לדוגמה בלבד.</p>
          </div>
          <FileSheet />
        </section>

        <section className="mx-auto max-w-5xl px-5 pb-14" aria-labelledby="video-title">
          <h2 id="video-title" className={`${frank.className} text-3xl font-medium`}>רואים את זה בדקה וחצי</h2>
          <video
            className="mt-6 aspect-video w-full rounded-3xl border border-[#1c2b3a]/10 bg-white"
            controls
            playsInline
            preload="none"
            poster="/demo/explainer-poster.jpg"
            aria-label="סרטון הסבר על DocFlow, עם כתוביות בעברית, ללא קול"
          >
            <source src="/demo/docflow-explainer.mp4" type="video/mp4" />
            <a href="/demo/docflow-explainer.mp4">להורדת הסרטון</a>
          </video>
        </section>

        <section className="bg-[#efe7da] py-14" aria-label="לפני ואחרי">
          <div className="mx-auto grid max-w-5xl gap-4 px-5 md:grid-cols-2">
            <Thread
              title="היום"
              lines={TODAY}
              summary="הפרטים מפוזרים בין וואטסאפ, מייל וטלפון, ומישהו במשרד מקליד אותם לטופס."
              card="bg-[#f6f1e8] md:col-start-2"
              bubble="bg-white"
            />
            <Thread
              title="עם DocFlow"
              lines={WITH_DOCFLOW}
              close="התיק מלא. עו״ד נועה שרון עברה עליו, ואורי חתם מהנייד."
              summary="במקום לרדוף, תזכורת אחת שאומרת בדיוק מה חסר."
              card="bg-white md:col-start-1 md:row-start-1"
              bubble="bg-[#f6f1e8]"
            />
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 py-16" aria-labelledby="for-whom">
          <h2 id="for-whom" className={`${frank.className} text-3xl font-medium`}>
            למי זה מתאים
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {AUDIENCES.map((item) => (
              <li key={item.title} className="rounded-3xl bg-white px-5 py-5">
                <h3 className="text-lg font-medium">{item.title}</h3>
                <p className="mt-2 leading-7">{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-lg leading-8">
            <a href={WHATSAPP} className="font-medium text-[#0f7a5a] underline-offset-4 hover:underline">
              התהליך אצלכם אחר? ספרו לנו אילו מסמכים אתם אוספים.
            </a>
          </p>
        </section>

        <section className="mx-auto max-w-5xl px-5 py-16">
          <h2 className={`${frank.className} text-3xl font-medium`}>איך זה עובד</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2">
            {STEPS.map((step, index) => (
              <li key={step} className="rounded-3xl bg-white px-5 py-5">
                <span className={`${frank.className} text-3xl text-[#0f7a5a]`}>{index + 1}</span>
                <p className="mt-2 text-lg leading-7">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6">
            <Link href="/how-it-works" className="font-medium text-[#0f7a5a] underline-offset-4 hover:underline">
              לראות את הדוגמה
            </Link>
          </p>
        </section>

        <section className="border-t border-[#1c2b3a]/10 px-5 py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className={`${frank.className} text-3xl font-medium`}>הצטרפו לפיילוט</h2>
            <p className="mt-3 max-w-md text-lg leading-8">אין עדיין רשימת לקוחות. המשרדים הראשונים נכנסים איתנו.</p>
            <a
              href={WHATSAPP}
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#0f7a5a] px-5 font-medium text-white"
            >
              לדבר עם אור
            </a>
            <p className="mt-6 text-sm text-[#8a8175]">בוואטסאפ נשלח רק קישור. הקבצים נשמרים בשרת.</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#1c2b3a]/10 px-5 py-6">
        <nav className="mx-auto flex max-w-5xl flex-wrap gap-x-5 gap-y-2 text-sm" aria-label="תחתית">
          <Link href="/privacy">פרטיות</Link>
          <Link href="/terms">תנאים</Link>
          <Link href="/accessibility">נגישות</Link>
          <Link href="/demo">דמו</Link>
          <Link href="/login">כניסה</Link>
        </nav>
      </footer>
    </div>
  );
}

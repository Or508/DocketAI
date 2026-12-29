"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  CircleCheck,
  Clock,
  FilePlus2,
  FileText,
  FolderOpen,
  MessageSquare,
  PenLine,
  RotateCcw,
  Send,
  ShieldCheck,
  Smartphone,
  UserPen,
  Wand2,
} from "lucide-react";

// ---------------------------------------------------------------------------------------------
// The one example on this page: a law office, a power of attorney. Every name and number is invented.
// ---------------------------------------------------------------------------------------------

const OFFICE = "שרון ושות׳, עורכי דין";
const LAWYER = "עו״ד נועה שרון";
const CLIENT = "אורי בן דוד";
const CLIENT_FIRST = "אורי";
const DOC_TITLE = "ייפוי כוח — תביעה נגד חברת הביטוח";

type Source = "document" | "chat" | "page" | "lawyer";

const SOURCE_LABEL: Record<Source, string> = {
  document: "מהמסמך שהמשרד שם בתיק",
  chat: "אורי כתב בצ׳אט",
  page: "מהספח שאורי העלה",
  lawyer: "עורכת הדין תיקנה",
};

type Field = {
  key: string;
  label: string;
  /** The value the system fills in step 4. Null means the client did not give it, so it stays empty. */
  filled: string | null;
  from: Source;
  /** Shown when the field stays empty. */
  emptyReason?: string;
  /** What the lawyer changes in step 5, if anything. */
  corrected?: string;
};

const FIELDS: Field[] = [
  { key: "attorney", label: "מיופה הכוח", filled: LAWYER, from: "document" },
  { key: "name", label: "שם מלא", filled: CLIENT, from: "chat" },
  { key: "id", label: "מספר זהות", filled: "200000008", from: "chat" },
  { key: "address", label: "כתובת", filled: "הגפן 7, חיפה", from: "page" },
  { key: "phone", label: "טלפון נייד", filled: "052-7654321", from: "chat" },
  {
    key: "subject",
    label: "לשם מה הייפוי",
    filled: "התביעה נגד הביטוח על התאונה במרץ",
    from: "chat",
    corrected: "ייצוג בתביעה נגד חברת הביטוח בגין תאונת הדרכים מיום 12.3.2026",
  },
  {
    key: "policy",
    label: "מספר פוליסה",
    filled: null,
    from: "chat",
    emptyReason: "אורי כתב שאין לו את המספר כרגע. המערכת לא משלימה פרט שלא נמסר.",
    corrected: "77-104552",
  },
];

// ---------------------------------------------------------------------------------------------
// The five steps. The same five drive the summary, the demo and its progress bar.
// ---------------------------------------------------------------------------------------------

const STEPS = [
  {
    icon: FilePlus2,
    title: "שמים את המסמך בתיק",
    text: "עורכת הדין פותחת תיק ללקוח ושמה בו את ייפוי הכוח של המשרד. מה שכבר ידוע, כמו שם מיופה הכוח, כבר כתוב במסמך.",
  },
  {
    icon: Send,
    title: "שולחים קישור",
    text: "הלקוח מקבל הודעה עם קישור אישי. בלי אפליקציה, בלי סיסמה ובלי להגיע למשרד.",
  },
  {
    icon: MessageSquare,
    title: "הלקוח עונה בצ׳אט ומעלה דף שחסר",
    text: "כמה שאלות קצרות בעברית. כל תשובה נבדקת, למשל ספרת הביקורת של תעודת הזהות. כשחסר דף, כמו ספח עם הכתובת, הלקוח מצלם ומעלה אותו באותו צ׳אט.",
  },
  {
    icon: Wand2,
    title: "המערכת ממלאת רק ממה שנמסר",
    text: "כל פרט בטופס מגיע מתשובה של הלקוח או מדף שהעלה, ומסומן במקור שלו. פרט שלא נמסר נשאר ריק, עם הסבר למה. המערכת לא מנחשת.",
  },
  {
    icon: UserPen,
    title: "עורכת הדין מתקנת, והלקוח חותם מרחוק",
    text: "עורכת הדין עוברת על הטופס, מנסחת ומשלימה. רק אז הוא נשלח לחתימה, והלקוח חותם מהנייד. שינוי אחרי החתימה דורש חתימה מחדש.",
  },
];

const PAINS = [
  {
    icon: Clock,
    title: "הלקוח צריך להגיע למשרד",
    text: "בשביל ייפוי כוח של עמוד אחד קובעים פגישה, מחכים ומדפיסים. ולפעמים התיק מחכה שבוע.",
  },
  {
    icon: MessageSquare,
    title: "פרטים מגיעים בחלקים",
    text: "מספר זהות בוואטסאפ, צילום תעודה במייל, והספח עם הכתובת לא הגיע בכלל.",
  },
  {
    icon: FileText,
    title: "מקלידים ומנחשים",
    text: "מעתיקים פרטים ידנית לטופס. פרט שחסר ממולא ״בערך״ או נשאר לרגע האחרון.",
  },
];


const FAQ = [
  {
    q: "הלקוח צריך להתקין משהו או לפתוח חשבון?",
    a: "לא. הוא מקבל קישור, עונה בצ׳אט, מעלה דף אם חסר וחותם. הכול בדפדפן, גם בנייד.",
  },
  {
    q: "מה קורה כשהלקוח לא יודע פרט?",
    a: "הפרט נשאר ריק בטופס, עם הסבר שהלקוח לא מסר אותו. עורכת הדין רואה את זה ומחליטה: להשלים בעצמה, לשאול שוב, או להשאיר.",
  },
  {
    q: "עורכת הדין יכולה לשנות את מה שהמערכת מילאה?",
    a: "כן, וזה חלק מהתהליך. כל תיקון נרשם עם שם מי שתיקן. הטופס נשלח לחתימה רק אחרי שהמשרד עבר עליו.",
  },
  {
    q: "החתימה תקפה?",
    a: "זו חתימה אלקטרונית עם תיעוד מלא של התהליך וטביעת אצבע של הקובץ. למסמכים שהחוק דורש בהם חתימה אלקטרונית מאושרת או אימות פנים אל פנים, דברו איתנו.",
  },
];

// ---------------------------------------------------------------------------------------------
// Screen.
// ---------------------------------------------------------------------------------------------

export function HowItWorksScreen() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:shadow-lift"
      >
        דלג לתוכן
      </a>
      <DoorStrip />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Section id="problem" eyebrow="היום" title="ייפוי כוח אחד, הרבה התעסקות">
          <div className="grid gap-4 md:grid-cols-3">
            {PAINS.map((item) => (
              <Card key={item.title} icon={item.icon} title={item.title} text={item.text} tone="clay" />
            ))}
          </div>
        </Section>
        <Section
          id="how"
          eyebrow="איך זה עובד"
          title="חמישה שלבים, מהתיק ועד החתימה"
          lead={`הדוגמה: ${OFFICE}. ${LAWYER} צריכה ייפוי כוח חתום מהלקוח ${CLIENT}, לתביעה נגד חברת הביטוח.`}
          tinted
        >
          <ol className="grid gap-4 md:grid-cols-5">
            {STEPS.map((step, index) => (
              <li key={step.title} className="relative rounded-lg border border-line bg-white p-5 shadow-card">
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-tide text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <step.icon aria-hidden className="h-5 w-5 text-tide" />
                </div>
                <h3 className="text-base font-bold leading-6">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-mist">{step.text}</p>
              </li>
            ))}
          </ol>
        </Section>
        <Section
          id="demo"
          eyebrow="הדגמה"
          title="עברו על התיק של אורי, שלב אחרי שלב"
          lead="לחצו על הכפתור בכל שלב. מימין מה שאורי רואה בנייד, משמאל מה שעורכת הדין רואה בתיק. כל הפרטים בדויים."
        >
          <Demo />
        </Section>
        <Section id="faq" eyebrow="שאלות נפוצות" title="מה שואלים אותנו">
          <div className="divide-y divide-line rounded-lg border border-line bg-white shadow-card">
            {FAQ.map((item) => (
              <details key={item.q} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {item.q}
                  <span aria-hidden className="text-xl leading-none text-tide transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-mist">{item.a}</p>
              </details>
            ))}
          </div>
        </Section>
      </main>
      <SiteFooter />
    </div>
  );
}

/** One line for a visitor who came from the public page at `/`: this is the same example, and the live demo is one click away. */
function DoorStrip() {
  return (
    <div className="border-b border-line bg-mint">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5 text-sm">
        <p className="font-semibold text-tide">הדוגמה מאחורי דף הבית</p>
        <Link
          href="/demo"
          className="inline-flex items-center gap-1.5 rounded-md bg-tide px-3.5 py-1.5 font-semibold text-white hover:bg-[#0b403b]"
        >
          נסו את הדמו
          <ArrowLeft aria-hidden className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
        <Link href="/how-it-works" className="flex items-center gap-2.5" aria-label="DocFlow — איך זה עובד">
          <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-lg bg-tide text-white shadow-sm">
            <FolderOpen className="h-[18px] w-[18px]" />
          </span>
          <span dir="ltr" className="text-base font-bold tracking-tight">
            DocFlow
          </span>
        </Link>
        <nav aria-label="ניווט בדף" className="hidden items-center gap-5 text-sm font-medium text-mist md:flex">
          <a href="#how" className="hover:text-ink">חמשת השלבים</a>
          <a href="#demo" className="hover:text-ink">הדגמה</a>
          <a href="#faq" className="hover:text-ink">שאלות</a>
        </nav>
        <Link
          href="/login"
          className="rounded-md border border-line px-3 py-1.5 text-sm font-semibold text-ink hover:border-tide hover:text-tide"
        >
          כניסה למשרד
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="border-b border-line bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-[1.1fr_0.9fr] md:py-20">
        <div>
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1 text-xs font-semibold text-tide">
            <ShieldCheck aria-hidden className="h-3.5 w-3.5" />
            למשרדי עורכי דין
          </p>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            ייפוי כוח חתום,
            <br />
            בלי שהלקוח מגיע למשרד.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-mist">
            שמים את המסמך בתיק ושולחים ללקוח קישור. הוא עונה בצ׳אט ומעלה את מה שחסר. המערכת ממלאת רק ממה שהוא מסר,
            עורכת הדין מתקנת, והלקוח חותם מהנייד.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-md bg-tide px-5 py-3 font-semibold text-white shadow-card hover:bg-[#0b403b]"
            >
              לנסות את ההדגמה
              <ArrowLeft aria-hidden className="h-4 w-4" />
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-5 py-3 font-semibold hover:border-tide hover:text-tide"
            >
              חמשת השלבים
            </a>
          </div>
        </div>
        <HeroCase />
      </div>
    </section>
  );
}

/** A still picture of the finished case, so the outcome is visible before the reader scrolls. */
function HeroCase() {
  return (
    <div aria-hidden className="rounded-lg border border-line bg-paper p-4 shadow-lift">
      <div className="rounded-md border border-line bg-white p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-bold">{CLIENT} · ייפוי כוח</span>
          <span className="rounded-full bg-[#e3f1e8] px-2.5 py-0.5 text-xs font-semibold text-moss">חתום</span>
        </div>
        <ul className="mt-4 space-y-2 text-sm">
          {STEPS.map((step) => (
            <li key={step.title} className="flex items-center gap-2">
              <CircleCheck className="h-4 w-4 shrink-0 text-moss" />
              {step.title}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-md border border-line bg-white p-3 text-xs text-mist">
        <BadgeCheck className="h-4 w-4 text-tide" />
        תעודת השלמה · קוד אימות <span dir="ltr" className="font-mono text-ink">DV-3F9A12C07B4E</span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------
// The interactive demo. Nothing leaves the browser.
//
// Stage 0..4: the step with that index is waiting for its button.
// Stage 5: the lawyer has corrected the form; the client is asked to sign (still step 5).
// Stage 6: signed.
// ---------------------------------------------------------------------------------------------

const ACTIONS = [
  { label: "לשים את ייפוי הכוח בתיק", note: `${DOC_TITLE} נכנס לתיק. שם מיופה הכוח כבר כתוב במסמך.` },
  { label: `לשלוח קישור ל${CLIENT_FIRST}`, note: `נשלח קישור אישי ל${CLIENT_FIRST}. ממתינים לתשובות שלו.` },
  { label: `לענות בצ׳אט בשם ${CLIENT_FIRST}`, note: `${CLIENT_FIRST} ענה על השאלות והעלה את הספח שחסר.` },
  { label: "למלא את הטופס", note: "הטופס מולא מתוך מה שנמסר. פרט אחד נשאר ריק כי אורי לא מסר אותו." },
  { label: "לתקן ולשלוח לחתימה", note: `${LAWYER} ניסחה מחדש את מטרת הייפוי והשלימה את מספר הפוליסה. נשלח קישור לחתימה.` },
  { label: `לחתום מרחוק בשם ${CLIENT_FIRST}`, note: `${CLIENT_FIRST} חתם מהנייד. נוצר קובץ PDF חתום עם תעודת השלמה.` },
];

function Demo() {
  const [stage, setStage] = useState(0);
  const [note, setNote] = useState("התיק של אורי פתוח וריק. מתחילים בשלב 1.");

  const currentStep = Math.min(stage, 4); // 0-based index into STEPS
  const signed = stage >= 6;

  function next() {
    if (signed) return;
    setNote(ACTIONS[stage].note);
    setStage(stage + 1);
  }

  function reset() {
    setStage(0);
    setNote("ההדגמה התחילה מחדש. התיק של אורי ריק.");
  }

  return (
    <div className="space-y-5">
      <ol aria-label="השלבים" className="grid grid-cols-5 gap-2">
        {STEPS.map((step, index) => {
          const done = signed || index < currentStep;
          const active = !signed && index === currentStep;
          return (
            <li
              key={step.title}
              aria-current={active ? "step" : undefined}
              className={`rounded-md border px-2 py-2 text-center text-xs font-semibold sm:text-sm ${
                active
                  ? "border-tide bg-tide text-white"
                  : done
                    ? "border-[#bcdcc8] bg-[#f1f8f3] text-moss"
                    : "border-line bg-white text-mist"
              }`}
            >
              <span className="block">{done ? "✓" : index + 1}</span>
              <span className="hidden sm:block">{step.title}</span>
              <span className="sr-only">{done ? " — הושלם" : active ? " — עכשיו" : ""}</span>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-white p-4 shadow-card">
        <p role="status" aria-live="polite" className="text-sm text-tide">
          {note}
        </p>
        <div className="flex items-center gap-3">
          {!signed && (
            <button
              type="button"
              onClick={next}
              className="inline-flex items-center gap-2 rounded-md bg-tide px-4 py-2 font-semibold text-white hover:bg-[#0b403b]"
            >
              {ACTIONS[stage].label}
              <ArrowLeft aria-hidden className="h-4 w-4" />
            </button>
          )}
          <button type="button" onClick={reset} className="inline-flex items-center gap-1 text-sm text-mist hover:text-ink">
            <RotateCcw aria-hidden className="h-3.5 w-3.5" />
            להתחיל מחדש
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <ClientPhone stage={stage} />
        <OfficeCase stage={stage} />
      </div>
    </div>
  );
}

/** What the client sees: the message with the link, the chat, and the signing screen. */
function ClientPhone({ stage }: { stage: number }) {
  return (
    <section aria-label={`מה ${CLIENT_FIRST} רואה בנייד`} className="rounded-lg border border-line bg-white p-5 shadow-card">
      <h3 className="flex items-center gap-2 font-bold">
        <Smartphone aria-hidden className="h-4 w-4 text-tide" />
        מה {CLIENT_FIRST} רואה בנייד
      </h3>

      <div className="mx-auto mt-4 max-w-sm rounded-[1.5rem] border-4 border-ink/80 bg-paper p-3">
        {stage < 2 ? (
          <p className="py-16 text-center text-sm text-mist">{CLIENT_FIRST} עוד לא קיבל כלום.</p>
        ) : (
          <div className="space-y-2 text-sm">
            <Bubble from="office">
              שלום {CLIENT_FIRST}, כאן {LAWYER}. כדי שנוכל להגיש את התביעה צריך ייפוי כוח חתום. זה לוקח כמה דקות:{" "}
              <span dir="ltr" className="font-semibold text-tide underline">
                docketflow.app/c/•••
              </span>
            </Bubble>

            {stage >= 3 && (
              <>
                <Bubble from="office">מה השם המלא ומספר הזהות שלך?</Bubble>
                <Bubble from="client">
                  {CLIENT}, <span dir="ltr">200000008</span>
                </Bubble>
                <Bubble from="office">תודה, מספר הזהות תקין. ומה המטרה של ייפוי הכוח, במילים שלך?</Bubble>
                <Bubble from="client">התביעה נגד הביטוח על התאונה במרץ</Bubble>
                <Bubble from="office">חסר לנו הספח של תעודת הזהות, בשביל הכתובת. אפשר לצלם ולהעלות כאן.</Bubble>
                <Bubble from="client">
                  <span className="inline-flex items-center gap-1.5">
                    <FileText aria-hidden className="h-4 w-4" />
                    ספח-תעודת-זהות.jpg
                  </span>
                </Bubble>
                <Bubble from="office">קיבלנו. ומספר הפוליסה בחברת הביטוח?</Bubble>
                <Bubble from="client">אין לי אותו כרגע</Bubble>
                <Bubble from="office">בסדר, נשאיר את זה ריק ועורכת הדין תראה. נחזור אליך עם הטופס לחתימה.</Bubble>
              </>
            )}

            {stage === 5 && (
              <div className="mt-3 rounded-md border border-line bg-white p-3">
                <p className="font-semibold">הטופס מוכן לחתימה</p>
                <p className="mt-1 text-xs text-mist">אפשר לקרוא את כל ייפוי הכוח לפני שחותמים.</p>
                <div className="mt-2 flex h-16 items-center justify-center rounded-md border border-dashed border-mist/40 bg-paper">
                  <span className="text-xs text-mist">כאן חותמים באצבע</span>
                </div>
              </div>
            )}

            {stage >= 6 && (
              <div className="mt-3 rounded-md border border-[#bcdcc8] bg-[#f1f8f3] p-3">
                <div className="flex h-12 items-center justify-center">
                  <span className="font-[cursive] text-2xl text-ink">{CLIENT}</span>
                </div>
                <p className="flex items-center gap-1.5 font-semibold text-moss">
                  <BadgeCheck aria-hidden className="h-4 w-4" />
                  חתמת. עותק נשלח אליך.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function Bubble({ from, children }: { from: "office" | "client"; children: React.ReactNode }) {
  return from === "office" ? (
    <p className="max-w-[88%] rounded-lg rounded-tr-sm bg-white px-3 py-2 shadow-sm">{children}</p>
  ) : (
    <p className="mr-auto max-w-[88%] rounded-lg rounded-tl-sm bg-tide px-3 py-2 text-white">{children}</p>
  );
}

/** What the lawyer sees: the case, the document and every field with where it came from. */
function OfficeCase({ stage }: { stage: number }) {
  const filledStage = stage >= 4;
  const correctedStage = stage >= 5;
  const signed = stage >= 6;

  return (
    <section aria-label="מה עורכת הדין רואה בתיק" className="rounded-lg border border-line bg-white p-5 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 font-bold">
          <FolderOpen aria-hidden className="h-4 w-4 text-tide" />
          מה עורכת הדין רואה: התיק של {CLIENT}
        </h3>
        <CaseBadge stage={stage} />
      </div>

      {stage < 1 ? (
        <div className="mt-4 rounded-md border border-dashed border-line p-8 text-center text-sm text-mist">
          התיק ריק. עוד אין בו מסמך.
        </div>
      ) : (
        <>
          <div className="mt-4 flex items-center gap-3 rounded-md border border-line bg-paper p-3">
            <FileText aria-hidden className="h-5 w-5 shrink-0 text-tide" />
            <div className="min-w-0">
              <p className="font-semibold">{DOC_TITLE}</p>
              <p className="text-xs text-mist">
                {stage >= 3 ? "בתיק גם: ספח תעודת זהות, שאורי העלה בצ׳אט" : "המסמך של המשרד, עוד בלי פרטי הלקוח"}
              </p>
            </div>
          </div>

          <dl className="mt-4 divide-y divide-line rounded-md border border-line text-sm">
            {FIELDS.map((field) => (
              <FieldRow
                key={field.key}
                field={field}
                filledStage={filledStage}
                correctedStage={correctedStage}
              />
            ))}
          </dl>

          {filledStage && !correctedStage && (
            <p className="mt-3 text-xs text-clay">
              פרט אחד ריק. הטופס לא נשלח לחתימה לפני שעורכת הדין עוברת עליו.
            </p>
          )}

          {signed && (
            <div className="mt-4 rounded-md border border-[#bcdcc8] bg-[#f1f8f3] p-4">
              <p className="flex items-center gap-2 font-bold text-moss">
                <BadgeCheck aria-hidden className="h-5 w-5" />
                ייפוי הכוח נחתם ונשמר בתיק
              </p>
              <ul className="mt-2 space-y-1 text-sm text-ink">
                <li>קובץ PDF חתום עם תעודת השלמה.</li>
                <li>נרשמו מי חתם, מתי, ומאיזה מכשיר, וגם מי תיקן מה לפני החתימה.</li>
                <li>
                  קוד אימות לבדיקה ציבורית: <span dir="ltr" className="font-mono">DV-3F9A12C07B4E</span>
                </li>
              </ul>
            </div>
          )}
        </>
      )}
    </section>
  );
}

function CaseBadge({ stage }: { stage: number }) {
  const [text, tone] =
    stage >= 6
      ? ["חתום", "bg-[#e3f1e8] text-moss"]
      : stage === 5
        ? ["נשלח לחתימה", "bg-mint text-tide"]
        : stage === 4
          ? ["לבדיקת עורכת הדין", "bg-[#f6e7e2] text-clay"]
          : stage >= 2
            ? ["ממתין ללקוח", "bg-paper text-mist"]
            : ["טיוטה", "bg-paper text-mist"];
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone}`}>{text}</span>;
}

function FieldRow({
  field,
  filledStage,
  correctedStage,
}: {
  field: Field;
  filledStage: boolean;
  correctedStage: boolean;
}) {
  // The attorney's name is part of the office's own document, so it shows from step 1.
  const fromDocument = field.from === "document";
  const visible = fromDocument || filledStage;
  const corrected = correctedStage && field.corrected !== undefined;
  const value = corrected ? field.corrected! : field.filled;
  const source: Source = corrected ? "lawyer" : field.from;
  const isEmpty = visible && value === null;

  return (
    <div className={`flex items-start justify-between gap-3 px-3 py-2 ${isEmpty ? "bg-[#fbf3f0]" : ""}`}>
      <dt className="shrink-0 text-mist">{field.label}</dt>
      <dd className="text-left">
        {!visible ? (
          <span className="text-mist">—</span>
        ) : isEmpty ? (
          <>
            <span className="font-semibold text-clay">ריק</span>
            <span className="block max-w-[16rem] text-[11px] leading-4 text-clay">{field.emptyReason}</span>
          </>
        ) : (
          <>
            {corrected && field.filled && (
              <span className="block text-[11px] text-mist line-through">{field.filled}</span>
            )}
            <span className="font-semibold" dir={/^[\d-]+$/.test(value ?? "") ? "ltr" : "rtl"}>
              {value}
            </span>
            <span className={`block text-[11px] ${corrected ? "font-semibold text-tide" : "text-mist"}`}>
              {corrected ? `${SOURCE_LABEL.lawyer} · ${LAWYER}` : SOURCE_LABEL[source]}
            </span>
          </>
        )}
      </dd>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------
// Building blocks.
// ---------------------------------------------------------------------------------------------

function Section({
  id,
  eyebrow,
  title,
  lead,
  tinted = false,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  tinted?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-16 ${tinted ? "bg-[#efefea]" : ""}`}>
      <div className="mx-auto max-w-6xl px-4 py-14">
        <p className="text-sm font-semibold text-tide">{eyebrow}</p>
        <h2 id={`${id}-title`} className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
          {title}
        </h2>
        {lead && <p className="mt-2 max-w-2xl text-mist">{lead}</p>}
        <div className="mt-7">{children}</div>
      </div>
    </section>
  );
}

function Card({
  icon: Icon,
  title,
  text,
  tone = "tide",
}: {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  title: string;
  text: string;
  tone?: "tide" | "clay";
}) {
  return (
    <div className="rounded-lg border border-line bg-white p-5 shadow-card">
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-lg ${tone === "clay" ? "bg-[#f6e7e2] text-clay" : "bg-mint text-tide"}`}
      >
        <Icon aria-hidden className="h-5 w-5" />
      </span>
      <h3 className="mt-3 font-bold">{title}</h3>
      <p className="mt-1.5 text-sm leading-6 text-mist">{text}</p>
    </div>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-mist">
        <span dir="ltr">DocFlow</span>
        <nav aria-label="קישורים" className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/verify" className="hover:text-ink">אימות מסמך חתום</Link>
          <Link href="/login" className="hover:text-ink">כניסה למשרד</Link>
          <Link href="/privacy" className="hover:text-ink">מדיניות פרטיות</Link>
          <Link href="/terms" className="hover:text-ink">תנאי שימוש</Link>
          <Link href="/accessibility" className="hover:text-ink">הצהרת נגישות</Link>
        </nav>
      </div>
    </footer>
  );
}

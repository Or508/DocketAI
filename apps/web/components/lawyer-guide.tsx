"use client";

import { useState } from "react";

const STEPS = [
  {
    id: "prepare",
    title: "שמים את המסמך בתיק",
    office: "עורכת הדין שמה בתיק את ייפוי הכוח שצריך להשלים, ומסמנת שחסר צילום תעודת זהות. היא לא מקלידה פרטים.",
  },
  {
    id: "link",
    title: "שולחים קישור",
    office: "המשרד שולח ללקוח קישור אחד. הלקוח נשאר בבית, בלי להתקין דבר ובלי לפתוח חשבון.",
  },
  {
    id: "chat",
    title: "הלקוח עונה בצ׳אט",
    office: "הצ׳אט שואל רק את מה שחסר, ומבקש את הדף שסומן. העובד במשרד לא משתתף בשלב הזה.",
  },
  {
    id: "fill",
    title: "המערכת ממלאה",
    office: "כל שדה מתמלא רק ממה שהלקוח אמר או ממה שמופיע במסמך. פרט שלא נמסר נשאר ריק, עם סיבה.",
  },
  {
    id: "review",
    title: "תיקון ואז חתימה",
    office: "עורכת הדין מתקנת את השדה הריק. רק אחרי האישור שלה הלקוח חותם מרחוק, והקובץ חוזר לתיק.",
  },
] as const;

const CHAT: { role: "assistant" | "client"; text: string }[] = [
  {
    role: "assistant",
    text: "שלום אורי. עו״ד נועה שרון ביקשה להשלים ייפוי כוח. אין צורך להגיע למשרד. מה שמך המלא, כפי שמופיע בתעודת הזהות?",
  },
  { role: "client", text: "אורי בן דוד" },
  { role: "assistant", text: "מה מספר תעודת הזהות?" },
  { role: "client", text: "200000008" },
  { role: "assistant", text: "חסר צילום תעודת זהות. אפשר להעלות אותו כאן." },
  { role: "client", text: "צילום תעודת זהות" },
  { role: "assistant", text: "הצילום התקבל. מה כתובת המגורים?" },
  { role: "client", text: "הרצל 15, תל אביב" },
  {
    role: "assistant",
    text: "תודה. הטיוטה עוברת לעו״ד נועה שרון לבדיקה. החתימה תיפתח רק אחרי האישור שלה.",
  },
];

const FIELDS: { label: string; value: string; source: string; gap?: boolean }[] = [
  { label: "שם מלא", value: "אורי בן דוד", source: "נמסר בצ׳אט" },
  { label: "מספר זהות", value: "200000008", source: "תואם לצילום תעודת הזהות" },
  { label: "כתובת", value: "הרצל 15, תל אביב", source: "נמסר בצ׳אט" },
  { label: "דירה", value: "", source: "לא נמסר. נשאר לתיקון המשרד", gap: true },
];

export function LawyerGuide() {
  const [step, setStep] = useState(0);
  const [shown, setShown] = useState(1);
  const [corrected, setCorrected] = useState(false);
  const [signed, setSigned] = useState(false);
  const current = STEPS[step];

  function go(next: number) {
    setStep(next);
  }

  function restart() {
    setStep(0);
    setShown(1);
    setCorrected(false);
    setSigned(false);
  }

  return (
    <section aria-labelledby="guide-title" className="mt-8">
      <p className="text-sm font-semibold text-tide">דוגמה אחת · משרד עורכי דין</p>
      <h2 id="guide-title" className="mt-1 text-2xl font-bold text-ink">
        ייפוי כוח לאורי בן דוד, בלי הגעה למשרד
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-mist">
        עו״ד נועה שרון שמה בתיק את המסמך. הלקוח עונה בקישור. המערכת ממלאה. עורכת הדין מתקנת, ורק אז יש חתימה.
        עכשיו רואים רק את הדרך הזו.
      </p>

      <ol className="mt-5 flex gap-2 overflow-x-auto pb-1">
        {STEPS.map((item, index) => {
          const active = index === step;
          const done = index < step;
          return (
            <li key={item.id} className="shrink-0">
              <button
                type="button"
                onClick={() => go(index)}
                aria-current={active ? "step" : undefined}
                className={`rounded-full border px-3 py-1.5 text-sm ${
                  active
                    ? "border-tide bg-tide text-white"
                    : done
                      ? "border-[#bcdcc8] bg-[#f1f8f3] text-ink"
                      : "border-line bg-white text-mist"
                }`}
              >
                <span className="font-semibold">{index + 1}.</span> {item.title}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mt-4 rounded-lg border border-line bg-white p-5 shadow-card">
        <p className="text-sm leading-6 text-ink">{current.office}</p>
        <div className="mt-4">
          {step === 0 ? <Prepare /> : null}
          {step === 1 ? <LinkSent /> : null}
          {step === 2 ? <ClientChat shown={shown} onMore={() => setShown((count) => Math.min(CHAT.length, count + 1))} /> : null}
          {step === 3 ? <FilledForm corrected={false} /> : null}
          {step === 4 ? (
            <Review
              corrected={corrected}
              signed={signed}
              onCorrect={() => setCorrected(true)}
              onSign={() => setSigned(true)}
            />
          ) : null}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-4">
          <button
            type="button"
            onClick={() => go(Math.max(0, step - 1))}
            disabled={step === 0}
            className="inline-flex h-10 items-center rounded-md border border-line bg-white px-4 text-sm font-semibold text-ink disabled:opacity-40"
          >
            שלב קודם
          </button>
          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={() => go(step + 1)}
              className="inline-flex h-10 items-center rounded-md bg-tide px-4 text-sm font-semibold text-white"
            >
              השלב הבא
            </button>
          ) : (
            <button
              type="button"
              onClick={restart}
              className="inline-flex h-10 items-center rounded-md border border-line bg-white px-4 text-sm font-semibold text-ink"
            >
              להתחיל את הדוגמה מחדש
            </button>
          )}
          <p className="text-sm text-mist">
            שלב {step + 1} מתוך {STEPS.length}
          </p>
        </div>
      </div>
    </section>
  );
}

function Prepare() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <article className="rounded-md border border-[#bcdcc8] bg-[#f1f8f3] p-4">
        <p className="text-xs font-semibold text-moss">בתיק</p>
        <h3 className="mt-1 font-semibold text-ink">ייפוי כוח כללי</h3>
        <p className="mt-1 text-sm leading-6 text-mist">המסמך שהמשרד נתן להשלמה. השדות עדיין ריקים.</p>
      </article>
      <article className="rounded-md border border-line bg-[#fbf8f2] p-4">
        <p className="text-xs font-semibold text-clay">חסר, והלקוח יתבקש</p>
        <h3 className="mt-1 font-semibold text-ink">צילום תעודת זהות</h3>
        <p className="mt-1 text-sm leading-6 text-mist">המשרד סימן את הדף. הצ׳אט יבקש אותו, בלי שיחת טלפון.</p>
      </article>
    </div>
  );
}

function LinkSent() {
  return (
    <div className="max-w-md rounded-md border border-line bg-[#fbf8f2] p-4">
      <p className="text-xs font-semibold text-mist">הודעה ללקוח</p>
      <p className="mt-2 text-sm leading-6 text-ink">
        שלום אורי, עו״ד נועה שרון שלחה קישור להשלמת ייפוי הכוח. עונים על כמה שאלות וחותמים מהטלפון. אין צורך להגיע למשרד.
      </p>
      <p className="mt-3 rounded-md bg-white px-3 py-2 text-sm text-tide" dir="ltr">
        https://docket.example/s/yosef-levi
      </p>
    </div>
  );
}

function ClientChat({ shown, onMore }: { shown: number; onMore: () => void }) {
  const visible = CHAT.slice(0, shown);
  const remaining = CHAT.length - shown;
  return (
    <div>
      <div className="max-w-lg space-y-2" aria-live="polite">
        {visible.map((message, index) => (
          <p
            key={`${message.role}-${index}`}
            className={
              message.role === "assistant"
                ? "max-w-[90%] rounded-md bg-[#f6f6f3] px-3 py-2 text-sm leading-6 text-ink"
                : "mr-auto max-w-[90%] rounded-md bg-tide px-3 py-2 text-sm leading-6 text-white"
            }
          >
            <span className="mb-0.5 block text-[11px] font-semibold opacity-70">
              {message.role === "assistant" ? "הצ׳אט של האתר" : "אורי בן דוד"}
            </span>
            {message.text}
          </p>
        ))}
      </div>
      {remaining > 0 ? (
        <button
          type="button"
          onClick={onMore}
          className="mt-3 inline-flex h-10 items-center rounded-md border border-tide px-4 text-sm font-semibold text-tide"
        >
          ההודעה הבאה
        </button>
      ) : (
        <p className="mt-3 text-sm text-moss">הלקוח סיים. הפרטים עוברים למילוי המסמך.</p>
      )}
    </div>
  );
}

function FilledForm({ corrected }: { corrected: boolean }) {
  return (
    <dl className="divide-y divide-line rounded-md border border-line text-sm">
      {FIELDS.map((field) => {
        const value = field.gap && corrected ? "4" : field.value;
        const source = field.gap && corrected ? "תוקן על ידי עו״ד נועה שרון" : field.source;
        const open = field.gap && !corrected;
        return (
          <div key={field.label} className={`flex items-baseline justify-between gap-3 px-3 py-2 ${open ? "bg-[#fbf6f1]" : ""}`}>
            <dt className="text-mist">{field.label}</dt>
            <dd className="text-left">
              {value ? (
                <span className="font-semibold text-ink" dir={/\d/.test(value) ? "ltr" : "rtl"}>
                  {value}
                </span>
              ) : (
                <span className="font-semibold text-clay">ריק</span>
              )}
              <span className="block text-[11px] text-mist">{source}</span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

function Review({
  corrected,
  signed,
  onCorrect,
  onSign,
}: {
  corrected: boolean;
  signed: boolean;
  onCorrect: () => void;
  onSign: () => void;
}) {
  return (
    <div>
      <FilledForm corrected={corrected} />
      {signed ? (
        <div className="mt-4 rounded-md border border-[#bcdcc8] bg-[#f1f8f3] p-4">
          <p className="font-semibold text-moss">אורי חתם מרחוק. הקובץ חזר לתיק.</p>
          <ul className="mt-2 space-y-1 text-sm leading-6 text-ink">
            <li>הטופס המלא, אחרי תיקון הדירה.</li>
            <li>חתימה מהטלפון, בלי הגעה למשרד.</li>
            <li>העובד לא הקליד את הפרטים שהלקוח מסר.</li>
          </ul>
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap gap-2">
          {corrected ? (
            <button
              type="button"
              onClick={onSign}
              className="inline-flex h-10 items-center rounded-md bg-tide px-4 text-sm font-semibold text-white"
            >
              שליחה לחתימה מרחוק
            </button>
          ) : (
            <button
              type="button"
              onClick={onCorrect}
              className="inline-flex h-10 items-center rounded-md bg-tide px-4 text-sm font-semibold text-white"
            >
              תיקון המשרד: דירה 4
            </button>
          )}
        </div>
      )}
    </div>
  );
}

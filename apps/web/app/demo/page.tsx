import type { Metadata } from "next";

import { LegalFooter } from "@/app/(legal)/legal-footer";
import { LawyerGuide } from "@/components/lawyer-guide";

import { DemoStart } from "./demo-start";

const WHATSAPP = "972547302757";
const WHATSAPP_TEXT = "היי, ראיתי את הדמו של DocFlow ואשמח לשמוע עוד";

export const metadata: Metadata = {
  title: "דוגמה — משרד עורכי דין — DocFlow",
};

export default function DemoPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10">
        <p className="text-sm font-semibold text-tide">DocFlow</p>
        <h1 className="mt-2 text-3xl font-bold text-ink">איך משרד עורכי דין סוגר מסמך מרחוק</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-ink">
          דוגמה אחת, כדי לראות את הסדר: המשרד שם את המסמך, הלקוח עונה בקישור, המערכת ממלאה, עורכת הדין מתקנת, והלקוח חותם.
        </p>
        <p className="mt-2 text-sm">
          <a
            className="text-tide underline-offset-2 hover:underline"
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(WHATSAPP_TEXT)}`}
          >
            דברו איתנו בוואטסאפ: 054-7302757
          </a>
        </p>
        <LawyerGuide />
        <section className="mt-10 border-t border-line pt-6">
          <h2 className="text-lg font-bold text-ink">משרד הדגמה</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-mist">
            אחרי הדוגמה אפשר להיכנס למשרד עורכי דין לדוגמה, בלי חשבון. המשרד נמחק אחרי יממה. אין להעלות אליו מידע אמיתי.
          </p>
          <DemoStart />
        </section>
      </main>
      <LegalFooter frame="max-w-5xl px-5" />
    </div>
  );
}

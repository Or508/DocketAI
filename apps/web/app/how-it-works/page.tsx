import type { Metadata } from "next";

import { HowItWorksScreen } from "./how-it-works-screen";

export const metadata: Metadata = {
  title: "איך DocFlow עובד — ייפוי כוח חתום בלי להגיע למשרד",
  description:
    "דוגמה ממשרד עורכי דין: שמים את ייפוי הכוח בתיק, שולחים ללקוח קישור, הוא עונה בצ׳אט ומעלה דף שחסר, המערכת ממלאת רק ממה שנמסר, עורכת הדין מתקנת והלקוח חותם מרחוק.",
};

// Public: no office session is read or needed. Everything on this page is invented sample data.
export default function HowItWorksPage() {
  return <HowItWorksScreen />;
}

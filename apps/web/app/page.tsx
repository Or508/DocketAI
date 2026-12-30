import type { Metadata } from "next";

import { PublicDoor } from "@/components/marketing/public-door";

export const metadata: Metadata = {
  title: "DocFlow — די לרדוף אחרי הלקוח בוואטסאפ",
  description: "קישור אחד ללקוח: פרטים, מסמכים וחתימה. למשרדי עורכי דין, מרפאות שיניים, תיווך ומשאבי אנוש.",
};

export default function Page() {
  return <PublicDoor />;
}

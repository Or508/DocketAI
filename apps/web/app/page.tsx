import type { Metadata } from "next";

import { PublicDoor } from "@/components/marketing/public-door";

export const metadata: Metadata = {
  title: "DocFlow — די לרדוף אחרי הלקוח בוואטסאפ",
  description: "שולחים קישור אחד. הלקוח משלים מה שחסר וחותם. המשרד מקבל תיק מלא.",
};

export default function Page() {
  return <PublicDoor />;
}

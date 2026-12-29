// Kept for a future registered business. The demo pages do not quote these blanks.
// The live site is a presentation, and each legal page says so.
export const OPERATOR = {
  // The legal entity that runs DocFlow, and its registration number (ח.פ. or ע.מ.).
  name: "[שם העסק]",
  registration: "[ח.פ. / ע.מ.]",
  address: "[כתובת למשלוח דואר]",
  email: "[privacy@example.co.il]",
  // רכז/ת נגישות, required by the accessibility regulations.
  accessibilityName: "[שם רכז/ת הנגישות]",
  accessibilityPhone: "[טלפון]",
  accessibilityEmail: "[accessibility@example.co.il]",
  // The court the terms point to.
  court: "[תל אביב-יפו]",
} as const;

// The date each page was last changed. Update it with every change to that page's text.
export const UPDATED = {
  privacy: "5 בדצמבר 2026",
  terms: "5 בדצמבר 2026",
  accessibility: "5 בדצמבר 2026",
} as const;

export function isDraft(): boolean {
  return Object.values(OPERATOR).some((value) => value.startsWith("["));
}

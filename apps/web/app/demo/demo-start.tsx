"use client";

import { useState } from "react";

export function DemoStart() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function start() {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/demo/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scenario: "law" }),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { detail?: unknown } | null;
        setError(typeof body?.detail === "string" ? body.detail : "הפעולה לא הצליחה. נסו שוב.");
        setBusy(false);
        return;
      }
      window.location.assign("/cases");
    } catch {
      setError("לא ניתן להגיע לשירות. נסו שוב.");
      setBusy(false);
    }
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={() => void start()}
        disabled={busy}
        className="inline-flex h-11 items-center rounded-md border border-tide bg-white px-5 text-sm font-semibold text-tide disabled:opacity-60"
      >
        כניסה למשרד הדגמה
      </button>
      {error ? (
        <p role="alert" className="mt-3 text-sm text-clay">
          {error}
        </p>
      ) : null}
    </div>
  );
}

"use client";

import type { CaseWorkspace } from "@docketai/shared-types";
import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { FIELD_LABEL } from "@/lib/filing";

export function ChatPanel({
  workspace,
  busy = false,
  liveReply = null,
  onSend,
}: {
  workspace: Pick<CaseWorkspace, "messages" | "missing_fields">;
  busy?: boolean;
  liveReply?: string | null;
  onSend?: (message: string) => Promise<void>;
}) {
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState<string | null>(null);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [workspace.messages.length, liveReply, pending]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const message = draft.trim();
    if (!message || !onSend) return;
    setDraft("");
    setPending(message);
    try {
      await onSend(message);
    } finally {
      setPending(null);
    }
  }

  return (
    <aside className="flex h-[32rem] flex-col rounded-lg border border-line bg-[#fbf8f2] shadow-card">
      <div className="border-b border-line px-4 py-4">
        <h2 className="font-serif text-2xl">מה הלקוח ענה</h2>
        <p className="mt-1 text-sm leading-6 text-mist">פרט שלא נמסר נשאר ריק. התיקון נעשה בפרטים שמתחת.</p>
      </div>
      <div className="max-h-80 flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {workspace.messages.length === 0 ? (
          <p className="text-sm leading-6 text-mist">עדיין אין תשובות. הן יופיעו כאן אחרי שהלקוח יענה בקישור.</p>
        ) : null}
        {workspace.messages.map((message, index) => (
          <p
            key={`${message.created_at}-${index}`}
            dir="auto"
            className={
              message.role === "assistant"
                ? "text-sm leading-6"
                : "ms-8 rounded-md bg-white px-3 py-2 text-sm leading-6"
            }
          >
            <span className="mb-0.5 block text-[11px] font-semibold text-mist">
              {message.role === "assistant" ? "הצ׳אט" : "הלקוח"}
            </span>
            {message.content}
          </p>
        ))}
        {pending ? (
          <p dir="auto" className="ms-8 rounded-md bg-white px-3 py-2 text-sm leading-6">
            {pending}
          </p>
        ) : null}
        {liveReply !== null ? (
          <p dir="auto" className="text-sm leading-6">
            {liveReply || "…"}
          </p>
        ) : null}
        <div ref={end} />
      </div>
      {workspace.missing_fields.length > 0 ? (
        <div className="flex flex-wrap gap-2 px-4 pb-3">
          {workspace.missing_fields.map((field) => (
            <span key={field.key} className="rounded-full border border-line bg-white px-2 py-1 text-xs text-mist">
              {FIELD_LABEL[field.key] ?? field.label_he ?? field.label}
            </span>
          ))}
        </div>
      ) : workspace.messages.length > 0 ? (
        <p className="px-4 pb-3 text-xs text-moss">כל הפרטים הנדרשים נמסרו.</p>
      ) : null}
      {onSend ? (
      <form onSubmit={submit} className="border-t border-line p-3">
        <Textarea
          dir="auto"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="הודעה ללקוח"
          aria-label="הודעה ללקוח"
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }
          }}
        />
        <Button className="mt-2 w-full" type="submit" disabled={busy || !draft.trim()}>
          שליחה
        </Button>
      </form>
      ) : null}
    </aside>
  );
}

"use client";

import type { ChatMessage, FieldSpec, OfficeContact, PortalMissingPage, PortalView } from "@docketai/shared-types";
import type { FormEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

import { IntegrityPanel } from "@/components/integrity-panel";
import { PdfCanvas } from "@/components/pdf-preview";
import { SignatureForm } from "@/components/signing-modal";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ApiError } from "@/lib/api";
import { FIELD_LABEL, processLabel } from "@/lib/filing";
import { hebrewOfficeError, PORTAL_CONSENT_HE } from "@/lib/hebrew";
import { portalApi, portalCertificateUrl, portalDownloadUrl, portalPreviewUrl } from "@/lib/portal-api";

const RECORDING = "נרשמים מועד החתימה, כתובת הרשת ופרטי הדפדפן על גבי אישור החתימה.";
const REVIEW_AGAIN = "המשרד עדכן את הטופס. נשלח לך אותו שוב לחתימה.";
const NOT_READY = "המשרד עוד משלים את הטופס. כשיהיה מוכן לחתימה נשלח לך הודעה.";
const HEADING_FOCUS = "rounded-sm focus:outline-none focus:ring-2 focus:ring-tide focus:ring-offset-2";

type Step = 1 | 2 | 3 | 4;

const CLIENT_PHASES = ["עונים על מה שחסר", "המשרד בודק", "חותמים"] as const;

function givenName(name: string | null) {
  return name?.trim().split(/\s+/)[0] ?? "";
}

function linkUntil(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("he-IL", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Jerusalem",
  }).format(date);
}

function clientPhase(view: PortalView): 0 | 1 | 2 {
  if (view.state === "completed" || (view.ready_to_sign && !view.waiting_on_office)) return 2;
  if (view.missing_fields.length > 0 || (view.missing_pages?.length ?? 0) > 0) return 0;
  return 1;
}

function derivedStep(view: PortalView): Step {
  if (view.state === "completed") return 4;
  if (view.ready_to_sign && !view.waiting_on_office) return 2;
  return 1;
}

export function PortalViewScreen({ token }: { token: string }) {
  const [view, setView] = useState<PortalView | null>(null);
  const [inactive, setInactive] = useState(false);
  const [revoked, setRevoked] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState<Step>(1);
  const [previewStamp, setPreviewStamp] = useState("");
  const synced = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const doneRef = useRef<HTMLElement>(null);
  const focusStep = useRef(false);

  useEffect(() => {
    if (!focusStep.current) return;
    focusStep.current = false;
    const heading = headingRef.current ?? doneRef.current?.querySelector("h2");
    if (!(heading instanceof HTMLElement)) return;
    heading.tabIndex = -1;
    heading.focus();
  }, [step]);

  const load = useCallback(async () => {
    try {
      const next = await portalApi.view(token);
      setView(next);
      setInactive(false);
      setRevoked(false);
    } catch (error) {
      if (error instanceof ApiError && error.status === 410) {
        setRevoked(true);
        setInactive(false);
        setView(null);
        return;
      }
      if (error instanceof ApiError && error.status === 404) {
        setInactive(true);
        setRevoked(false);
        setView(null);
        return;
      }
      setNotice(hebrewOfficeError(error));
    }
  }, [token]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (!view) return;
    const next = derivedStep(view);
    if (!synced.current) {
      synced.current = true;
      setStep(next);
      return;
    }
    if (next === 4) setStep(4);
    else if (next === 1) setStep(1);
  }, [view]);

  async function sign(png: string) {
    if (!view?.review_digest) return;
    setBusy(true);
    setNotice(null);
    try {
      const next = await portalApi.sign(token, {
        signature_png_base64: png,
        review_digest: view.review_digest,
        consent: true,
      });
      focusStep.current = true;
      setStep(4);
      setView(next);
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        focusStep.current = true;
        setStep(1);
        setNotice(REVIEW_AGAIN);
        await load();
        return;
      }
      setNotice(hebrewOfficeError(error));
    } finally {
      setBusy(false);
    }
  }

  if (revoked) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16">
        <h1 className="font-serif text-3xl">הקישור בוטל</h1>
        <p className="mt-3 text-sm leading-7">המשרד ביטל את קישור החתימה כדי לעדכן פרטים. פנו למשרד לקבלת קישור חדש.</p>
      </main>
    );
  }

  if (inactive) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16">
        <h1 className="font-serif text-3xl">הקישור הזה כבר לא פעיל</h1>
        <p className="mt-3 text-sm leading-7">ייתכן שהטופס כבר נחתם או שתוקף הקישור פג. לקבלת קישור חדש פנו למשרד.</p>
      </main>
    );
  }

  if (!view) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16">
        <p className="text-sm text-ink" role="status">
          {notice ?? "טוען את הטופס."}
        </p>
      </main>
    );
  }

  const ready = view.ready_to_sign && !view.waiting_on_office;
  const phase = clientPhase(view);
  const reasons = view.empty_reasons ?? {};
  const edits = new Set(view.office_edits ?? []);
  const asked = view.missing_fields[0];
  const pages = view.missing_pages ?? [];

  return (
    <main className="mx-auto flex min-w-0 max-w-3xl flex-col gap-5 overflow-x-clip px-4 py-8">
      <header>
        <p className="text-sm font-semibold text-tide">{view.office?.name ?? "המשרד"}</p>
        <h1 className="font-serif text-4xl">{processLabel(view.process.name, view.process.name)}</h1>
        <SentBy office={view.office} />
        {view.client_name ? <p className="mt-2 text-lg">{view.client_name}</p> : null}
        {phase === 0 ? (
          <p className="mt-3 text-sm leading-7">עוד חסר. כשתסיים, המשרד בודק, ורק אז נפתחת החתימה.</p>
        ) : null}
      </header>
      <p className="sr-only" role="status">
        {view.state === "completed" ? "המסמך נחתם." : CLIENT_PHASES[phase]}
      </p>
      <ol aria-label="שלבי הקישור" className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-3">
        {CLIENT_PHASES.map((label, index) => {
          const current = view.state !== "completed" && phase === index;
          const done = view.state === "completed" || phase > index;
          const locked = index === 2 && phase < 2;
          return (
            <li
              key={label}
              className={`rounded-md border px-3 py-2 text-center font-semibold leading-5 ${current ? "border-tide bg-tide text-white" : done ? "border-moss bg-[#e7f5ee] text-[#0d4a2e]" : "border-ink/15 bg-white text-ink"}`}
              aria-current={current ? "step" : undefined}
            >
              {done ? "✓ " : `${index + 1}. `}
              {label}
              {locked ? <span className="mt-1 block text-xs font-medium">נפתח אחרי שהמשרד מסיים</span> : null}
            </li>
          );
        })}
      </ol>
      {notice ? (
        <p
          className={`rounded-md border px-4 py-3 text-sm font-semibold ${
            notice.startsWith("המסמך התקבל")
              ? "border-moss bg-[#e7f3ea] text-[#145c38]"
              : "border-amberink bg-[#fbf3e4] text-[#4a3208]"
          }`}
          role={notice.startsWith("המסמך התקבל") ? "status" : "alert"}
        >
          {notice}
        </p>
      ) : null}
      {step === 1 && phase === 1 ? (
        <section className="rounded-lg border border-ink/15 bg-white p-6 shadow-card">
          <h2 ref={headingRef} tabIndex={-1} className={`font-serif text-3xl ${HEADING_FOCUS}`}>
            המשרד בודק
          </h2>
          <p className="mt-3 text-sm leading-7">
            תודה{givenName(view.client_name) ? `, ${givenName(view.client_name)}` : ""}. {view.office?.name ?? "המשרד"} עובר על הטופס. נשלח לך הודעה כשאפשר לחתום.
          </p>
          <details className="mt-4 rounded-md border border-ink/10 px-3 py-3">
            <summary className="cursor-pointer font-semibold">השיחה</summary>
            <ClientChat
              token={token}
              messages={view.messages}
              missing={[]}
              asked={undefined}
              readOnly
              onResult={(next) => {
                setView(next);
                setPreviewStamp(String(Date.now()));
                setNotice(null);
              }}
              onError={setNotice}
            />
          </details>
          <p className="mt-4 font-semibold">מה מסרת</p>
          <ul className="mt-2 space-y-2">
            {view.process.required_fields
              .filter((field) => (view.field_values[field.key] ?? "").trim())
              .map((field) => (
                <li key={field.key} className="text-sm leading-6">
                  <span className="font-semibold">{FIELD_LABEL[field.key] ?? field.label_he ?? field.label}: </span>
                  <span dir="auto">{view.field_values[field.key]}</span>
                </li>
              ))}
          </ul>
          {Object.keys(reasons).length > 0 ? <EmptyReasons view={view} reasons={reasons} /> : null}
          <p className="mt-6 text-sm leading-7">החתימה נפתחת אחרי שהמשרד מסיים.</p>
        </section>
      ) : null}
      {step === 1 && phase === 0 ? (
        <section className="rounded-lg border border-ink/15 bg-white p-6 shadow-card">
          <h2 ref={headingRef} tabIndex={-1} className={`font-serif text-3xl ${HEADING_FOCUS}`}>
            מה עוד חסר
          </h2>
          {view.state === "open" ? (
            <ClientChat
              token={token}
              messages={view.messages}
              missing={view.missing_fields}
              pages={pages}
              asked={asked}
              onResult={(next) => {
                setView(next);
                setPreviewStamp(String(Date.now()));
                setNotice(null);
              }}
              onError={setNotice}
            />
          ) : null}
          <p className="mt-6 text-sm leading-7">{NOT_READY}</p>
        </section>
      ) : null}
      {ready && step !== 4 ? (
        <section className="min-w-0 rounded-lg border border-ink/15 bg-white p-4 shadow-card">
          <h2 ref={headingRef} tabIndex={-1} className={`font-serif text-2xl ${HEADING_FOCUS}`}>
            {processLabel(view.process.name, view.process.name)} מוכן לחתימה
          </h2>
          <div className="mt-4 min-w-0 overflow-hidden">
            <ul className="mb-4 grid gap-2">
              {view.process.required_fields
                .filter((field) => edits.has(field.key))
                .map((field) => (
                  <li key={field.key} className="text-sm">
                    <span className="font-semibold">{FIELD_LABEL[field.key] ?? field.label_he ?? field.label}: </span>
                    <span dir="auto">{view.field_values[field.key]}</span>
                    <span className="block text-xs text-mist">עודכן על ידי {view.office?.name ?? "המשרד"}</span>
                  </li>
                ))}
            </ul>
            <PdfCanvas url={portalPreviewUrl(token)} refreshKey={`${view.review_digest ?? ""}:${previewStamp}`} />
          </div>
          <div className="mt-4">
            <SignatureForm
              busy={busy}
              consentLabel={PORTAL_CONSENT_HE}
              notice={RECORDING}
              alert={notice}
              caption="חתום כאן באצבע"
              clearLabel="למחוק ולחתום שוב"
              actionLabel="לחתום"
              busyLabel="חותם…"
              onSign={sign}
            />
          </div>
        </section>
      ) : null}
      {step === 4 && view.seal ? (
        <section ref={doneRef}>
          <IntegrityPanel
            seal={view.seal}
            downloadExpiresAt={view.download_expires_at}
            signedPdfUrl={portalDownloadUrl(token)}
            certificateUrl={portalCertificateUrl(token)}
            fields={view.process.required_fields}
          />
        </section>
      ) : null}
      {view.state !== "completed" && view.expires_at ? (
        <footer className="text-sm leading-6 text-mist">
          <p>
            הקישור פתוח עד <span dir="ltr">{linkUntil(view.expires_at)}</span>
          </p>
        </footer>
      ) : null}
    </main>
  );
}

function EmptyReasons({ view, reasons }: { view: PortalView; reasons: Record<string, string> }) {
  return (
    <div className="mt-4 rounded-md bg-[#fbf3f0] p-4">
      <p className="font-semibold">נשאר ריק</p>
      <ul className="mt-2 space-y-2">
        {Object.entries(reasons).map(([key, reason]) => {
          const field = view.process.required_fields.find((item) => item.key === key);
          return (
            <li key={key} className="text-sm leading-6">
              <span className="font-semibold">{field ? FIELD_LABEL[field.key] ?? field.label_he ?? field.label : key}</span>
              <span className="mx-2">ריק</span>
              <span className="block text-mist">{reason}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ClientChat({
  token,
  messages,
  missing,
  pages = [],
  asked,
  readOnly = false,
  onResult,
  onError,
}: {
  token: string;
  messages: ChatMessage[];
  missing: FieldSpec[];
  pages?: PortalMissingPage[];
  asked: FieldSpec | undefined;
  readOnly?: boolean;
  onResult: (view: PortalView) => void;
  onError: (message: string) => void;
}) {
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState<string | null>(null);
  const [live, setLive] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [receipts, setReceipts] = useState<{ name: string; label: string }[]>([]);
  const end = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const page = pages[0];

  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages.length, pending, live, receipts.length]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const message = draft.trim();
    if (!message || sending) return;
    setDraft("");
    setPending(message);
    setSending(true);
    setLive("");
    try {
      const next = await portalApi.streamChat(token, message, setLive);
      onResult(next);
      setPending(null);
      setLive(null);
    } catch (error) {
      onError(hebrewOfficeError(error));
      setLive(null);
    } finally {
      setSending(false);
    }
  }

  async function uploadPage(file: File) {
    if (!page || sending) return;
    setSending(true);
    try {
      const next = await portalApi.uploadDocument(token, page.type_key, file);
      if (next) onResult(next);
      setReceipts((current) => [...current, { name: file.name, label: page.label }]);
    } catch (error) {
      onError(hebrewOfficeError(error));
    } finally {
      setSending(false);
    }
  }

  async function declineAsked() {
    if (!asked || sending) return;
    setSending(true);
    try {
      onResult(await portalApi.decline(token, asked.key));
    } catch (error) {
      onError(hebrewOfficeError(error));
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="mt-5 rounded-md border border-ink/15 bg-[#fbf8f2] p-4">
      <p className="font-semibold">הצ׳אט של הקישור</p>
      <div className="mt-3 max-h-72 space-y-2 overflow-y-auto" aria-live="polite">
        {messages.map((message, index) => (
          <p
            key={`${message.created_at}-${index}`}
            dir="auto"
            className={
              message.role === "assistant"
                ? "max-w-[90%] rounded-md bg-white px-3 py-2 text-sm leading-6"
                : "mr-auto max-w-[90%] rounded-md bg-tide px-3 py-2 text-sm leading-6 text-white"
            }
          >
            {message.content}
          </p>
        ))}
        {pending ? <p className="mr-auto max-w-[90%] rounded-md bg-tide px-3 py-2 text-sm leading-6 text-white">{pending}</p> : null}
        {live !== null ? <p className="max-w-[90%] rounded-md bg-white px-3 py-2 text-sm leading-6">{live || "…"}</p> : null}
        {page && !readOnly ? (
          <div className="max-w-[90%] rounded-md bg-white px-3 py-2 text-sm leading-6">
            <p>חסר לנו {page.label}. אפשר לצלם ולהעלות כאן.</p>
            <Button type="button" className="mt-2 min-h-11" disabled={sending} onClick={() => fileRef.current?.click()}>
              צילום או העלאה
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*,application/pdf"
              capture="environment"
              className="sr-only"
              aria-label={`צילום או העלאה של ${page.label}`}
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                if (file) void uploadPage(file);
              }}
            />
          </div>
        ) : null}
        {receipts.map((item, index) => (
          <div key={`${item.name}-${index}`} className="space-y-2">
            <p className="mr-auto max-w-[90%] rounded-md bg-tide px-3 py-2 text-sm leading-6 text-white">{item.name}</p>
            <p className="max-w-[90%] rounded-md bg-white px-3 py-2 text-sm leading-6">קיבלנו את {item.label}.</p>
          </div>
        ))}
        <div ref={end} />
      </div>
      {missing.length > 0 || pages.length > 0 ? (
        <div className="mt-3">
          <p className="text-xs font-semibold text-mist">עוד חסר</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {missing.map((field) => (
              <li key={field.key} className="rounded-full border border-line bg-white px-2 py-1 text-xs text-mist">
                {FIELD_LABEL[field.key] ?? field.label_he ?? field.label}
              </li>
            ))}
            {pages.map((item) => (
              <li key={item.type_key} className="rounded-full border border-line bg-white px-2 py-1 text-xs text-mist">
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {readOnly ? null : (
      <form className="mt-3 flex flex-col gap-2" onSubmit={(event) => void submit(event)}>
        <label className="sr-only" htmlFor="client-chat">
          תשובה לצ׳אט
        </label>
        <Textarea
          id="client-chat"
          value={draft}
          disabled={sending}
          placeholder="התשובה"
          onChange={(event) => setDraft(event.target.value)}
        />
        <Button type="submit" className="min-h-11" disabled={sending || draft.trim() === ""}>
          {sending ? "שולח…" : "שליחה"}
        </Button>
        {asked ? (
          <Button type="button" variant="outline" className="min-h-11" disabled={sending} onClick={() => void declineAsked()}>
            אין לי את זה כרגע
          </Button>
        ) : null}
      </form>
      )}
    </div>
  );
}

function SentBy({ office }: { office: OfficeContact | null }) {
  if (!office) return null;
  const phone = office.phone?.trim() || null;
  const email = office.email?.trim() || null;
  return (
    <div className="mt-2 text-sm leading-6">
      <p>נשלח אליך מ{office.name}</p>
      {phone || email ? (
        <p className="mt-1 flex min-w-0 flex-wrap gap-x-2 gap-y-1">
          <span>לשאלות</span>
          {phone ? (
            <a className="break-all underline-offset-2 hover:underline" dir="ltr" href={`tel:${phone}`}>
              {phone}
            </a>
          ) : null}
          {email ? (
            <a className="min-w-0 break-all underline-offset-2 hover:underline" dir="ltr" href={`mailto:${email}`}>
              {email}
            </a>
          ) : null}
        </p>
      ) : null}
    </div>
  );
}


"use client";

import { useState } from "react";
import { site } from "@/data/site";

type Props = {
  idPrefix: string;
  selectLabel: string;
  options: string[];
  submitLabel: string;
  card?: boolean;
};

// Where form submissions go.
// - If NEXT_PUBLIC_FORM_ENDPOINT is set (for example a Formspree form URL,
//   https://formspree.io/f/xxxxxxx), the form posts there and shows a
//   confirmation on the page.
// - If it isn't set, submitting opens the visitor's email app with the
//   message filled in, addressed to the email in data/site.ts.
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm({ idPrefix, selectLabel, options, submitLabel, card = false }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [choice, setChoice] = useState(options[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = `Website enquiry: ${choice}`;

    if (!FORM_ENDPOINT) {
      const body = `Name: ${name}\nPhone / WhatsApp: ${phone}\n${selectLabel}: ${choice}\n\n${message}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, phone, [selectLabel]: choice, message, _subject: subject }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setName("");
      setPhone("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className={`form ${card ? "form--card" : ""}`} role="status">
        <h3 className="display" style={{ fontSize: 26 }}>
          Thanks, we&apos;ve got your message
        </h3>
        <p className="form__hint" style={{ fontSize: 18 }}>
          We&apos;ll call or WhatsApp you soon. If it&apos;s urgent, call {site.phone}.
        </p>
      </div>
    );
  }

  return (
    <form className={`form ${card ? "form--card" : ""}`} onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor={`${idPrefix}-name`}>Your name</label>
        <input id={`${idPrefix}-name`} type="text" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor={`${idPrefix}-phone`}>Phone or WhatsApp</label>
        <input id={`${idPrefix}-phone`} type="tel" autoComplete="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor={`${idPrefix}-choice`}>{selectLabel}</label>
        <select id={`${idPrefix}-choice`} value={choice} onChange={(e) => setChoice(e.target.value)}>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor={`${idPrefix}-message`}>
          Anything else? <span style={{ fontWeight: 400, color: "var(--muted)" }}>(optional)</span>
        </label>
        <textarea id={`${idPrefix}-message`} rows={3} value={message} onChange={(e) => setMessage(e.target.value)} />
      </div>
      {status === "error" && (
        <p className="form__error" role="alert">
          Your message didn&apos;t send. Check your connection and try again, or call us on {site.phone}.
        </p>
      )}
      <button type="submit" className="btn btn--primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : submitLabel}
      </button>
    </form>
  );
}

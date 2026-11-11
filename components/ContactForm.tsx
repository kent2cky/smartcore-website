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

// No backend yet: submitting opens the visitor's email app with the
// message filled in. Swap handleSubmit for a form service (Formspree,
// Netlify Forms, an API route) when one is chosen.
export default function ContactForm({ idPrefix, selectLabel, options, submitLabel, card = false }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [choice, setChoice] = useState(options[0]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = `Website enquiry: ${choice}`;
    const body = `Name: ${name}\nPhone / WhatsApp: ${phone}\n${selectLabel}: ${choice}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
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
      <button type="submit" className="btn btn--primary">
        {submitLabel}
      </button>
    </form>
  );
}

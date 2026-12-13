"use client";

import { useState } from "react";
import { site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

type Props = { safaris: string[] };

// No backend needed: the enquiry opens WhatsApp (or email) with the
// details pre-filled, so the guest reaches you instantly.
export default function ContactForm({ safaris }: Props) {
  const [form, setForm] = useState({ name: "", phone: "", safari: "", date: "", guests: "2", message: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const text = () =>
    [
      `Hi ${site.name}, I'd like to book a safari.`,
      `Name: ${form.name}`,
      form.phone && `Phone: ${form.phone}`,
      form.safari && `Safari: ${form.safari}`,
      form.date && `Date: ${form.date}`,
      `Guests: ${form.guests}`,
      form.message && `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");

  return (
    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(whatsappLink(text()), "_blank", "noopener,noreferrer");
      }}
    >
      <h3>Send a quick enquiry</h3>
      <div className="contact-form__grid">
        <label>
          <span>Your name</span>
          <input required value={form.name} onChange={set("name")} placeholder="e.g. Priya Sharma" autoComplete="name" />
        </label>
        <label>
          <span>Phone</span>
          <input value={form.phone} onChange={set("phone")} placeholder="+91" autoComplete="tel" inputMode="tel" />
        </label>
        <label>
          <span>Safari</span>
          <select value={form.safari} onChange={set("safari")}>
            <option value="">Not sure yet</option>
            {safaris.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Date</span>
          <input type="date" value={form.date} onChange={set("date")} />
        </label>
        <label>
          <span>Guests</span>
          <input type="number" min={1} max={40} value={form.guests} onChange={set("guests")} />
        </label>
        <label className="contact-form__full">
          <span>Message</span>
          <textarea rows={3} value={form.message} onChange={set("message")} placeholder="Hotel pick-up, stay, food preferences…" />
        </label>
      </div>
      <div className="contact-form__actions">
        <button type="submit" className="btn btn--whatsapp">
          <WhatsAppIcon className="btn__icon" /> Send on WhatsApp
        </button>
        <a
          className="btn btn--ghost"
          href={`mailto:${site.email}?subject=${encodeURIComponent("Safari enquiry")}&body=${encodeURIComponent(text())}`}
        >
          Send by email
        </a>
      </div>
    </form>
  );
}

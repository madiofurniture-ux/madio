import React, { useState } from "react";
import { CheckCircle, Mail, MessageCircle, Send } from "lucide-react";
import { enquiryText, sendEnquiry, type Enquiry } from "../lib/enquiry";
import { mailtoLink, whatsappLink, EMAIL } from "../data/business";

// One enquiry form for the group pages (For Architects, Visit, Contact).
// Fields are described as data; name, phone and email are always present.
// On submit the enquiry goes to the enquiry sheet (src/lib/enquiry.ts). When
// that isn't possible the visitor gets the same enquiry ready to send on
// WhatsApp or by email, so no lead is lost and nothing pretends to be sent.

export interface LeadField {
  name: string;
  label: string;
  type?: "text" | "date" | "select" | "textarea";
  required?: boolean;
  options?: string[];
  placeholder?: string;
  /** Default value (e.g. "India" for country). */
  initial?: string;
  /** Span both columns on wide screens. */
  wide?: boolean;
}

export interface LeadFormProps {
  id?: string;
  title: string;
  intro?: string;
  subject: string;
  source: string;
  /** Fixed "interested in" value, or the name of a field whose value is used. */
  interestedIn: string | { field: string };
  fields: LeadField[];
  emailRequired?: boolean;
  submitLabel: string;
  successTitle: string;
  successText: string;
}

const inputClass =
  "w-full border border-[#EBE8E2] px-4 py-3 text-sm bg-[#F4F1EA] focus:bg-white focus:outline-none focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] rounded-[4px] transition-colors duration-300 font-light text-[#121212] placeholder-[#6B6B6B]/60";
const labelClass = "text-[10px] uppercase tracking-wider text-[#6B6B6B] font-sans font-semibold";

export const LeadForm: React.FC<LeadFormProps> = ({
  id,
  title,
  intro,
  subject,
  source,
  interestedIn,
  fields,
  emailRequired = false,
  submitLabel,
  successTitle,
  successText,
}) => {
  const initial: Record<string, string> = { name: "", phone: "", email: "" };
  for (const f of fields) initial[f.name] = f.initial ?? (f.type === "select" && f.options ? f.options[0] : "");

  const [values, setValues] = useState<Record<string, string>>(initial);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "fallback">("idle");
  const [website, setWebsite] = useState(""); // honeypot: real visitors never see or fill it

  const set = (name: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [name]: e.target.value }));

  const enquiry = (): Enquiry => ({
    name: values.name.trim(),
    phone: values.phone.trim(),
    email: values.email.trim(),
    subject,
    source,
    interestedIn: typeof interestedIn === "string" ? interestedIn : values[interestedIn.field] || "General",
    details: fields
      .filter((f) => f.type !== "textarea" && f.name !== (typeof interestedIn === "string" ? "" : interestedIn.field))
      .map((f) => [f.label, values[f.name] ?? ""] as [string, string]),
    message: fields.filter((f) => f.type === "textarea").map((f) => values[f.name]).join("\n\n"),
  });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (website) return setStatus("sent"); // bot: drop quietly
    setStatus("sending");
    const result = await sendEnquiry(enquiry());
    setStatus(result === "sent" ? "sent" : "fallback");
  };

  const text = status === "fallback" || status === "sent" ? enquiryText(enquiry()) : "";

  return (
    <div id={id} className="relative bg-white border border-[#EBE8E2] p-6 md:p-10 scroll-mt-28">
      {status === "sent" ? (
        <div className="text-center py-12 flex flex-col items-center gap-5" role="status">
          <CheckCircle size={44} className="text-[#C5A059]" />
          <h2 className="text-2xl font-serif font-light text-[#121212]">{successTitle}</h2>
          <p className="text-sm text-[#6B6B6B] font-light max-w-md leading-relaxed">{successText}</p>
          <a
            href={whatsappLink(text)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-sans text-[#121212] hover:text-[#C5A059]"
          >
            <MessageCircle size={14} /> Need an answer sooner? WhatsApp us
          </a>
        </div>
      ) : status === "fallback" ? (
        <div className="py-8 flex flex-col gap-5" role="status">
          <h2 className="text-2xl font-serif font-light text-[#121212]">One more step to reach us</h2>
          <p className="text-sm text-[#6B6B6B] font-light leading-relaxed">
            We couldn't send the form from this page just now. Your details are written out below:
            send them on WhatsApp or by email and the team will reply.
          </p>
          <pre className="whitespace-pre-wrap text-xs text-[#121212] bg-[#F4F1EA] border border-[#EBE8E2] p-4 font-sans leading-relaxed">
            {text}
          </pre>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={whatsappLink(text)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-sans font-medium hover:bg-[#128C7E] transition-colors"
            >
              <MessageCircle size={15} /> Send on WhatsApp
            </a>
            <a
              href={mailtoLink(subject, text)}
              className="inline-flex items-center justify-center gap-2 bg-[#121212] text-white px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-sans font-medium hover:bg-[#C5A059] transition-colors"
            >
              <Mail size={15} /> Email {EMAIL}
            </a>
          </div>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="self-start text-[11px] uppercase tracking-[0.2em] font-sans text-[#6B6B6B] hover:text-[#121212]"
          >
            Edit details
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="space-y-6">
          <div>
            <h2 className="text-2xl font-serif font-light text-[#121212]">{title}</h2>
            {intro && <p className="mt-2 text-sm text-[#6B6B6B] font-light leading-relaxed">{intro}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label className="flex flex-col gap-2">
              <span className={labelClass}>Full name *</span>
              <input name="name" required autoComplete="name" value={values.name} onChange={set("name")} className={inputClass} />
            </label>
            <label className="flex flex-col gap-2">
              <span className={labelClass}>Mobile / WhatsApp *</span>
              <input
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="+91 …"
                pattern="\+?[0-9 ]{7,20}"
                title="A phone number with country code, e.g. +91 98xxxxxxxx"
                value={values.phone}
                onChange={set("phone")}
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-2 md:col-span-2">
              <span className={labelClass}>Email{emailRequired ? " *" : ""}</span>
              <input
                name="email"
                type="email"
                required={emailRequired}
                autoComplete="email"
                value={values.email}
                onChange={set("email")}
                className={inputClass}
              />
            </label>

            {fields.map((f) => (
              <label key={f.name} className={`flex flex-col gap-2 ${f.wide || f.type === "textarea" ? "md:col-span-2" : ""}`}>
                <span className={labelClass}>
                  {f.label}
                  {f.required ? " *" : ""}
                </span>
                {f.type === "select" ? (
                  <select name={f.name} required={f.required} value={values[f.name]} onChange={set(f.name)} className={inputClass}>
                    {f.options?.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                ) : f.type === "textarea" ? (
                  <textarea
                    name={f.name}
                    rows={4}
                    required={f.required}
                    placeholder={f.placeholder}
                    value={values[f.name]}
                    onChange={set(f.name)}
                    className={`${inputClass} resize-none`}
                  />
                ) : (
                  <input
                    name={f.name}
                    type={f.type === "date" ? "date" : "text"}
                    required={f.required}
                    placeholder={f.placeholder}
                    value={values[f.name]}
                    onChange={set(f.name)}
                    className={inputClass}
                  />
                )}
              </label>
            ))}
          </div>

          {/* Honeypot — hidden from people and screen readers */}
          <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
            <label>
              Website
              <input tabIndex={-1} autoComplete="off" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </label>
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full bg-[#C5A059] text-white py-4 text-xs uppercase tracking-[0.25em] font-sans font-semibold hover:bg-[#121212] transition-colors duration-300 flex items-center justify-center gap-2 rounded-[4px] disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : submitLabel}
            <Send size={12} />
          </button>
          <p className="text-[11px] text-[#6B6B6B] font-light leading-relaxed">
            We use these details only to reply to your enquiry. Prefer to talk now?{" "}
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-[#121212] underline hover:text-[#C5A059]">
              WhatsApp us
            </a>
            .
          </p>
        </form>
      )}
    </div>
  );
};

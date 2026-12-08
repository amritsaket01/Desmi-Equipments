"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import {
  FIELD_LIMITS,
  REQUIREMENT_OPTIONS,
  validateEnquiry,
  type EnquiryInput,
} from "@/lib/enquiry";

type Status = "idle" | "submitting" | "success" | "error";

const EMPTY_FORM: EnquiryInput = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  requirement: "",
  message: "",
};

type FieldErrors = Partial<Record<keyof EnquiryInput | "form", string>>;

const FIELD_ORDER: (keyof EnquiryInput)[] = [
  "fullName",
  "company",
  "email",
  "phone",
  "requirement",
  "message",
];

export function ContactForm() {
  const [form, setForm] = useState<EnquiryInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [reference, setReference] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const update = (field: keyof EnquiryInput, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined, form: undefined }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerMessage("");

    const validation = validateEnquiry(form);
    if (!validation.data) {
      setErrors(validation.errors);
      setStatus("error");
      setServerMessage("Please review the highlighted fields before sending.");
      const firstField = FIELD_ORDER.find((field) => validation.errors[field]);
      if (firstField) {
        document.getElementById(firstField)?.focus();
      }
      return;
    }

    setStatus("submitting");
    setErrors({});

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...validation.data, website: honeypot }),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        reference?: string;
        message?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !result.ok) {
        setErrors(result.errors ?? {});
        setStatus("error");
        setServerMessage(
          result.message ??
            "We could not send your enquiry. Please call +91 98190 09963 or email soumit@desmi.net.",
        );
        return;
      }

      setReference(result.reference ?? "");
      setStatus("success");
      setForm(EMPTY_FORM);
    } catch {
      setStatus("error");
      setServerMessage(
        "The enquiry could not be sent because of a connection problem. Please call +91 98190 09963 or email soumit@desmi.net.",
      );
    }
  };

  if (status === "success") {
    return (
      <div
        className="glass rounded-xl p-6 sm:p-8"
        role="status"
        aria-live="polite"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-sky/12 text-sky-deep">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-[1.4rem] leading-snug">Enquiry received</h3>
        <p className="mt-3 text-[0.96rem] leading-relaxed text-ink">
          Thank you. Your requirement has been recorded with our team and a member of our
          engineering team will review it. For urgent requirements, please call{" "}
          <a
            href="tel:+919819009963"
            className="font-semibold text-navy underline decoration-sky decoration-2 underline-offset-2"
          >
            +91 98190 09963
          </a>
          .
        </p>
        {reference ? (
          <p className="mt-5 rounded-xl border border-dashed border-navy/25 bg-white/60 px-4 py-3 font-display text-[0.86rem] font-bold tracking-[0.06em] text-navy">
            Enquiry reference: <span className="text-sky-deep">{reference}</span>
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setReference("");
          }}
          className="btn-outline mt-6 w-full sm:w-auto"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const isSubmitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} noValidate className="glass rounded-xl p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-[1.45rem] leading-tight">Send a manufacturing enquiry</h2>
          <p className="mt-2 text-[0.92rem] leading-relaxed text-ink">
            Share your drawing reference, material or scope and our team will respond
            directly. Fields marked * are required.
          </p>
        </div>
      </div>

      {status === "error" && serverMessage ? (
        <div
          className="mt-5 flex items-start gap-3 rounded-xl border-l-4 border-sky bg-mist/90 px-4 py-3 text-[0.9rem] text-navy"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-sky" aria-hidden="true" />
          <p>{serverMessage}</p>
        </div>
      ) : null}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="field-label">
            Full name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            maxLength={FIELD_LIMITS.fullName}
            value={form.fullName}
            onChange={(event) => update("fullName", event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className={`field ${errors.fullName ? "border-sky" : ""}`}
            placeholder="Your name"
          />
          {errors.fullName ? (
            <p id="fullName-error" className="mt-1.5 text-[0.8rem] font-medium text-sky-deep">
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="company" className="field-label">
            Company name *
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={FIELD_LIMITS.company}
            value={form.company}
            onChange={(event) => update("company", event.target.value)}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "company-error" : undefined}
            className={`field ${errors.company ? "border-sky" : ""}`}
            placeholder="Company / organisation"
          />
          {errors.company ? (
            <p id="company-error" className="mt-1.5 text-[0.8rem] font-medium text-sky-deep">
              {errors.company}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="field-label">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={FIELD_LIMITS.email}
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={`field ${errors.email ? "border-sky" : ""}`}
            placeholder="name@company.com"
          />
          {errors.email ? (
            <p id="email-error" className="mt-1.5 text-[0.8rem] font-medium text-sky-deep">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="phone" className="field-label">
            Phone *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={FIELD_LIMITS.phone}
            value={form.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={`field ${errors.phone ? "border-sky" : ""}`}
            placeholder="+91 00000 00000"
          />
          {errors.phone ? (
            <p id="phone-error" className="mt-1.5 text-[0.8rem] font-medium text-sky-deep">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="requirement" className="field-label">
            Product / manufacturing requirement *
          </label>
          <select
            id="requirement"
            name="requirement"
            value={form.requirement}
            onChange={(event) => update("requirement", event.target.value)}
            aria-invalid={Boolean(errors.requirement)}
            aria-describedby={errors.requirement ? "requirement-error" : undefined}
            className={`field ${errors.requirement ? "border-sky" : ""} ${
              form.requirement ? "" : "text-ink/60"
            }`}
          >
            <option value="">Select a requirement</option>
            {REQUIREMENT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.requirement ? (
            <p id="requirement-error" className="mt-1.5 text-[0.8rem] font-medium text-sky-deep">
              {errors.requirement}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="field-label">
            Message (optional)
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            maxLength={FIELD_LIMITS.message}
            value={form.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : "message-help"}
            className={`field resize-y ${errors.message ? "border-sky" : ""}`}
            placeholder="Describe the component, quantity, material, drawing status and delivery expectation."
          />
          {errors.message ? (
            <p id="message-error" className="mt-1.5 text-[0.8rem] font-medium text-sky-deep">
              {errors.message}
            </p>
          ) : (
            <p id="message-help" className="mt-1.5 text-[0.78rem] text-ink/60">
              Please do not share confidential drawings in this form.
            </p>
          )}
        </div>
      </div>

      {/* Honeypot — hidden from people, ignored by assistive technology */}
      <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden opacity-0">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-[0.78rem] leading-relaxed text-ink/65">
          Your details are stored securely and used only to respond to this manufacturing
          enquiry.
        </p>
        <button type="submit" disabled={isSubmitting} className="btn-primary group sm:min-w-[13rem]">
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending enquiry
            </>
          ) : (
            <>
              Send Enquiry
              <Send
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

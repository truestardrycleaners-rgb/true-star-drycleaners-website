"use client";

import { AlertCircle, CheckCircle2, Mail, Phone } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { contactConfig } from "@/config/contact";
import { servicesContent } from "@/content/services";
import { trackEvent } from "@/lib/analytics";
import { buildMailtoHref, buildWhatsAppHref, getPrimaryPhone } from "@/lib/contact-links";
import { validateEnquiry } from "@/lib/validation";

interface EnquiryFormProps {
  defaultService?: string;
  defaultItemDetails?: string;
  id?: string;
}

type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "sent" }
  | { status: "fallback"; mailtoHref: string; whatsAppHref: string | null; message: string };

export function EnquiryForm({
  defaultService = "Professional Dry Cleaning",
  defaultItemDetails = "",
  id = "enquiry-form",
}: EnquiryFormProps) {
  const primaryPhone = getPrimaryPhone();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService);
  const [locality, setLocality] = useState("");
  const [itemDetails, setItemDetails] = useState(defaultItemDetails);
  const [preferredContact, setPreferredContact] = useState("Phone Call");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: "idle" });

  useEffect(() => {
    if (defaultService) setService(defaultService);
  }, [defaultService]);

  useEffect(() => {
    if (defaultItemDetails) setItemDetails(defaultItemDetails);
  }, [defaultItemDetails]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validation = validateEnquiry({
      fullName,
      phone,
      service,
      locality,
      itemDetails,
      preferredContact,
      consent,
      honeypot,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmission({ status: "idle" });
      return;
    }

    setErrors({});
    setSubmission({ status: "submitting" });

    const summaryLines = [
      `Hello ${contactConfig.email ? "True Star Dry Cleaners" : "Team"},`,
      "",
      "I would like to request a dry-cleaning estimate with the following details:",
      `Name: ${fullName.trim()}`,
      `Mobile: ${phone.trim()}`,
      `Service Required: ${service}`,
      `Locality / Area: ${locality.trim()}`,
      `Preferred Contact Method: ${preferredContact}`,
      `Item Details: ${itemDetails.trim() || "Not specified"}`,
    ];

    const mailtoHref = buildMailtoHref(
      `Dry Cleaning Enquiry — ${service} (${locality.trim()})`,
      summaryLines
    );
    const whatsAppHref = buildWhatsAppHref(summaryLines.join("\n"));

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          service,
          locality,
          itemDetails,
          preferredContact,
          consent,
          honeypot,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        mode?: string;
        errors?: Record<string, string>;
        message?: string;
      };

      if (res.ok && data.ok) {
        trackEvent("quote_form_submit", { service });
        setSubmission({ status: "sent" });
        return;
      }

      if (res.status === 400 && data.errors) {
        setErrors(data.errors);
        setSubmission({ status: "idle" });
        return;
      }

      trackEvent("quote_form_prepare", { service });
      setSubmission({
        status: "fallback",
        mailtoHref,
        whatsAppHref,
        message:
          data.message ||
          "Your enquiry has been prepared below—no message has been sent automatically yet.",
      });
    } catch {
      trackEvent("quote_form_prepare", { service });
      setSubmission({
        status: "fallback",
        mailtoHref,
        whatsAppHref,
        message:
          "Your enquiry has been prepared below—no message has been sent automatically yet. Please open the email draft or call us directly.",
      });
    }
  }

  return (
    <form
      id={id}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-md border border-line bg-white p-6 md:p-8"
    >
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-brand-black">
          Request a Personalised Estimate
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
          Share your service category and item details so we can respond with
          honest guidance and a tailored quote.
        </p>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Leave this blank</label>
        <input
          id={`${id}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${id}-name`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-brand-black"
          >
            Full Name <span className="text-brand-red">*</span>
          </label>
          <input
            id={`${id}-name`}
            type="text"
            required
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? `${id}-name-err` : undefined}
            className="min-h-[46px] w-full rounded-sm border border-line-dark bg-white px-3.5 text-sm text-brand-black transition-colors focus:border-brand-red"
          />
          {errors.fullName && (
            <p id={`${id}-name-err`} role="alert" className="mt-1.5 text-xs text-error">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${id}-phone`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-brand-black"
          >
            Mobile Number <span className="text-brand-red">*</span>
          </label>
          <input
            id={`${id}-phone`}
            type="tel"
            required
            autoComplete="tel"
            placeholder="e.g. 98112 89989"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${id}-phone-err` : undefined}
            className="min-h-[46px] w-full rounded-sm border border-line-dark bg-white px-3.5 text-sm text-brand-black transition-colors focus:border-brand-red"
          />
          {errors.phone && (
            <p id={`${id}-phone-err`} role="alert" className="mt-1.5 text-xs text-error">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${id}-service`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-brand-black"
          >
            Service Required <span className="text-brand-red">*</span>
          </label>
          <select
            id={`${id}-service`}
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            aria-invalid={Boolean(errors.service)}
            className="min-h-[46px] w-full rounded-sm border border-line-dark bg-white px-3.5 text-sm text-brand-black transition-colors focus:border-brand-red"
          >
            {servicesContent.map((svc) => (
              <option key={svc.slug} value={svc.name}>
                {svc.name}
              </option>
            ))}
            <option value="Multiple Services / General Enquiry">
              Multiple Services / General Enquiry
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor={`${id}-locality`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-brand-black"
          >
            Locality / Area <span className="text-brand-red">*</span>
          </label>
          <input
            id={`${id}-locality`}
            type="text"
            required
            placeholder="e.g. Sultanpur, Chhattarpur Farm"
            value={locality}
            onChange={(e) => setLocality(e.target.value)}
            aria-invalid={Boolean(errors.locality)}
            aria-describedby={errors.locality ? `${id}-locality-err` : undefined}
            className="min-h-[46px] w-full rounded-sm border border-line-dark bg-white px-3.5 text-sm text-brand-black transition-colors focus:border-brand-red"
          />
          {errors.locality && (
            <p id={`${id}-locality-err`} role="alert" className="mt-1.5 text-xs text-error">
              {errors.locality}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor={`${id}-details`}
          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-brand-black"
        >
          Item Details (Optional)
        </label>
        <textarea
          id={`${id}-details`}
          rows={3}
          placeholder="Approximate count, fabric type (e.g., silk saree, lined curtains, double blanket), visible marks, or preferred timing..."
          value={itemDetails}
          onChange={(e) => setItemDetails(e.target.value)}
          className="w-full rounded-sm border border-line-dark bg-white px-3.5 py-3 text-sm text-brand-black transition-colors focus:border-brand-red"
        />
      </div>

      <div className="mt-5">
        <label
          htmlFor={`${id}-contact-method`}
          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-brand-black"
        >
          Preferred Contact Method (Optional)
        </label>
        <select
          id={`${id}-contact-method`}
          value={preferredContact}
          onChange={(e) => setPreferredContact(e.target.value)}
          className="min-h-[46px] w-full rounded-sm border border-line-dark bg-white px-3.5 text-sm text-brand-black sm:max-w-xs"
        >
          <option value="Phone Call">Phone Call</option>
          <option value="Email">Email</option>
        </select>
      </div>

      <div className="mt-5">
        <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-ink-secondary">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? `${id}-consent-err` : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 accent-brand-red"
          />
          <span>
            I agree that True Star Dry Cleaners may use these details solely to
            respond to my cleaning enquiry, in line with the{" "}
            <a href="/privacy-policy" className="font-medium text-brand-black underline underline-offset-2">
              Privacy Policy
            </a>
            .
          </span>
        </label>
        {errors.consent && (
          <p id={`${id}-consent-err`} role="alert" className="mt-1.5 text-xs text-error">
            {errors.consent}
          </p>
        )}
      </div>

      <div className="mt-7">
        <button
          type="submit"
          disabled={submission.status === "submitting"}
          className="inline-flex min-h-[50px] w-full items-center justify-center rounded-md bg-brand-red px-6 font-display text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand-red-dark disabled:opacity-60 cursor-pointer sm:w-auto"
        >
          {submission.status === "submitting"
            ? "Preparing Enquiry..."
            : "Prepare & Submit Enquiry"}
        </button>
      </div>

      {submission.status === "sent" && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 rounded-sm border border-success/30 bg-success/5 p-4 text-sm text-brand-black"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
          <div>
            <p className="font-semibold">Enquiry sent to True Star Dry Cleaners.</p>
            <p className="mt-1 text-xs text-ink-secondary">
              For urgent requirements, feel free to call {primaryPhone.display}.
            </p>
          </div>
        </div>
      )}

      {submission.status === "fallback" && (
        <div
          role="status"
          className="mt-6 rounded-sm border border-warning/40 bg-[#fdf8ed] p-5 text-sm text-brand-black"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden="true" />
            <div>
              <p className="font-semibold">Enquiry Ready — Please Send Manually</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                {submission.message}
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={submission.mailtoHref}
              onClick={() => trackEvent("email_click", { location: "enquiry_fallback" })}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-brand-red px-4 text-xs font-display font-bold uppercase tracking-[0.06em] text-white hover:bg-brand-red-dark"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Open Email Draft</span>
            </a>
            <a
              href={primaryPhone.telHref}
              onClick={() => trackEvent("phone_click", { location: "enquiry_fallback" })}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-brand-black bg-white px-4 text-xs font-display font-bold uppercase tracking-[0.06em] text-brand-black hover:bg-brand-black hover:text-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {primaryPhone.display}</span>
            </a>
            {submission.whatsAppHref && (
              <a
                href={submission.whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { location: "enquiry_fallback" })}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-brand-black px-4 text-xs font-display font-bold uppercase tracking-[0.06em] text-white"
              >
                <span>Send via WhatsApp</span>
              </a>
            )}
          </div>
        </div>
      )}
    </form>
  );
}

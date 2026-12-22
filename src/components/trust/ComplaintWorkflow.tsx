"use client";

import { AlertCircle, Mail, Phone, Search } from "lucide-react";
import { useState, type FormEvent } from "react";
import { trackEvent } from "@/lib/analytics";
import { buildMailtoHref, getPrimaryPhone } from "@/lib/contact-links";
import { generateReferenceCode } from "@/lib/utils";
import { isValidIndianMobile } from "@/lib/validation";

export function ComplaintWorkflow() {
  const primaryPhone = getPrimaryPhone();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [orderDate, setOrderDate] = useState("");
  const [issueType, setIssueType] = useState("Damage or Fabric Concern");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [refResult, setRefResult] = useState<{ code: string; mailto: string } | null>(null);

  const [lookupCode, setLookupCode] = useState("");
  const [lookupMsg, setLookupMsg] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!isValidIndianMobile(phone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (description.trim().length < 10) {
      setError("Please describe the issue briefly (at least 10 characters).");
      return;
    }
    setError("");
    const code = generateReferenceCode("TSDC");
    const mailto = buildMailtoHref(`Garment Care Concern — Ref ${code}`, [
      `Reference Code: ${code}`,
      `Customer Name: ${name.trim()}`,
      `Mobile: ${phone.trim()}`,
      `Handover / Order Date: ${orderDate || "Not provided"}`,
      `Issue Category: ${issueType}`,
      "",
      "Description:",
      description.trim(),
    ]);
    trackEvent("complaint_prepare", { issueType });
    setRefResult({ code, mailto });
  }

  function handleLookup(e: FormEvent) {
    e.preventDefault();
    const cleaned = lookupCode.trim().toUpperCase();
    if (!cleaned) {
      setLookupMsg("Enter a reference number (e.g., TSDC-20261221-AB12).");
      return;
    }
    setLookupMsg(
      `Live online status lookup for ${cleaned} is pending backend database integration. Please call ${primaryPhone.display} or email us quoting "${cleaned}" for a direct update.`
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-md border border-line bg-white p-6 md:p-8"
        >
          <h2 className="font-display text-2xl font-bold text-brand-black">
            Raise a Complaint or Garment Concern
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            Complete the form below to generate a structured reference code and
            prepared email draft for direct review.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="cmp-name"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-brand-black"
              >
                Full Name <span className="text-brand-red">*</span>
              </label>
              <input
                id="cmp-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="min-h-[46px] w-full rounded-sm border border-line-dark bg-white px-3.5 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="cmp-phone"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-brand-black"
              >
                Mobile Number <span className="text-brand-red">*</span>
              </label>
              <input
                id="cmp-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="min-h-[46px] w-full rounded-sm border border-line-dark bg-white px-3.5 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="cmp-date"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-brand-black"
              >
                Order / Handover Date
              </label>
              <input
                id="cmp-date"
                type="date"
                value={orderDate}
                onChange={(e) => setOrderDate(e.target.value)}
                className="min-h-[46px] w-full rounded-sm border border-line-dark bg-white px-3.5 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="cmp-type"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-brand-black"
              >
                Issue Category
              </label>
              <select
                id="cmp-type"
                value={issueType}
                onChange={(e) => setIssueType(e.target.value)}
                className="min-h-[46px] w-full rounded-sm border border-line-dark bg-white px-3.5 text-sm"
              >
                <option value="Damage or Fabric Concern">Damage or Fabric Concern</option>
                <option value="Missing Item">Missing Item</option>
                <option value="Stain or Finishing Query">Stain or Finishing Query</option>
                <option value="Billing or Estimate Query">Billing or Estimate Query</option>
                <option value="Other Service Concern">Other Service Concern</option>
              </select>
            </div>
          </div>

          <div className="mt-5">
            <label
              htmlFor="cmp-desc"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.08em] text-brand-black"
            >
              Describe What Happened <span className="text-brand-red">*</span>
            </label>
            <textarea
              id="cmp-desc"
              rows={4}
              required
              placeholder="Include item description, fabric/colour, and any visible concern..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-sm border border-line-dark bg-white px-3.5 py-3 text-sm"
            />
          </div>

          {error && (
            <p role="alert" className="mt-4 text-xs font-medium text-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-md bg-brand-red px-6 font-display text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand-red-dark cursor-pointer"
          >
            Generate Reference & Prepare Report
          </button>

          {refResult && (
            <div
              role="status"
              className="mt-6 rounded-sm border border-warning/40 bg-[#fdf8ed] p-5 text-sm"
            >
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-warning" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-brand-black">
                    Reference Code Ready:{" "}
                    <span className="font-mono text-brand-red-dark">
                      {refResult.code}
                    </span>
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    No ticket has been logged on a server automatically yet.
                    Click below to send your prepared report by email (attach
                    photos if helpful) or call us directly with this code.
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={refResult.mailto}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-brand-red px-4 text-xs font-display font-bold uppercase tracking-[0.06em] text-white"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </a>
                <a
                  href={primaryPhone.telHref}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-brand-black bg-white px-4 text-xs font-display font-bold uppercase tracking-[0.06em] text-brand-black"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {primaryPhone.display}</span>
                </a>
              </div>
            </div>
          )}
        </form>
      </div>

      <div className="space-y-6 lg:col-span-5">
        <form
          onSubmit={handleLookup}
          className="rounded-md border border-line bg-surface-soft p-6"
        >
          <h3 className="font-display text-lg font-bold text-brand-black">
            Check Reference Status
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
            Already have a reference code? Check lookup availability below.
          </p>
          <div className="mt-4 flex gap-2">
            <label htmlFor="ref-lookup" className="sr-only">
              Complaint Reference Number
            </label>
            <input
              id="ref-lookup"
              type="text"
              placeholder="e.g. TSDC-20261221-AB12"
              value={lookupCode}
              onChange={(e) => setLookupCode(e.target.value)}
              className="min-h-[44px] flex-1 rounded-sm border border-line-dark bg-white px-3 text-sm uppercase"
            />
            <button
              type="submit"
              aria-label="Lookup reference status"
              className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-brand-black px-4 text-white hover:bg-brand-charcoal cursor-pointer"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          {lookupMsg && (
            <p role="status" className="mt-3 text-xs leading-relaxed text-ink-secondary">
              {lookupMsg}
            </p>
          )}
        </form>

        <div className="rounded-md border border-line bg-white p-6">
          <h3 className="font-display text-lg font-bold text-brand-black">
            Prefer to Speak Directly?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            You do not have to wait behind an anonymous automated queue. Call
            our Mandi Road store lines directly to discuss any garment concern.
          </p>
          <a
            href={primaryPhone.telHref}
            className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-display text-sm font-bold text-brand-red-dark hover:underline"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{primaryPhone.display}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

import { NextResponse } from "next/server";
import { sanitizeText, validateEnquiry, type EnquiryPayload } from "@/lib/validation";

/**
 * Optional server-side enquiry endpoint.
 * When `RESEND_API_KEY` and `ENQUIRY_FROM_EMAIL` are configured in server env vars,
 * it dispatches email securely without exposing secrets to the browser.
 * Otherwise it honestly returns `configured: false` so the UI offers mailto/phone handover.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<EnquiryPayload>;

    // Silent honeypot check
    if (body.honeypot && String(body.honeypot).trim().length > 0) {
      return NextResponse.json({ ok: true, mode: "ignored" }, { status: 200 });
    }

    const payload: EnquiryPayload = {
      fullName: sanitizeText(String(body.fullName ?? ""), 120),
      phone: sanitizeText(String(body.phone ?? ""), 24),
      service: sanitizeText(String(body.service ?? ""), 100),
      locality: sanitizeText(String(body.locality ?? ""), 140),
      itemDetails: sanitizeText(String(body.itemDetails ?? ""), 1000),
      preferredContact: sanitizeText(String(body.preferredContact ?? "Phone"), 40),
      consent: Boolean(body.consent),
    };

    const result = validateEnquiry(payload);
    if (!result.valid) {
      return NextResponse.json(
        { ok: false, errors: result.errors, message: "Please correct the highlighted fields." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.ENQUIRY_FROM_EMAIL;
    const toEmail = process.env.ENQUIRY_TO_EMAIL || "truestardrycleaners@gmail.com";

    if (!resendApiKey || !fromEmail) {
      return NextResponse.json(
        {
          ok: false,
          configured: false,
          message:
            "Automated email delivery is not yet configured on this server. Please use the prepared email draft or call us directly.",
        },
        { status: 503 }
      );
    }

    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: `New Dry Cleaning Enquiry — ${payload.service} (${payload.locality})`,
        text: [
          `Name: ${payload.fullName}`,
          `Mobile: ${payload.phone}`,
          `Service: ${payload.service}`,
          `Locality: ${payload.locality}`,
          `Preferred Contact: ${payload.preferredContact}`,
          `Item Details: ${payload.itemDetails || "Not provided"}`,
        ].join("\n"),
      }),
    });

    if (!emailRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          message:
            "We could not send your enquiry automatically right now. Please use the prepared email draft or call us directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, mode: "sent" }, { status: 200 });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request. Please check your details and try again." },
      { status: 400 }
    );
  }
}

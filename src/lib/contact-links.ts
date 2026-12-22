import { contactConfig } from "@/config/contact";

export function getPrimaryPhone() {
  return contactConfig.phones.find((p) => p.isPrimary) ?? contactConfig.phones[0]!;
}

export function buildMailtoHref(subject: string, bodyLines: string[]): string {
  const params = new URLSearchParams({
    subject,
    body: bodyLines.join("\n"),
  });
  return `mailto:${contactConfig.email}?${params.toString().replace(/\+/g, "%20")}`;
}

/**
 * Returns a WhatsApp deep link ONLY when `contactConfig.whatsapp.enabled` is true
 * and a verified number is configured. Returns null otherwise so UI stays honest.
 */
export function buildWhatsAppHref(customMessage?: string): string | null {
  if (!contactConfig.whatsapp.enabled || !contactConfig.whatsapp.numberDigits) {
    return null;
  }
  const text = encodeURIComponent(
    customMessage || contactConfig.whatsapp.defaultMessage
  );
  const digits = contactConfig.whatsapp.numberDigits.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${text}`;
}

export interface EnquiryPayload {
  fullName: string;
  phone: string;
  service: string;
  locality: string;
  itemDetails?: string;
  preferredContact?: string;
  consent: boolean;
  honeypot?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const INDIAN_MOBILE_REGEX = /^(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/;

export function normalizePhoneDigits(value: string): string {
  return value.replace(/[\s\-()]/g, "");
}

export function isValidIndianMobile(value: string): boolean {
  const cleaned = normalizePhoneDigits(value.trim());
  return INDIAN_MOBILE_REGEX.test(cleaned);
}

export function sanitizeText(value: string, maxLength = 800): string {
  return value.replace(/[<>]/g, "").trim().slice(0, maxLength);
}

export function validateEnquiry(data: EnquiryPayload): ValidationResult {
  const errors: Record<string, string> = {};

  if (data.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (!isValidIndianMobile(data.phone)) {
    errors.phone =
      "Please enter a valid 10-digit Indian mobile number (with optional +91).";
  }

  if (!data.service.trim()) {
    errors.service = "Please select a service category.";
  }

  if (data.locality.trim().length < 2) {
    errors.locality = "Please enter your locality or area (e.g., Chhattarpur or Sultanpur).";
  }

  if (!data.consent) {
    errors.consent = "Please confirm consent so we can use these details for your enquiry.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

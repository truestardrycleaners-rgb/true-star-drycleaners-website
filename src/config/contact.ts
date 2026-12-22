export interface PhoneNumber {
  label: string;
  display: string;
  e164: string;
  telHref: string;
  isPrimary: boolean;
}

export const contactConfig = {
  phones: [
    {
      label: "Primary Line",
      display: "+91 98112 89989",
      e164: "+919811289989",
      telHref: "tel:+919811289989",
      isPrimary: true,
    },
    {
      label: "Secondary Line",
      display: "+91 98213 18577",
      e164: "+919821318577",
      telHref: "tel:+919821318577",
      isPrimary: false,
    },
  ] as PhoneNumber[],
  email: "truestardrycleaners@gmail.com",
  emailHref: "mailto:truestardrycleaners@gmail.com",
  /**
   * WhatsApp gate:
   * Set `enabled: true` and enter the exact verified digits (country code + number, no '+')
   * ONLY after confirming which True Star business number supports WhatsApp.
   */
  whatsapp: {
    enabled: false as boolean,
    numberDigits: "" as string,
    defaultMessage:
      "Hello True Star Dry Cleaners, I would like to enquire about a dry-cleaning estimate.",
  },
  /**
   * Google Maps / GBP links:
   * Address-based search/directions URL is accurate immediately.
   * Replace `googleBusinessProfileUrl` with the verified GBP share link once supplied.
   */
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=318,+Mandi+Road,+Sultanpur,+Opposite+DLF+Gate+No.+3,+Chhattarpur+Farm,+New+Delhi+110030,+India",
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=318,+Mandi+Road,+Sultanpur,+Opposite+DLF+Gate+No.+3,+Chhattarpur+Farm,+New+Delhi+110030,+India",
  googleBusinessProfileUrl: "https://share.google/rNEYNOc6s9oD0u6np" as string | null,
  googleKnowledgeGraphUrl: "https://www.google.com/search?kgmid=/g/11_2954lx2&q=True+Star+Dry+cleaners",
  /**
   * Working hours:
   * Daily timing 10:00 AM – 8:30 PM confirmed by owner.
   * Confirm exact operating days / weekly off before emitting `openingHoursSpecification`.
   */
  hours: {
    confirmed: true,
    displayLabel: "10:00 AM – 8:30 PM",
    weeklyOffNote: "Please call ahead to confirm weekly off days or public holiday timings.",
    schedule: [{ days: "Store Timing", hours: "10:00 AM – 8:30 PM" }] as Array<{
      days: string;
      hours: string;
    }>,
  },
  /**
   * Optional verified coordinates (leave null until supplied; never invent).
   */
  geo: null as { latitude: number; longitude: number } | null,
} as const;

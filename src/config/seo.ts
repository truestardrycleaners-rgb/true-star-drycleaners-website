import { siteConfig } from "./site";

export const seoConfig = {
  siteUrl: siteConfig.url.replace(/\/$/, ""),
  defaultTitle: "True Star Dry Cleaners | Specialist Dry Cleaning in South Delhi",
  titleTemplate: "%s | True Star Dry Cleaners",
  defaultDescription:
    "Specialist dry cleaning and fabric care at Mandi Road, Sultanpur, opposite DLF Gate No. 3, Chhattarpur Farm, New Delhi 110030. Call for garment, curtain, soft toy, sofa, and blanket care estimates.",
  locale: "en_IN",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
  googleSiteVerification:
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
    "FLThtE27HQwePNCxcGxVJtQstT9T4AAZ3Z5VbUhqlh4",
} as const;

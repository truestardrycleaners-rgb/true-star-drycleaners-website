export const siteConfig = {
  name: "True Star Dry Cleaners",
  shortName: "True Star",
  tagline: "Freshness You Feel. Quality You Trust.",
  secondaryLine: "Clean Clothes | Fresh Look | On Time",
  category: "Professional Dry Cleaning & Specialist Fabric Care",
  description:
    "True Star Dry Cleaners is a specialist dry-cleaning and fabric-care business located on Mandi Road, Sultanpur, opposite DLF Gate No. 3, Chhattarpur Farm, New Delhi 110030.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.truestardrycleaners.com",
  logo: {
    src: "/logo/true-star-logo-transparent.png",
    lightSurfaceSrc: "/logo/true-star-logo.png",
    markSrc: "/logo/true-star-mark.png",
    alt: "True Star Dry Cleaners official logo",
    width: 900,
    height: 737,
  },
  address: {
    streetAddress: "318, Mandi Road, Sultanpur, Opposite DLF Gate No. 3, Chhattarpur Farm",
    locality: "Sultanpur, Chhattarpur",
    city: "New Delhi",
    region: "Delhi",
    postalCode: "110030",
    country: "IN",
    countryName: "India",
    landmark: "Opposite DLF Gate No. 3, Chhattarpur Farm",
    formattedLines: [
      "318, Mandi Road, Sultanpur,",
      "Opposite DLF Gate No. 3,",
      "Chhattarpur Farm,",
      "New Delhi - 110030, India",
    ],
    oneLine:
      "318, Mandi Road, Sultanpur, Opposite DLF Gate No. 3, Chhattarpur Farm, New Delhi - 110030",
  },
  brandPromises: [
    {
      title: "Cleaner & Brighter",
      summary:
        "Focused fabric care aimed at lifting everyday dullness while respecting texture, weave, and garment presentation.",
    },
    {
      title: "Safe & Hygienic",
      summary:
        "Careful item sorting, fabric assessment, and clean handling standards designed around the garments and home textiles you entrust to us.",
    },
    {
      title: "Fast Service",
      summary:
        "Clear communication from enquiry to handover so you know what to expect before leaving an item with us.",
    },
    {
      title: "On Time",
      summary:
        "Dependable scheduling confirmed at the time of booking—never guessed upfront before assessing your item.",
    },
  ],
  socialLinks: [] as Array<{ label: string; href: string }>,
} as const;

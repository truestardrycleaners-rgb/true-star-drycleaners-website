export interface ServiceArea {
  slug: string;
  name: string;
  shortName: string;
  statePinLabel: string;
  coverageStatus: "primary" | "hub" | "pending_confirmation";
  published: boolean;
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  localContext: string[];
  landmarkHighlights: string[];
  servicesFocus: string[];
  seo: {
    title: string;
    description: string;
  };
}

export const areasContent: ServiceArea[] = [
  {
    slug: "dry-cleaners-in-sultanpur",
    name: "Sultanpur, New Delhi",
    shortName: "Sultanpur",
    statePinLabel: "South Delhi — 110030",
    coverageStatus: "primary",
    published: true,
    eyebrow: "Primary Store Location",
    heroTitle: "Specialist Dry Cleaners in Sultanpur, New Delhi 110030.",
    heroSubtitle:
      "Visit True Star Dry Cleaners directly on Mandi Road, Sultanpur—opposite DLF Gate No. 3, Chhattarpur Farm—for dedicated garment and home-fabric care.",
    localContext: [
      "Located right on Mandi Road in Sultanpur, South Delhi (PIN 110030—not to be confused with Sultanpur, Uttar Pradesh), True Star Dry Cleaners serves households, professionals, and residences looking for a dedicated dry-cleaning specialist rather than a general per-kg laundry counter.",
      "Our location opposite DLF Gate No. 3 makes direct handover convenient when you want someone to inspect a garment, silk saree, curtain panel, soft toy, sofa cover, or winter blanket face to face before agreeing on treatment and price.",
    ],
    landmarkHighlights: [
      "318, Mandi Road, Sultanpur, New Delhi - 110030",
      "Directly opposite DLF Gate No. 3, Chhattarpur Farm",
      "Easy road access from Sultanpur and Mandi Road residential pockets",
      "Two direct phone lines for checking timings, estimates, and item suitability",
    ],
    servicesFocus: [
      "Professional garment dry cleaning for formal and delicate wear",
      "Specialist shoe cleaning for sneakers, leather & suede footwear",
      "Curtain cleaning for bright, dust-free living spaces",
      "Soft toy cleaning with seam and material assessment",
      "Sofa & fabric upholstery cleaning enquiries",
      "Heavy blanket and winter quilt cleaning",
    ],
    seo: {
      title: "Dry Cleaners in Sultanpur, New Delhi 110030 | Mandi Road",
      description:
        "True Star Dry Cleaners at 318, Mandi Road, Sultanpur, opposite DLF Gate No. 3, New Delhi 110030. Specialist garment, curtain, soft toy, sofa, and blanket dry cleaning.",
    },
  },
  {
    slug: "dry-cleaners-in-chhattarpur",
    name: "Chhattarpur, South Delhi",
    shortName: "Chhattarpur",
    statePinLabel: "South Delhi — 110030 / Adjacent",
    coverageStatus: "primary",
    published: true,
    eyebrow: "Primary Service Locality",
    heroTitle: "Dedicated Dry Cleaning Near Chhattarpur, South Delhi.",
    heroSubtitle:
      "Minutes from Chhattarpur Farm on Mandi Road—focused exclusively on specialist dry cleaning, delicate garment care, curtains, blankets, soft toys, and interior fabrics.",
    localContext: [
      "Chhattarpur residences and farmhouses regularly deal with both high-value occasion wardrobes and oversized home textiles—floor-length curtains, heavy seasonal blankets, plush items, and fabric seating that accumulate fine South Delhi dust.",
      "True Star Dry Cleaners sits right beside Chhattarpur Farm at 318, Mandi Road, Sultanpur (Opposite DLF Gate No. 3), offering direct personal communication instead of anonymous app tickets. Call ahead to discuss your fabric items, request an estimate, or confirm whether collection is available for your specific address.",
    ],
    landmarkHighlights: [
      "Located adjacent to Chhattarpur Farm on Mandi Road",
      "Direct landmark reference: Opposite DLF Gate No. 3",
      "Call ahead to verify store timings and collection availability",
      "Specialist care for both personal garments and household fabrics",
    ],
    servicesFocus: [
      "Occasion wear, suit, blazer, and delicate garment dry cleaning",
      "Shoe cleaning for white sneakers, leather dress shoes, and suede",
      "Tall curtain and farmhouse drape cleaning enquiries",
      "Heavy winter blanket and quilt cleaning",
      "Soft toy and fabric sofa cleaning enquiries",
    ],
    seo: {
      title: "Dry Cleaners Near Chhattarpur, South Delhi | True Star",
      description:
        "Specialist dry cleaning beside Chhattarpur Farm, New Delhi 110030. Garments, curtains, blankets, soft toys, and fabric sofas—call True Star Dry Cleaners for an estimate.",
    },
  },
  {
    slug: "dry-cleaning-in-south-delhi",
    name: "South Delhi",
    shortName: "South Delhi",
    statePinLabel: "New Delhi — Regional Hub",
    coverageStatus: "hub",
    published: true,
    eyebrow: "Regional Overview",
    heroTitle: "Specialist Dry Cleaning in South Delhi — Rooted at Mandi Road.",
    heroSubtitle:
      "Anchored in Sultanpur and Chhattarpur (New Delhi 110030). We publish honest coverage—call us first if you are enquiring from another South Delhi neighbourhood.",
    localContext: [
      "Rather than publishing dozens of identical placeholder pages claiming coverage across every corner of Delhi, True Star Dry Cleaners stays transparent about where we are based and where we currently serve.",
      "Our physical address is 318, Mandi Road, Sultanpur, opposite DLF Gate No. 3, Chhattarpur Farm, New Delhi 110030. Customers from neighbouring South Delhi pockets are welcome to visit the store or call us directly to check whether collection or special-item handling is feasible for their locality.",
    ],
    landmarkHighlights: [
      "Single confirmed location: Mandi Road, Sultanpur, New Delhi 110030",
      "Immediate primary catchment: Sultanpur & Chhattarpur Farm",
      "Direct phone consultation before bringing bulky or high-value items",
      "Zero fake branch addresses or misleading multi-store claims",
    ],
    servicesFocus: [
      "Garment dry cleaning built around fabric care—not per-kg washing",
      "Curtains, blankets, soft toys, and sofa/fabric cleaning enquiries",
      "Honest stain assessment and plain-language accountability policies",
    ],
    seo: {
      title: "Dry Cleaning in South Delhi | Specialist Fabric Care",
      description:
        "True Star Dry Cleaners serves Sultanpur, Chhattarpur, and nearby South Delhi from Mandi Road, New Delhi 110030. Honest specialist dry cleaning and home-fabric care.",
    },
  },
  // Gated expansion neighbourhoods — strictly published: false until owner confirms real coverage
  {
    slug: "dry-cleaners-in-mehrauli",
    name: "Mehrauli",
    shortName: "Mehrauli",
    statePinLabel: "South Delhi (Pending Confirmation)",
    coverageStatus: "pending_confirmation",
    published: false,
    eyebrow: "Enquiry Only",
    heroTitle: "Dry Cleaning near Mehrauli",
    heroSubtitle: "Coverage pending owner confirmation.",
    localContext: [],
    landmarkHighlights: [],
    servicesFocus: [],
    seo: { title: "Mehrauli", description: "Pending confirmation." },
  },
  {
    slug: "dry-cleaners-in-vasant-kunj",
    name: "Vasant Kunj",
    shortName: "Vasant Kunj",
    statePinLabel: "South Delhi (Pending Confirmation)",
    coverageStatus: "pending_confirmation",
    published: false,
    eyebrow: "Enquiry Only",
    heroTitle: "Dry Cleaning near Vasant Kunj",
    heroSubtitle: "Coverage pending owner confirmation.",
    localContext: [],
    landmarkHighlights: [],
    servicesFocus: [],
    seo: { title: "Vasant Kunj", description: "Pending confirmation." },
  },
  {
    slug: "dry-cleaners-in-saket",
    name: "Saket",
    shortName: "Saket",
    statePinLabel: "South Delhi (Pending Confirmation)",
    coverageStatus: "pending_confirmation",
    published: false,
    eyebrow: "Enquiry Only",
    heroTitle: "Dry Cleaning near Saket",
    heroSubtitle: "Coverage pending owner confirmation.",
    localContext: [],
    landmarkHighlights: [],
    servicesFocus: [],
    seo: { title: "Saket", description: "Pending confirmation." },
  },
];

export const publishedAreas = areasContent.filter((a) => a.published);
export const expansionLocalitiesPending = [
  "Mehrauli",
  "Vasant Kunj",
  "Saket",
  "Malviya Nagar",
  "Hauz Khas",
  "Green Park",
  "Greater Kailash",
  "Vasant Vihar",
  "Defence Colony",
  "Panchsheel Park",
];

export function getAreaBySlug(slug: string): ServiceArea | undefined {
  return areasContent.find((a) => a.slug === slug && a.published);
}

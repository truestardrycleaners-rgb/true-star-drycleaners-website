export type FaqCategoryId =
  | "general"
  | "garments"
  | "home-fabrics"
  | "location-policies";

export interface FaqEntry {
  id: string;
  category: FaqCategoryId;
  question: string;
  answer: string;
  requiresConfirmation?: boolean;
}

export const faqCategories: Array<{ id: FaqCategoryId; label: string }> = [
  { id: "general", label: "General Dry Cleaning" },
  { id: "garments", label: "Garment Care" },
  { id: "home-fabrics", label: "Home Fabrics" },
  { id: "location-policies", label: "Location & Policies" },
];

export const faqEntries: FaqEntry[] = [
  {
    id: "what-is-dry-cleaning",
    category: "general",
    question: "What is professional dry cleaning?",
    answer:
      "Professional dry cleaning is a specialist garment-care discipline designed for fabrics, tailored linings, silks, wools, and delicate weaves that should not be put through ordinary domestic washing. It relies on careful fabric inspection, appropriate treatment selection, controlled cleaning, and structured finishing.",
  },
  {
    id: "are-you-laundry",
    category: "general",
    question: "Do you offer bulk or per-kg everyday washing?",
    answer:
      "No. True Star Dry Cleaners is strictly a dry-cleaning and specialist fabric-care business—not a bulk or per-kg wash-and-fold shop. Every garment and home textile is quoted and assessed individually.",
  },
  {
    id: "estimate-determined",
    category: "general",
    question: "How is a dry-cleaning estimate determined?",
    answer:
      "Estimates depend on the item category, fabric type, size (for curtains, blankets, and sofas), construction complexity, and any delicate trims or embroidery. Because every item is different, we provide personalised quotes after reviewing your item details.",
  },
  {
    id: "same-treatment",
    category: "general",
    question: "Does every fabric receive the same cleaning treatment?",
    answer:
      "No. Silk, wool, linen, structured suiting, blackout curtains, plush toys, and heavy blankets all react differently to moisture, solvents, heat, and mechanical handling. We review care labels and fabric condition before deciding how to proceed.",
  },
  {
    id: "which-garments",
    category: "garments",
    question: "Which garments typically benefit from dry cleaning?",
    answer:
      "Tailored suits, blazers, coats, silk sarees, lined dresses, embroidered ethnic wear, woollens, and garments labelled 'Dry Clean Only' generally benefit most from specialist dry cleaning. Please call ahead to confirm acceptance for heavily embellished or specialty pieces.",
    requiresConfirmation: true,
  },
  {
    id: "difficult-stains",
    category: "garments",
    question: "Can difficult or old stains always be removed?",
    answer:
      "No responsible dry cleaner can promise 100% stain removal. Aged, oxidised, ink, dye-transfer, or previously heat-set marks can resist treatment or endanger the surrounding dye. We review noticeable stains honestly before proceeding.",
  },
  {
    id: "care-labels",
    category: "garments",
    question: "Should I check my garment care label before enquiring?",
    answer:
      "Yes—keeping the care label intact helps identify fibre content and manufacturer warnings. If a label is missing or faded, let us know the likely material and any past cleaning history when you reach out.",
  },
  {
    id: "delicate-inspection",
    category: "garments",
    question: "How are delicate trims and pre-existing damage handled?",
    answer:
      "Loose buttons, fragile seams, pulled threads, or delicate sequins should always be flagged during intake inspection before treatment starts so both you and our team share a clear record of the garment's starting condition.",
  },
  {
    id: "shoe-cleaning-faq",
    category: "home-fabrics",
    question: "Do you offer shoe cleaning in South Delhi?",
    answer:
      "Yes—shoe cleaning is one of our confirmed services at 318, Mandi Road, Sultanpur, opposite DLF Gate No. 3, Chhattarpur Farm, New Delhi 110030. Share your pair count and upper material (sneakers, mesh, canvas, leather, or suede) for an accurate estimate.",
  },
  {
    id: "curtains-faq",
    category: "home-fabrics",
    question: "Do you clean household and farmhouse curtains?",
    answer:
      "Yes—curtain cleaning is one of our confirmed services. Please share panel count, approximate height, and fabric or lining type when enquiring. Confirm dismantling, rehanging, or collection availability directly with our team.",
  },
  {
    id: "soft-toys-faq",
    category: "home-fabrics",
    question: "Can I enquire about soft toy cleaning?",
    answer:
      "Yes—we provide gentle, freshness-focused cleaning enquiries for plush and fabric soft toys. Mention any glued parts, fragile trims, or non-removable battery packs beforehand. We do not make medical disinfection guarantees.",
  },
  {
    id: "sofa-faq",
    category: "home-fabrics",
    question: "Do you provide sofa and fabric cleaning?",
    answer:
      "Yes—sofa and fabric cleaning is a confirmed service category. Please call with your seat count, upholstery fabric type, and whether covers are removable so we can confirm the exact service method and feasibility.",
  },
  {
    id: "blankets-faq",
    category: "home-fabrics",
    question: "Are heavy winter blankets and quilts accepted?",
    answer:
      "Yes—blanket cleaning is one of our confirmed services. Contact us with item count, size (single, double, or king), and fill type (cotton, wool, fleece, or down) for a tailored estimate.",
  },
  {
    id: "location-faq",
    category: "location-policies",
    question: "Where is True Star Dry Cleaners located?",
    answer:
      "We are located at 318, Mandi Road, Sultanpur, Opposite DLF Gate No. 3, Chhattarpur Farm, New Delhi - 110030, India (South Delhi).",
  },
  {
    id: "contact-faq",
    category: "location-policies",
    question: "How can I contact True Star Dry Cleaners for a quote?",
    answer:
      "You can call +91 98112 89989 or +91 98213 18577, email truestardrycleaners@gmail.com, or submit an enquiry through our Contact page to prepare your item details cleanly.",
  },
  {
    id: "pickup-faq",
    category: "location-policies",
    question: "Is pickup and delivery available?",
    answer:
      "Pickup and delivery availability, covered radius, and any minimum order or fee are pending business confirmation. Please call +91 98112 89989 or +91 98213 18577 to check whether collection is available for your address before scheduling.",
    requiresConfirmation: true,
  },
  {
    id: "hours-faq",
    category: "location-policies",
    question: "What are your working hours?",
    answer:
      "Our store timing is 10:00 AM to 8:30 PM. Please call +91 98112 89989 or +91 98213 18577 ahead of visiting on public holidays or to confirm any weekly off day.",
  },
  {
    id: "compensation-faq",
    category: "location-policies",
    question: "Where can I read your compensation and liability policy?",
    answer:
      "Rather than burying terms inside fine print, we maintain a dedicated plain-language Compensation & Liability Policy page. Note that final policy caps and reporting windows are clearly marked as pending owner confirmation.",
  },
];

export const homepageFaqIds = [
  "what-is-dry-cleaning",
  "are-you-laundry",
  "estimate-determined",
  "shoe-cleaning-faq",
  "curtains-faq",
  "soft-toys-faq",
  "sofa-faq",
  "blankets-faq",
  "pickup-faq",
  "location-faq",
];

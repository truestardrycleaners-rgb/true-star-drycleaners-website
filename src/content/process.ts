export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  trustCheckpoint?: string;
}

export const processContent = {
  disclaimerBanner:
    "Note: This 6-stage journey represents our recommended specialist garment-care workflow. Specific operational steps, photo-intake documentation, machinery, and turnaround timelines are subject to confirmation by True Star Dry Cleaners when you book.",
  steps: [
    {
      number: "01",
      title: "Enquiry or Item Handover",
      summary:
        "Contact us by phone, email, or our quote form with the service category, item count, fabric details, and any visible stains.",
      trustCheckpoint: "Clear scope & realistic quote guidance upfront",
    },
    {
      number: "02",
      title: "Item Count & Condition Assessment",
      summary:
        "Each garment or home textile is counted and checked for fabric composition, care labels, seams, buttons, trims, and pre-existing wear.",
      trustCheckpoint: "Recommended standard: document count & condition before work starts",
    },
    {
      number: "03",
      title: "Pre-Treatment Disclosure",
      summary:
        "Fragile trims, weakened sun-exposed curtain edges, unstable dyes, or set-in stains that may not resolve fully are flagged transparently before proceeding.",
      trustCheckpoint: "No surprise risk—customer awareness comes first",
    },
    {
      number: "04",
      title: "Specialist Cleaning Approach",
      summary:
        "Each item is matched to an appropriate cleaning path tailored to its fabric sensitivity, construction, and weight—never mixed into bulk washing.",
    },
    {
      number: "05",
      title: "Finishing & Quality Review",
      summary:
        "Cleaned pieces are finished with attention to shape, drape, pleats, or plush loft, then reviewed visually for neat presentation.",
    },
    {
      number: "06",
      title: "Handover & Ready Confirmation",
      summary:
        "Completed items are prepared neatly and handed over through the confirmed arrangement agreed at booking—with direct phone support if you have questions afterward.",
      trustCheckpoint: "Backed by our plain-language Complaints & Policy pages",
    },
  ] as ProcessStep[],
};

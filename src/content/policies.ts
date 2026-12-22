export interface PolicySection {
  id: string;
  heading: string;
  paragraphs: string[];
  bulletPoints?: string[];
}

export const compensationPolicyContent = {
  isDraft: true,
  draftNotice:
    "Editable Draft — Pending Owner Sign-Off. This dedicated page exists so liability and care terms are never buried inside fine print. Exact compensation formulas, reporting windows, and payout rules MUST be confirmed and approved by True Star Dry Cleaners before being treated as binding terms.",
  title: "Compensation & Liability Policy",
  subtitle:
    "A plain-language explanation of how garment inspection, fabric risks, and rare loss-or-damage concerns should be handled fairly.",
  sections: [
    {
      id: "why-separate-page",
      heading: "1. Why We Publish This Separately",
      paragraphs: [
        "Most customers never discover a dry cleaner's liability rules until something goes wrong—often hidden deep inside dense Terms & Conditions. True Star Dry Cleaners maintains this dedicated page so customers can read expectations clearly before leaving valuable garments or home textiles with us.",
      ],
    },
    {
      id: "intake-and-inspection",
      heading: "2. Starting Condition & Pre-Treatment Disclosure",
      paragraphs: [
        "Before cleaning begins, garments should be checked for loose buttons, delicate embroidery, weakened seams, sun-faded edges, unstable dyes, and existing stains. Items carrying elevated risk should be flagged openly so you can decide whether to proceed.",
      ],
      bulletPoints: [
        "Please keep manufacturer care labels attached whenever possible.",
        "Inform us of previous home stain attempts, bleach exposure, or delicate trims.",
        "Verify item count at both handover and collection.",
      ],
    },
    {
      id: "reporting-window",
      heading: "3. Reporting Window for Concerns",
      paragraphs: [
        "If you notice an unexpected issue, missing piece, or damage after receiving your order, inspect items promptly and contact us right away quoting your order details.",
        "[Pending Owner Confirmation: Exact reporting window—for example, 24 or 48 hours from handover—and whether photographic documentation is required.]",
      ],
    },
    {
      id: "compensation-framework",
      heading: "4. Loss or Damage Review & Compensation",
      paragraphs: [
        "Every confirmed claim of loss or accidental processing damage should be reviewed honestly on its facts, starting with the documented intake condition and the nature of the issue.",
        "[Pending Owner Confirmation: Exact maximum liability formula, proof-of-purchase considerations for high-value items, depreciation guidelines if any, and payout method (direct refund vs. service credit). True Star will NOT adopt hidden wallet-only caps without clear upfront consent.]",
      ],
    },
    {
      id: "reasonable-limits",
      heading: "5. Inherent Fabric Limits (Plain Language)",
      paragraphs: [
        "Even with careful specialist handling, certain pre-existing fabric issues sit outside any dry cleaner's control. Once approved by ownership, this section will clearly confirm exclusions such as:",
      ],
      bulletPoints: [
        "Hidden manufacturing defects or unstable dyes that bleed despite normal label-compliant care.",
        "Set-in, oxidised, or heat-fixed stains disclosed beforehand as potentially permanent.",
        "Age-weakened curtain linings, dry-rotted elastic, or brittle vintage textiles.",
        "Items left uncollected beyond an agreed storage window [duration pending owner confirmation].",
      ],
    },
    {
      id: "escalation",
      heading: "6. How to Raise a Concern",
      paragraphs: [
        "You can always call us directly on +91 98112 89989 or +91 98213 18577, email truestardrycleaners@gmail.com, or log a structured enquiry on our Complaints & Resolution SLA page so nothing gets lost.",
      ],
    },
  ] as PolicySection[],
};

export const complaintsPolicyContent = {
  isDraft: true,
  draftNotice:
    "SLA Targets Pending Owner Confirmation. The intake form and reference-number workflow below are built and ready; exact acknowledgement and resolution hour commitments must be approved by True Star Dry Cleaners before going live as formal SLAs.",
  slaMetrics: [
    {
      label: "First Acknowledgement",
      value: "Pending Confirmation",
      detail: "Owner to confirm target response window (e.g., within 4–24 business hours).",
    },
    {
      label: "Initial Review & Update",
      value: "Pending Confirmation",
      detail: "Owner to confirm inspection & follow-up timeline after receiving photos/details.",
    },
    {
      label: "Resolution Target",
      value: "Pending Confirmation",
      detail: "Owner to confirm target closure window for valid garment-care concerns.",
    },
  ],
  steps: [
    {
      title: "Log the Issue Clearly",
      detail:
        "Share your name, phone number, item description, handover date, and what went wrong (missing piece, stain outcome, damage, or billing query).",
    },
    {
      title: "Keep Your Reference Code",
      detail:
        "The form generates a structured reference ID format (e.g., TSDC-YYYYMMDD-XXXX) to help keep your email or phone follow-up organised.",
    },
    {
      title: "Direct Human Review",
      detail:
        "Once connected to True Star's email or tracking backend, issues are reviewed against intake notes and photos rather than closed by automated templates.",
    },
  ],
};

/**
 * Operational confirmation flags.
 * Change `confirmed` flags to `true` and fill exact commitments ONLY after owner sign-off.
 */
export const operationsConfig = {
  pickupAndDelivery: {
    confirmed: false,
    summary:
      "Collection and handover availability depend on item type and location. Please call ahead to confirm whether collection is available for your order in Chhattarpur or Sultanpur.",
  },
  verifiedIntakeProtocol: {
    confirmed: false,
    summary:
      "Our recommended intake standard documents item count, visible fabric condition, and handover timestamp before cleaning begins. Confirm exact documentation format when booking.",
  },
  pretreatmentDisclosure: {
    confirmed: false,
    summary:
      "Pre-existing wear, delicate trims, or stubborn stains that may not resolve completely should be reviewed and acknowledged before specialist treatment begins.",
  },
  turnaround: {
    confirmed: false,
    summary:
      "Ready timelines vary by garment type, fabric delicacy, and order size. We confirm your expected handover timeline once your items are inspected.",
  },
  compensationPolicy: {
    draftStatus: true,
    lastUpdatedLabel: "Draft — Pending Owner Confirmation",
    reportingWindowLabel: "To be confirmed by True Star Dry Cleaners (e.g., 24–48 hours of handover)",
    liabilityCapLabel: "To be confirmed by True Star Dry Cleaners before final publication",
  },
  complaintSla: {
    confirmed: false,
    acknowledgementTarget: "Target response timeline pending owner confirmation",
    resolutionTarget: "Target review window pending owner confirmation",
    backendTrackingLive: false,
  },
  pricing: {
    ratesApproved: false,
    currency: "INR",
    taxNote: "Applicable tax details will be confirmed on your final quotation.",
  },
} as const;

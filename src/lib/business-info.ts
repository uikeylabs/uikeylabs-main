export const BUSINESS_INFO = {
  legalName: "UIKEY LABS",
  entityType: "Sole Proprietorship",
  udyamNumber: "UDYAM-MP-08-0052240",
  domain: "https://uikeylabs.com",
  email: "support@uikeylabs.com",
  emailHref: "mailto:support@uikeylabs.com",
  upiId: "8770912734@ybl",
  phoneDisplay: "+91 8770912734",
  phoneHref: "tel:+918770912734",
  addressFull:
    "96, Mehkar, P.H. No. 54, Mehkar, Block: Ghodadongri, City: Ghodadongri, District: Betul, Madhya Pradesh - 460443, India",
  addressFooter:
    "96, Mehkar, P.H. No. 54, Mehkar, Block: Ghodadongri, City: Ghodadongri, Betul, MP - 460443, India",
  gst: {
    applicable: process.env.GST_APPLICABLE === "true",
    gstin: process.env.GST_NUMBER || "",
    ratePercent: Number(process.env.GST_RATE_PERCENT || "18"),
    note: "GST: Not Applicable (Exempt / Below Threshold / Export of Services under LUT)",
  },
} as const;

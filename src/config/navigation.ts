export interface NavItem {
  label: string;
  href: string;
}

export const navigationConfig = {
  primary: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "Our Process", href: "/how-it-works" },
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
  servicesDropdown: [
    {
      label: "Professional Dry Cleaning",
      href: "/services/dry-cleaning",
      description: "Garment inspection, fabric-specific care & crisp finishing.",
    },
    {
      label: "Curtain Cleaning",
      href: "/services/curtain-cleaning",
      description: "Careful handling for lined, sheer, and heavyweight drapes.",
    },
    {
      label: "Soft Toy Cleaning",
      href: "/services/soft-toy-cleaning",
      description: "Freshness-focused cleaning for plush and fabric toys.",
    },
    {
      label: "Sofa & Fabric Cleaning",
      href: "/services/sofa-fabric-cleaning",
      description: "Assessment-led care for upholstered seating and home fabrics.",
    },
    {
      label: "Shoe Cleaning",
      href: "/services/shoe-cleaning",
      description: "Material-specific care for sneakers, suede, leather & casual shoes.",
    },
    {
      label: "Blanket Cleaning",
      href: "/services/blanket-cleaning",
      description: "Thorough care and structured finishing for bulky winter items.",
    },
  ],
  footerQuickLinks: [
    { label: "Home", href: "/" },
    { label: "About True Star", href: "/about" },
    { label: "Our Services", href: "/services" },
    { label: "Pricing & Estimates", href: "/pricing" },
    { label: "Our Process", href: "/how-it-works" },
    { label: "Fabric Care Guides", href: "/blog" },
    { label: "Service Areas", href: "/areas" },
    { label: "FAQs", href: "/faq" },
    { label: "Contact Us", href: "/contact" },
  ] as NavItem[],
  footerServices: [
    { label: "Professional Dry Cleaning", href: "/services/dry-cleaning" },
    { label: "Shoe Cleaning", href: "/services/shoe-cleaning" },
    { label: "Curtain Cleaning", href: "/services/curtain-cleaning" },
    { label: "Soft Toy Cleaning", href: "/services/soft-toy-cleaning" },
    { label: "Sofa & Fabric Cleaning", href: "/services/sofa-fabric-cleaning" },
    { label: "Blanket Cleaning", href: "/services/blanket-cleaning" },
  ] as NavItem[],
  footerTrustLinks: [
    { label: "Compensation & Liability Policy", href: "/compensation-policy" },
    { label: "Complaints & Resolution SLA", href: "/complaints" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ] as NavItem[],
} as const;

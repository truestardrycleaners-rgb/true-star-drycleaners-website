export type PricingCategoryId =
  | "garments"
  | "shoes"
  | "curtains"
  | "soft-toys"
  | "sofa-fabric"
  | "blankets";

export interface PricingCategory {
  id: PricingCategoryId;
  label: string;
  description: string;
}

export interface PricingEntry {
  id: string;
  category: PricingCategoryId;
  itemName: string;
  unit: string;
  standardDescription: string;
  embellishmentTierNote: string;
  /**
   * STRICT HONESTY RULE:
   * Leave `minPriceInr` and `maxPriceInr` as `null` until True Star Dry Cleaners
   * supplies approved, real price ranges. Never invent placeholder rupee figures.
   */
  minPriceInr: number | null;
  maxPriceInr: number | null;
  notes?: string;
}

export const pricingCategories: PricingCategory[] = [
  {
    id: "garments",
    label: "Garment Dry Cleaning",
    description:
      "Structured formal wear, delicate silks, ethnic wear, and seasonal outer garments priced per piece after inspection.",
  },
  {
    id: "shoes",
    label: "Shoe Cleaning",
    description:
      "Per-pair cleaning estimates tailored by upper material (mesh, canvas, smooth leather, suede, or nubuck).",
  },
  {
    id: "curtains",
    label: "Curtains",
    description:
      "Panel-based estimates accounting for length, lining, pleat heading, and blackout or sheer construction.",
  },
  {
    id: "soft-toys",
    label: "Soft Toys",
    description:
      "Size- and material-based cleaning estimates for plush and fabric toys (pending electronics/trim check).",
  },
  {
    id: "sofa-fabric",
    label: "Sofa & Fabric",
    description:
      "Seat-count or cover-based estimates depending on upholstery fabric and confirmed handling method.",
  },
  {
    id: "blankets",
    label: "Blankets",
    description:
      "Size- and fill-based estimates for single, double, king, woollen, and quilted winter textiles.",
  },
];

export const pricingEntries: PricingEntry[] = [
  // Garments (prices intentionally null until owner approval)
  {
    id: "g-shirt",
    category: "garments",
    itemName: "Formal Shirt / Dress Top",
    unit: "Per piece",
    standardDescription: "Plain cotton, linen, or blended shirting",
    embellishmentTierNote: "Silk, heavy starch preference, or pleated fronts assessed separately",
    minPriceInr: null,
    maxPriceInr: null,
  },
  {
    id: "g-trouser",
    category: "garments",
    itemName: "Trousers / Formal Pants",
    unit: "Per piece",
    standardDescription: "Wool-blend, cotton twill, or tailored trousers",
    embellishmentTierNote: "Delicate wool/silk blends confirmed at inspection",
    minPriceInr: null,
    maxPriceInr: null,
  },
  {
    id: "g-blazer",
    category: "garments",
    itemName: "Blazer / Structured Jacket",
    unit: "Per piece",
    standardDescription: "Single-breasted or lined formal jacket",
    embellishmentTierNote: "Velvet, suede-trim, or designer tailoring assessed individually",
    minPriceInr: null,
    maxPriceInr: null,
  },
  {
    id: "g-suit",
    category: "garments",
    itemName: "2-Piece / 3-Piece Suit",
    unit: "Per set",
    standardDescription: "Matching jacket, trousers, and optional waistcoat",
    embellishmentTierNote: "Tuxedo satin lapels or ceremonial suits quoted after review",
    minPriceInr: null,
    maxPriceInr: null,
  },
  {
    id: "g-saree",
    category: "garments",
    itemName: "Saree (Plain / Silk / Bordered)",
    unit: "Per piece",
    standardDescription: "Everyday, cotton, crepe, or classic silk drape",
    embellishmentTierNote: "Zari, stonework, bridal, or heavily embroidered sarees quoted separately",
    minPriceInr: null,
    maxPriceInr: null,
  },
  {
    id: "g-ethnic",
    category: "garments",
    itemName: "Kurta / Ethnic Set / Occasion Wear",
    unit: "Per piece / set",
    standardDescription: "Tailored kurta sets, festive wear, or light embroidery",
    embellishmentTierNote: "Heavy lehengas, sherwanis & handwork quoted after visual assessment",
    minPriceInr: null,
    maxPriceInr: null,
  },
  {
    id: "g-winter",
    category: "garments",
    itemName: "Woollen Coat / Overcoat / Shawl",
    unit: "Per piece",
    standardDescription: "Structured winter coats, sweaters, or fine shawls",
    embellishmentTierNote: "Cashmere, pashmina & down coats assessed individually",
    minPriceInr: null,
    maxPriceInr: null,
  },
  // Shoe Cleaning
  {
    id: "sh-sneaker",
    category: "shoes",
    itemName: "Sneakers / Sports / Mesh Shoes",
    unit: "Per pair",
    standardDescription: "Everyday knit mesh, athletic, or canvas footwear",
    embellishmentTierNote: "Deep midsole yellowing or heavy mud/oil marks reviewed upfront",
    minPriceInr: null,
    maxPriceInr: null,
  },
  {
    id: "sh-leather",
    category: "shoes",
    itemName: "Leather / Formal Dress Shoes",
    unit: "Per pair",
    standardDescription: "Smooth leather loafers, oxfords, or dress shoes",
    embellishmentTierNote: "Cracked or peeling leather assessed carefully before acceptance",
    minPriceInr: null,
    maxPriceInr: null,
  },
  {
    id: "sh-suede",
    category: "shoes",
    itemName: "Suede / Nubuck / Specialty Footwear",
    unit: "Per pair",
    standardDescription: "Delicate textured uppers requiring low-moisture hand care",
    embellishmentTierNote: "Designer pairs & colour-sensitive trims quoted after inspection",
    minPriceInr: null,
    maxPriceInr: null,
  },
  // Curtains
  {
    id: "c-sheer",
    category: "curtains",
    itemName: "Sheer / Unlined Curtain Panel",
    unit: "Per panel",
    standardDescription: "Lightweight voile, cotton, or unlined linen drape",
    embellishmentTierNote: "Double-height farmhouse panels quoted by dimension",
    minPriceInr: null,
    maxPriceInr: null,
  },
  {
    id: "c-lined",
    category: "curtains",
    itemName: "Lined / Heavyweight Curtain Panel",
    unit: "Per panel",
    standardDescription: "Standard lined living-room or bedroom drape",
    embellishmentTierNote: "Blackout backing, tassels, or pleats checked prior to quoting",
    minPriceInr: null,
    maxPriceInr: null,
  },
  // Soft Toys
  {
    id: "t-small",
    category: "soft-toys",
    itemName: "Small Plush Toy",
    unit: "Per piece",
    standardDescription: "Compact fabric or stitched soft toy",
    embellishmentTierNote: "Check for glued trims or sound boxes prior to acceptance",
    minPriceInr: null,
    maxPriceInr: null,
  },
  {
    id: "t-large",
    category: "soft-toys",
    itemName: "Medium / Large Plush Toy",
    unit: "Per piece",
    standardDescription: "Full-size teddy bear or dense plush item",
    embellishmentTierNote: "Oversized items quoted by filling volume and drying requirements",
    minPriceInr: null,
    maxPriceInr: null,
  },
  // Sofa & Fabric
  {
    id: "s-cover",
    category: "sofa-fabric",
    itemName: "Removable Sofa / Cushion Cover",
    unit: "Per piece / set",
    standardDescription: "Zip-off upholstered cushion or seat cover",
    embellishmentTierNote: "Piping, linen shrinkage risk & colour fastness assessed first",
    minPriceInr: null,
    maxPriceInr: null,
  },
  {
    id: "s-seat",
    category: "sofa-fabric",
    itemName: "Upholstered Fabric Sofa",
    unit: "Per seat",
    standardDescription: "Fixed fabric seating (confirm service method before booking)",
    embellishmentTierNote: "Velvet, light linen & delicate weaves quoted individually",
    minPriceInr: null,
    maxPriceInr: null,
  },
  // Blankets
  {
    id: "b-single",
    category: "blankets",
    itemName: "Single Blanket / Light Throw",
    unit: "Per piece",
    standardDescription: "Standard single fleece, wool-blend, or AC blanket",
    embellishmentTierNote: "Heirloom or delicate natural wool confirmed at inspection",
    minPriceInr: null,
    maxPriceInr: null,
  },
  {
    id: "b-double",
    category: "blankets",
    itemName: "Double / King Blanket or Quilt",
    unit: "Per piece",
    standardDescription: "Heavy winter blanket, duvet, or padded comforter",
    embellishmentTierNote: "Down, silk-filled, or oversized quilts quoted by weight & fill",
    minPriceInr: null,
    maxPriceInr: null,
  },
];

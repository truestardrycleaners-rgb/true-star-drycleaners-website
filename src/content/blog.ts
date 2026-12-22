export interface BlogSectionTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface BlogInlineImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    label: string;
    text: string;
    tone?: "tip" | "warning";
  };
  table?: BlogSectionTable;
  image?: BlogInlineImage;
}

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  eyebrow: string;
  excerpt: string;
  readTime: string;
  publishedDate: string;
  updatedLabel: string;
  authorLabel: string;
  image: BlogInlineImage;
  quickTakeaways: string[];
  sections: BlogSection[];
  faqs: BlogFaqItem[];
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const blogUpcomingTopics = [
  {
    category: "Ethnic Wear Care",
    title: "How to Store Banarasi, Kanjivaram & Heavy Zari Sarees Through Delhi Monsoons",
  },
  {
    category: "Home Textiles",
    title: "Annual Curtain & Winter Quilt Maintenance Checklist for South Delhi Homes",
  },
  {
    category: "Stain Literacy",
    title: "First-Aid Rules for Turmeric, Coffee, Oil & Ink Spills Before Handover",
  },
];

/**
 * Single flagship pillar article answering the most asked questions in the dry-cleaning industry.
 * Built for Featured Snippets, AI Overviews, deep topical authority, and clean Image SEO.
 */
export const blogArticles: BlogArticle[] = [
  {
    slug: "most-asked-dry-cleaning-questions",
    title: "The Most Asked Questions in the Dry-Cleaning Industry—Answered Honestly",
    eyebrow: "Complete Specialist Guide",
    excerpt:
      "Everything customers ask before trusting a dry cleaner with suits, silk sarees, stubborn Indian stains, delicate embroidery, shrinkage risks, curtains, and winter blankets—without marketing fluff.",
    readTime: "9 min read",
    publishedDate: "2026-12-21",
    updatedLabel: "Updated December 2026",
    authorLabel: "True Star Dry Cleaners Editorial Desk",
    image: {
      src: "/images/professional-dry-cleaning-studio-south-delhi.webp",
      alt: "Pressed dark navy blazers, charcoal wool suits, crisp white dress shirts, and a crimson silk saree arranged on wooden hangers inside a specialist dry-cleaning studio",
      caption:
        "Structured suiting, crisp shirting, and delicate silk require individual assessment—never bulk water-wash cycles.",
      width: 1280,
      height: 720,
    },
    quickTakeaways: [
      "Dry cleaning avoids ordinary water immersion and harsh agitation—protecting tailored linings, wool fibres, silk sheen, and metallic zari from warping or shrinkage.",
      "Never rub fresh turmeric (haldi), oil, sindoor, or coffee stains with bar soap or hot water; aggressive rubbing locks pigments deeper into the weave.",
      "No ethical dry cleaner can promise 100% stain removal on aged, heat-set, or oxidised stains—honest pre-treatment assessment always comes first.",
      "Always clean festive sarees, wool suits, and heavy winter blankets before long-term storage in Delhi so hidden sweat, oils, and dust do not yellow or attract odour during monsoon humidity.",
      "Before handing over any high-value garment, ask about intake inspection, pre-treatment risk disclosure, and a plain-language liability policy.",
    ],
    sections: [
      {
        id: "what-actually-happens",
        heading: "1. What Actually Happens During Dry Cleaning—and Is It Really 'Dry'?",
        paragraphs: [
          "Despite the name, dry cleaning is not completely dry. Clothes are cleaned inside specialized closed systems using controlled, non-water liquid cleaning solvents rather than ordinary water and household detergent. That single difference explains why dry cleaning protects garments that home machines routinely ruin.",
          "Water makes natural protein and cellulose fibres—such as silk, wool, rayon, and viscose—swell unevenly as they absorb moisture, then snap back awkwardly while drying. Worse, water softens the glues and canvas interfacing sewn inside structured suit jackets and coats. Dry-cleaning solvents lift oil, grease, perfume residue, and surface grime without swelling those delicate fibres or distorting internal tailoring.",
        ],
        bullets: [
          "First comes inspection: checking care labels, seams, loose buttons, trims, and existing stains.",
          "Targeted pre-treatment addresses specific soil zones (collars, cuffs, hems, or identifiable spills).",
          "Controlled cleaning lifts oil- and solvent-soluble dirt gently without harsh mechanical twisting.",
          "Professional steam finishing restores crisp lapels, smooth saree pleats, and natural garment drape.",
        ],
        image: {
          src: "/images/garment-steam-finishing-wool-blazer.webp",
          alt: "Stainless-steel professional garment steamer finishing the shoulder and lapel of a tailored charcoal wool blazer against a matte warm-stone wall",
          caption:
            "Controlled steam finishing relaxes fibres and restores structured shoulder drape without leaving harsh press shine.",
          width: 1280,
          height: 720,
        },
      },
      {
        id: "which-fabrics-need-it",
        heading: "2. Which Garments Genuinely Need Dry Cleaning (and When Home Care Is Fine)?",
        paragraphs: [
          "Not every item in your wardrobe belongs at a dry cleaner. Everyday sturdy cotton tees and durable denim are designed for normal home care. Specialist dry cleaning exists for fabrics, dyes, and constructions where domestic washing creates real risk of shrinkage, bleeding, dullness, or permanent loss of shape.",
        ],
        table: {
          caption: "Quick Fabric Care Reference — Dry Cleaning vs. Home Care",
          headers: ["Garment / Textile", "Recommended Approach", "Why It Matters"],
          rows: [
            [
              "Structured suits, blazers & wool coats",
              "Specialist dry cleaning",
              "Internal canvas, shoulder pads, and linings warp and pucker in water.",
            ],
            [
              "Silk sarees (Banarasi, Kanjivaram, Tussar)",
              "Specialist dry cleaning",
              "Water swells silk fibres, dulls sheen, and risks tarnishing metallic zari.",
            ],
            [
              "Rayon, viscose & contrast-dyed georgette",
              "Check label / dry clean",
              "High risk of sudden shrinkage and colour bleed across pale borders.",
            ],
            [
              "Lined or blackout curtains",
              "Specialist curtain cleaning",
              "Heavy wet weight tears eyelets and sun-weakened backing shrinks unevenly.",
            ],
            [
              "Heavy wool blankets & winter quilts",
              "Specialist blanket cleaning",
              "Dense filling traps dampness indoors, causing musty odours and clumped loft.",
            ],
            [
              "Sturdy everyday cotton shirts & denim",
              "Label-guided home care (or dry clean for crisp finish)",
              "Resists normal washing unless heavily starched, pleated, or colour-sensitive.",
            ],
          ],
        },
        image: {
          src: "/images/silk-saree-zari-wool-care-india.webp",
          alt: "Flat-lay of folded crimson-and-gold Banarasi silk saree beside charcoal wool suiting and a brass garment brush on warm ivory linen",
          caption:
            "Natural silk, metallic zari borders, and fine suiting wool respond best to separate, label-guided care.",
          width: 1280,
          height: 720,
        },
      },
      {
        id: "indian-stains-haldi-oil-coffee",
        heading: "3. Can Every Stain Really Come Out? (Especially Haldi, Oil, Sindoor & Sweat)",
        paragraphs: [
          "This is the single most common—and most misunderstood—question in the entire industry. The honest answer is no: no responsible dry cleaner can promise 100% stain removal on every mark. Outcomes depend on three things: what caused the stain, how long it has sat in the fibre, and whether someone tried to scrub it at home first.",
          "Indian wardrobes face uniquely stubborn stain chemistry: turmeric (haldi) contains intense natural dye compounds; sindoor and kumkum carry fine mineral pigments; ghee and curry spills combine oil with spices; and perspiration slowly oxidises into yellow underarm rings months after a wedding ends.",
        ],
        callout: {
          label: "First-Aid Rule Before You Bring It In",
          tone: "warning",
          text: "Never rub turmeric, oil, coffee, wine, or ink with a wet cloth or bar soap, and never iron over a stained area. Heat permanently bakes many organic stains into natural fibres, and scrubbing drives pigment deep beneath the weave.",
        },
        bullets: [
          "Blot—never rub—fresh liquid spills gently with a clean dry white tissue.",
          "Shake off loose dry powder (like sindoor or kumkum) carefully outdoors without adding water.",
          "Always tell your cleaner what caused the mark and whether any home remedy was already attempted.",
          "Accept early honesty: if a stain sits on unstable silk dye, pushing harder risks a permanent pale halo that looks worse than the original spot.",
        ],
      },
      {
        id: "shrinkage-colour-bleed",
        heading: "4. Does Dry Cleaning Cause Clothes to Shrink or Lose Colour?",
        paragraphs: [
          "In properly controlled dry cleaning, shrinkage and dye bleeding are far less likely than in domestic water washing—because water swelling and tumble heat are the primary triggers behind shrunken sweaters and bled saree borders.",
          "However, garments occasionally carry hidden manufacturing flaws: poorly fixed artisan dyes (common in heavily saturated reds, maroons, and indigos), relaxed pre-shrinkage shortcuts in rayon blends, or adhesive trims that loosen over time. That is why a careful cleaner tests or reviews suspect colours, trims, and labels before starting—rather than promising blind zero-risk guarantees.",
        ],
      },
      {
        id: "how-often-to-clean",
        heading: "5. How Often Should You Dry Clean Suits, Sarees, Curtains, Soft Toys & Blankets?",
        paragraphs: [
          "Over-cleaning wears down delicate fibres unnecessarily, while waiting too long lets body oils, Delhi dust, and acidic sweat permanently weaken seams and attract odour. The sweet spot depends on how each item is used:",
        ],
        bullets: [
          "Wool suits & blazers: Generally every 4 to 6 wears if aired out on a wide wooden hanger between uses—sooner after visible spills or heavy perspiration.",
          "Festive & bridal silk sarees: Clean right after occasion wear before folding away. Invisible perfume and sweat stains turn yellow quietly inside cupboards over months.",
          "Household & farmhouse curtains: Typically once a year (or more often near busy South Delhi roads like Mandi Road or Chhattarpur where fine dust settles quickly), checking sun-facing linings for brittleness first.",
          "Winter blankets & quilts: Clean at the end of winter before off-season storage, not just in November—making sure dense fills dry thoroughly so monsoon humidity cannot trigger mildew.",
          "Plush soft toys: Refresh periodically when dusty or soiled, after checking seams, glued eyes, and ensuring there are no non-removable electronic sound boxes.",
        ],
      },
      {
        id: "preparing-clothes-before-handover",
        heading: "6. How Should You Prepare Garments & Ask the Right Questions Before Handover?",
        paragraphs: [
          "Most dry-cleaning disputes across India do not begin inside the cleaning drum—they begin at handover, when nobody recorded item count, fragile beads, loose buttons, or existing stains clearly. Spending two minutes preparing your pieces protects both you and the cleaner.",
        ],
        image: {
          src: "/images/finished-garments.webp",
          alt: "Pressed dress shirts, wool trousers, and blazers protected inside breathable matte garment covers on wooden hangers",
          caption:
            "Good dry-cleaning care starts before treatment: clear item count, fabric review, and breathable finishing.",
          width: 1152,
          height: 864,
        },
        bullets: [
          "Empty all pockets carefully—pens, coins, lip balm, and tissue scraps cause avoidable stains inside pockets.",
          "Keep manufacturer care labels attached whenever possible; if snipped off, mention the likely fibre.",
          "Count every piece together at handover—including detached belts, dupattas, waistcoat ties, or cushion covers.",
          "Flag loose sequins, zari pulls, weak seams, or past home stain attempts upfront.",
          "Ask three trust questions before leaving expensive wear: (1) Are risks disclosed before treatment starts? (2) How will my item count be recorded? (3) Where can I read your plain-language liability and complaint policy?",
        ],
        callout: {
          label: "Storage Tip for Delhi Climate",
          tone: "tip",
          text: "Once you bring dry-cleaned clothes home, remove thin protective covers used only for transit if storing for months—natural silk, wool, and quilts last far longer inside breathable cotton or muslin wraps stored away from damp outer walls.",
        },
      },
      {
        id: "dry-cleaning-vs-bulk-washing",
        heading: "7. Why Choose a Dedicated Dry Cleaner Instead of a General Bulk-Washing Shop?",
        paragraphs: [
          "Many outlets market everyday per-kilogram washing alongside delicate dry cleaning. The incentives are completely different: bulk washing rewards speed and volume per machine load, whereas specialist dry cleaning rewards patience, separate fibre sorting, careful pressing, and honest risk communication.",
          "When you are handing over a tailored jacket, an heirloom silk saree, floor-length living-room drapes, or a heavyweight winter quilt, working with a specialist focused solely on dry cleaning and fabric care—and reachable directly by phone or in person at Mandi Road, Sultanpur—means your items are treated as individual pieces, not an anonymous weight ticket.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does dry cleaning ruin delicate buttons, beads, or embroidery?",
        answer:
          "Fragile plastic buttons, glued stonework, and delicate zari require inspection before treatment. Reputable cleaners protect, remove/reattach where feasible, or flag high-risk trims honestly before cleaning starts.",
      },
      {
        question: "Why does my dry-cleaned garment sometimes have a faint scent?",
        answer:
          "A light clean smell can linger briefly after finishing if packed immediately. Airing the garment out on a breathable hanger away from direct sunlight for a short time lets it settle naturally.",
      },
      {
        question: "Should I remove dry-cleaner garment covers right away?",
        answer:
          "Yes—for long-term storage, breathable cotton or muslin bags prevent trapped moisture during Delhi's humid monsoon season, especially on pure silk, wool, and heavy quilts.",
      },
      {
        question: "Is it safe to dry clean curtains that sit in direct afternoon sunlight?",
        answer:
          "Direct UV exposure gradually weakens curtain fibres and linings over years. A specialist should inspect the sun-facing side for brittleness before cleaning so expectations stay realistic.",
      },
      {
        question: "How do I get an honest price estimate before dropping off clothes?",
        answer:
          "Share your item count, category (garment, curtain, soft toy, sofa cover, or blanket), fabric type, and any heavy embroidery or lining details via phone or our quote form for a tailored estimate.",
      },
    ],
    relatedServiceSlug: "dry-cleaning",
    relatedServiceLabel: "Explore Professional Dry Cleaning",
    seo: {
      title: "Most Asked Dry Cleaning Questions — Complete Specialist Guide",
      description:
        "Honest answers to the most asked questions in the dry-cleaning industry: suits, silk sarees, haldi & oil stains, shrinkage, embroidery, curtains, blankets, and handover checklists.",
      keywords: [
        "dry cleaning questions",
        "how does dry cleaning work",
        "silk saree dry cleaning tips",
        "suit dry cleaning frequency",
        "haldi stain dry cleaning India",
        "dry cleaning shrinkage",
      ],
    },
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find((a) => a.slug === slug);
}

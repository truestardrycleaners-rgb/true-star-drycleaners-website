export interface ServiceFaq {
  question: string;
  answer: string;
  requiresConfirmation?: boolean;
}

export interface ServiceItem {
  slug: string;
  name: string;
  shortName: string;
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  summary: string;
  quickAnswer: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  secondaryImage?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  overviewParagraphs: string[];
  careHighlights: Array<{
    title: string;
    description: string;
  }>;
  examplesPendingConfirmation: string[];
  examplesNote: string;
  processNotes: string[];
  limitationsNote: string;
  faqs: ServiceFaq[];
  seo: {
    title: string;
    description: string;
    primaryKeyword: string;
  };
  published: boolean;
}

export const servicesContent: ServiceItem[] = [
  {
    slug: "dry-cleaning",
    name: "Professional Dry Cleaning",
    shortName: "Dry Cleaning",
    eyebrow: "Principal Service",
    heroTitle: "Professional Dry Cleaning for the Clothes You Value.",
    heroSubtitle:
      "Specialist garment care rooted in careful fabric inspection, appropriate treatment selection, and crisp presentation—serving Chhattarpur, Sultanpur, and South Delhi.",
    summary:
      "Dedicated garment dry cleaning built around fabric sensitivity, structural drape, colour consideration, and disciplined finishing—never bulk washing.",
    quickAnswer:
      "True Star Dry Cleaners provides specialist garment dry cleaning at 318, Mandi Road, Sultanpur, opposite DLF Gate No. 3, Chhattarpur Farm, New Delhi 110030 (10:00 AM – 8:30 PM). Every garment is assessed individually by fabric type, care label, and stain condition.",
    image: {
      src: "/images/garment-steam-finishing-wool-blazer.webp",
      alt: "Professional stainless-steel steamer finishing the shoulder and lapel of a tailored charcoal wool blazer",
      width: 1280,
      height: 720,
    },
    secondaryImage: {
      src: "/images/delicate-silk-macro.webp",
      alt: "Crimson silk saree with antique-gold border folded beside fine charcoal wool suiting fabric",
      width: 900,
      height: 1200,
    },
    overviewParagraphs: [
      "Professional dry cleaning exists for garments that cannot safely tolerate ordinary domestic agitation or careless water exposure. Structured linings, natural silks, fine wools, delicate weaves, and richly dyed occasion wear each respond differently to moisture, heat, and mechanical stress.",
      "At True Star Dry Cleaners, every garment is assessed on its own merits—checking fabric composition, care labels, seams, buttons, trims, and visible marks—before deciding on the right specialist cleaning path. Rather than rushing volume through a one-size-fits-all cycle, our focus is on cleaner presentation, thoughtful handling, and honest expectations.",
      "Whether you are preparing formal wear for an important week or preserving special-occasion textiles between seasons, speak with us directly about fabric details and care requirements before handover.",
    ],
    careHighlights: [
      {
        title: "Individual Garment Assessment",
        description:
          "Checking weave, linings, care labels, buttons, and pre-existing wear before cleaning begins.",
      },
      {
        title: "Stain Evaluation & Honesty",
        description:
          "Older, oil-based, or dye-transferred marks are reviewed case by case; we disclose limits rather than making unrealistic promises.",
      },
      {
        title: "Structured Finishing",
        description:
          "Careful pressing and presentation designed to preserve collar shape, pleats, and natural garment drape.",
      },
      {
        title: "Clear Handover Expectations",
        description:
          "Straightforward quotes and realistic timelines confirmed after inspecting the specific garments.",
      },
    ],
    examplesPendingConfirmation: [
      "Suits, blazers & tailored coats",
      "Formal shirts & dress trousers",
      "Silk sarees & bordered ethnic wear",
      "Occasion dresses & embroidered attire",
      "Woollens, shawls & winter jackets",
      "Delicate lined or structured garments",
    ],
    examplesNote:
      "Accepted garment categories and embellishment handling should be confirmed directly with our team when requesting an estimate.",
    processNotes: [
      "Share garment type, fabric detail, and any visible marks during your initial call or enquiry.",
      "Garments are visually inspected prior to treatment so delicate trims or pre-existing wear are noted upfront.",
      "Each piece receives specialist cleaning attention matched to its fabric sensitivity and care label guidance.",
      "Finished garments are checked for presentation and packed neatly for handover.",
    ],
    limitationsNote:
      "Outcomes for aged stains, unstable dyes, fragile sequins, or compromised fabrics depend on garment condition and manufacturer dye fastness. We never promise 100% stain removal or zero shrinkage.",
    faqs: [
      {
        question: "What makes professional dry cleaning different from home washing?",
        answer:
          "Home washing relies on water immersion and mechanical agitation, which can distort structured tailoring, shrink fine wool, or dull delicate silk fibres. Specialist dry cleaning evaluates fabric behaviour and uses controlled garment-care processes aimed at maintaining shape, texture, and finish.",
      },
      {
        question: "Can every stain be completely removed?",
        answer:
          "No ethical dry cleaner can guarantee complete stain removal. Set-in stains, oxidation marks, ink, and dye bleed behave unpredictably depending on fabric and age. We assess stains honestly before treatment so you can decide how to proceed.",
      },
      {
        question: "Should I leave the manufacturer care label attached?",
        answer:
          "Yes. Care labels carry vital fibre and temperature guidance that helps determine the safest approach for your garment. If a label has been removed, please mention the likely fabric type when enquiring.",
      },
      {
        question: "Do you handle heavily embellished or designer wear?",
        answer:
          "Please call or share item details before handover so we can assess beads, zari, stonework, or delicate trims individually and confirm suitability.",
        requiresConfirmation: true,
      },
    ],
    seo: {
      title: "Professional Dry Cleaning Services in South Delhi",
      description:
        "Specialist garment dry cleaning at Mandi Road, Sultanpur, near Chhattarpur, New Delhi 110030. Careful fabric assessment, honest stain evaluation, and crisp finishing.",
      primaryKeyword: "professional dry cleaning South Delhi",
    },
    published: true,
  },
  {
    slug: "shoe-cleaning",
    name: "Shoe Cleaning",
    shortName: "Shoe Cleaning",
    eyebrow: "Footwear Care",
    heroTitle: "Specialist Shoe Cleaning for Sneakers, Leather & Suede.",
    heroSubtitle:
      "Material-specific cleaning and careful finishing for everyday sneakers, formal leather shoes, suede loafers, and delicate footwear—never machine-tumbled.",
    summary:
      "Dedicated footwear cleaning assessed by upper material, sole edge, adhesive sensitivity, and interior lining—helping sneakers and dress shoes look sharp and fresh.",
    quickAnswer:
      "Yes—True Star Dry Cleaners offers specialist shoe cleaning in Sultanpur & Chhattarpur, South Delhi (New Delhi 110030) for white sneakers, knit-mesh sports shoes, canvas footwear, smooth leather shoes, and suede or nubuck pairs. Share pair count and material for an exact quote.",
    image: {
      src: "/images/shoe-cleaning-care-south-delhi.webp",
      alt: "Clean white minimalist leather sneakers beside dark espresso suede loafers and a horsehair shoe brush on travertine stone",
      width: 1280,
      height: 720,
    },
    overviewParagraphs: [
      "Footwear absorbs more daily wear than almost anything else you own—fine South Delhi dust, monsoon splashes, oil marks, yellowing midsoles, and perspiration build up inside linings and stitching. Throwing shoes into a domestic washing machine breaks down midsoles, warps toe boxes, loosens adhesives, and ruins suede or leather finishes permanently.",
      "True Star Dry Cleaners approaches shoe cleaning by identifying the exact upper material—smooth leather, suede, nubuck, knit mesh, canvas, or mixed trims—before deciding how to clean soles, uppers, laces, and interiors carefully. Every pair is inspected upfront so pre-existing scuffs, sole separation, or deep dye stains are discussed honestly.",
      "Whether you are refreshing white everyday sneakers, caring for formal leather shoes, or maintaining suede loafers between seasons, share the material type and condition when enquiring for a clear estimate.",
    ],
    careHighlights: [
      {
        title: "Material-Specific Assessment",
        description:
          "Separating smooth leather, suede, nubuck, canvas, and knit mesh so sensitive dyes and textures are never soaked carelessly.",
      },
      {
        title: "Uppers, Laces & Midsoles",
        description:
          "Targeted cleaning attention for toe boxes, side soles, stitching creases, and removable laces.",
      },
      {
        title: "Controlled Air-Drying Focus",
        description:
          "Avoiding harsh direct heat that shrinks leather, cracks rubber adhesives, or yellows white uppers.",
      },
      {
        title: "Honest Scuff & Wear Limits",
        description:
          "Deep leather cracks, peeled coatings, or permanent sole oxidation are flagged upfront rather than promised away.",
      },
    ],
    examplesPendingConfirmation: [
      "White leather & lifestyle sneakers",
      "Sports & knit-mesh running shoes",
      "Canvas & casual everyday shoes",
      "Formal leather dress shoes & loafers",
      "Suede & nubuck footwear (confirm material suitability)",
    ],
    examplesNote:
      "Please confirm specialty repairs (re-stitching, sole regluing, or colour restoration) and acceptance of delicate designer pairs when enquiring.",
    processNotes: [
      "Share footwear count, type, material (leather, suede, mesh, canvas), and visible stains or scuffs.",
      "Pairs are checked for loose soles, torn mesh, peeling faux leather, or colour-bleed risks before treatment.",
      "Targeted cleaning is performed to match the upper material, lining, and sole finish.",
      "Pairs are dried carefully without harsh heat and checked neatly before handover.",
    ],
    limitationsNote:
      "Cleaning lifts surface dirt, grime, and many everyday marks—it cannot repair cracked leather, peeled synthetic coatings, deep sole scratches, or permanent age-yellowed rubber. Never soak suede or place leather shoes in direct harsh sunlight.",
    faqs: [
      {
        question: "Do you offer shoe cleaning in South Delhi near Chhattarpur and Sultanpur?",
        answer:
          "Yes—shoe cleaning is available at 318, Mandi Road, Sultanpur, opposite DLF Gate No. 3, Chhattarpur Farm, New Delhi 110030. Call +91 98112 89989 or +91 98213 18577 with your shoe material and pair count for an estimate.",
      },
      {
        question: "Why shouldn't I wash sneakers or suede shoes in a washing machine?",
        answer:
          "Machine agitation and soaking weaken sole adhesives, warp structured heel counters, shrink knit uppers, and permanently stiffen or stain suede and natural leather. Material-specific hand care protects both shape and finish.",
      },
      {
        question: "Can yellowed white shoe soles or cracked leather always be restored?",
        answer:
          "Surface grime usually lifts well, but oxidation yellowing inside rubber midsoles and physical peeling or cracks in leather/faux-leather coatings are structural wear rather than dirt. We disclose realistic outcomes before cleaning begins.",
      },
      {
        question: "How is shoe cleaning priced?",
        answer:
          "Estimates depend on footwear type and material—everyday canvas or mesh sneakers differ from delicate suede, nubuck, or structured leather dress shoes. Contact us for a tailored per-pair quote.",
      },
    ],
    seo: {
      title: "Shoe Cleaning in South Delhi | Sneakers, Leather & Suede Care",
      description:
        "Specialist shoe cleaning at True Star Dry Cleaners, Mandi Road, Sultanpur, near Chhattarpur, New Delhi 110030. Careful cleaning for sneakers, leather shoes, suede, and canvas footwear.",
      primaryKeyword: "shoe cleaning South Delhi",
    },
    published: true,
  },
  {
    slug: "curtain-cleaning",
    name: "Curtain Cleaning",
    shortName: "Curtain Cleaning",
    eyebrow: "Home Textile Care",
    heroTitle: "Thoughtful Curtain Cleaning for Brighter Interiors.",
    heroSubtitle:
      "Dedicated fabric care for sheer, lined, and heavyweight drapes—helping refresh dusty window textiles without harsh guesswork.",
    summary:
      "Specialist cleaning for household and farmhouse curtains, assessed by panel fabric, lining construction, pleat heading, and daylight wear.",
    quickAnswer:
      "True Star Dry Cleaners cleans sheer, linen, cotton-blend, lined, and heavyweight curtains near Chhattarpur Farm and Sultanpur, South Delhi. Estimates depend on panel count, height, and lining type—please call to confirm dismantling or collection availability.",
    image: {
      src: "/images/curtain-cleaning.webp",
      alt: "Tall immaculately pressed ivory and oatmeal linen curtains framing a sunlit minimalist window",
      width: 1200,
      height: 900,
    },
    overviewParagraphs: [
      "Curtains quietly collect fine Delhi dust, outdoor pollution, kitchen aromas, and seasonal grime across large expanses of fabric. Because drapes hang directly in sunlight for years, their fibres and linings can become unexpectedly fragile even when they look intact from across the room.",
      "True Star Dry Cleaners approaches curtain cleaning by assessing fabric weight, backing or blackout linings, eyelet or pleat headers, and sun-weakened edges before selecting the cleaning method. Treating drapes carefully helps refresh room brightness while respecting fall and length.",
      "When enquiring, let us know the approximate number of panels, approximate height, fabric type (such as linen, cotton blend, sheer, or lined), and whether any curtains have heavy trims or blackout backing.",
    ],
    careHighlights: [
      {
        title: "Fabric & Lining Assessment",
        description:
          "Distinguishing lightweight sheers, natural linens, and double-layered blackout drapes before treatment.",
      },
      {
        title: "Sun-Fade & Wear Check",
        description:
          "Flagging fragile hems or sun-weakened backing fabrics upfront so there are no surprises after cleaning.",
      },
      {
        title: "Even Hanging Presentation",
        description:
          "Careful finishing focused on smooth pleats and balanced drape when your curtains return to the window.",
      },
      {
        title: "Transparent Panel Quotes",
        description:
          "Estimates are based on actual panel size, material, and lining complexity—never guesswork.",
      },
    ],
    examplesPendingConfirmation: [
      "Sheer & voile panels",
      "Linen & cotton-blend drapes",
      "Lined bedroom & living-room curtains",
      "Blackout or thermal-backed curtains",
      "Large farmhouse window panels",
    ],
    examplesNote:
      "Please confirm panel acceptance, dismantling/rehanging availability, and whether collection is offered for your address before booking.",
    processNotes: [
      "Call or submit an enquiry noting curtain count, rough dimensions, and fabric type.",
      "Panels are inspected for lining separation, UV brittleness, eyelets, or hook hardware.",
      "Cleaning method is selected according to panel weight and backing sensitivity.",
      "Drapes are finished carefully and prepared neatly for handover.",
    ],
    limitationsNote:
      "Prolonged sun exposure can weaken curtain fibres over time; fragile linings or aged rubberised backings may require special handling limits. Dismantling, rehanging, and collection are NOT assumed—please confirm availability with our team.",
    faqs: [
      {
        question: "Do you offer curtain dismantling and rehanging?",
        answer:
          "Dismantling, rehanging, and on-site collection availability must be confirmed directly with our team when you enquire.",
        requiresConfirmation: true,
      },
      {
        question: "How is curtain cleaning priced?",
        answer:
          "Pricing depends on panel dimensions, fabric weight, pleat structure, and lining type (such as blackout or interlined drapes). Contact us with your panel details for a tailored estimate.",
      },
      {
        question: "Can sun-damaged curtains always be safely cleaned?",
        answer:
          "Curtains exposed to strong afternoon sunlight can become brittle beneath the surface. We inspect lining and outer edges before cleaning and advise honestly if a fabric shows risk of tearing.",
      },
    ],
    seo: {
      title: "Curtain Cleaning in South Delhi | Chhattarpur & Sultanpur",
      description:
        "Specialist curtain dry cleaning near Chhattarpur and Sultanpur, New Delhi 110030. Careful assessment for sheer, linen, lined, and heavyweight drapes.",
      primaryKeyword: "curtain cleaning South Delhi",
    },
    published: true,
  },
  {
    slug: "soft-toy-cleaning",
    name: "Soft Toy Cleaning",
    shortName: "Soft Toy Cleaning",
    eyebrow: "Delicate Plush Care",
    heroTitle: "Gentle, Fresh Cleaning for Well-Loved Soft Toys.",
    heroSubtitle:
      "Assessment-led cleaning for plush and fabric soft toys—helping restore freshness and tidy appearance without rough handling.",
    summary:
      "Thoughtful care for plush and stitched fabric toys, checking filling type, delicate seams, and glued accessories before cleaning begins.",
    quickAnswer:
      "True Star Dry Cleaners offers freshness-focused cleaning for fabric and plush soft toys in Sultanpur & Chhattarpur, South Delhi. Seams, trims, and filling are checked beforehand; please disclose any battery or sound modules when enquiring.",
    image: {
      src: "/images/soft-toy-cleaning.webp",
      alt: "Two clean classic cream and taupe knit cotton teddy bears resting on a folded white linen blanket",
      width: 1200,
      height: 900,
    },
    overviewParagraphs: [
      "Plush and fabric soft toys absorb dust, surface soil, and everyday spills quickly, yet their stitched seams, synthetic fur piles, internal stuffing, and decorative eyes rarely tolerate rough machine tumbling or excessive heat.",
      "True Star Dry Cleaners evaluates each toy individually—checking outer fabric texture, seams, stuffing density, attached accessories, and care tags—before selecting an appropriate freshness-focused cleaning method.",
      "We keep our claims straightforward and responsible: we focus on careful, hygienic-minded fabric cleaning and gentle drying to refresh appearance and feel, without making unverified medical disinfection or allergen-elimination promises.",
    ],
    careHighlights: [
      {
        title: "Seam & Trim Inspection",
        description:
          "Checking loose stitching, glued eyes, ribbons, and battery compartments before any treatment.",
      },
      {
        title: "Pile & Texture Care",
        description:
          "Gentle handling intended to preserve softness and avoid matting plush fibres.",
      },
      {
        title: "Thorough Drying Attention",
        description:
          "Careful drying focus so internal filling does not remain damp or clumped inside the toy.",
      },
      {
        title: "Size-Based Estimates",
        description:
          "Honest quote confirmation based on toy height, outer material, and internal fill complexity.",
      },
    ],
    examplesPendingConfirmation: [
      "Standard plush teddy bears & stuffed animals",
      "Oversized fabric plush toys",
      "Knit cotton & cloth dolls",
      "Decorative fabric cushions & nursery plush items",
    ],
    examplesNote:
      "Toys containing non-removable electronics, sound modules, or fragile antique fills may not be suitable—please confirm before handover.",
    processNotes: [
      "Share the approximate size, quantity, and whether the toy has electronics or delicate trims.",
      "Each piece is checked for loose seams, tears, or attached decorative parts.",
      "Suitable fabric-safe cleaning is applied according to outer material and filling.",
      "Drying and finishing aim to leave the plush looking neat and feeling fresh.",
    ],
    limitationsNote:
      "We do not make medical-grade sanitisation, sterilisation, or allergen-elimination claims. Non-removable battery packs and fragile glued parts are assessed cautiously before acceptance.",
    faqs: [
      {
        question: "Can soft toys with batteries or sound boxes be cleaned?",
        answer:
          "Items with sealed electronic mechanisms require special caution and are often unsuitable for standard cleaning immersion. Please mention any sound boxes or batteries during your enquiry so we can advise clearly.",
      },
      {
        question: "Do you make medical disinfection or allergy-removal claims?",
        answer:
          "No. We focus on careful, hygienic-minded fabric cleaning to refresh soft toys and remove everyday dust and surface dirt, without making unsupported clinical disinfection guarantees.",
      },
      {
        question: "How is soft toy cleaning quoted?",
        answer:
          "Estimates depend on toy size, plush material, quantity, and any delicate construction details. Call us or send an enquiry for a personalised quote.",
      },
    ],
    seo: {
      title: "Soft Toy Cleaning in South Delhi | Plush & Fabric Care",
      description:
        "Careful soft toy and plush fabric cleaning at True Star Dry Cleaners, Sultanpur, near Chhattarpur, New Delhi 110030. Call for a size-based estimate.",
      primaryKeyword: "soft toy cleaning South Delhi",
    },
    published: true,
  },
  {
    slug: "sofa-fabric-cleaning",
    name: "Sofa & Fabric Cleaning",
    shortName: "Sofa & Fabric",
    eyebrow: "Upholstery & Interior Textiles",
    heroTitle: "Assessment-Led Care for Sofas and Interior Fabrics.",
    heroSubtitle:
      "Specialist fabric-cleaning enquiries for upholstered seating, removable covers, and household textiles—tailored around material sensitivity.",
    summary:
      "Thoughtful cleaning attention for fabric sofas and upholstery, reviewing weave stability, dye fastness, and cushion construction before work begins.",
    quickAnswer:
      "True Star Dry Cleaners accepts sofa and fabric cleaning enquiries in South Delhi (Sultanpur & Chhattarpur, 110030). Share your seat count, upholstery fabric, and whether covers unzip so our team can confirm the exact cleaning method and quote.",
    image: {
      src: "/images/sofa-fabric-cleaning.webp",
      alt: "Spotless oatmeal-linen upholstered three-seater sofa in a bright modern South Delhi living room",
      width: 1200,
      height: 900,
    },
    overviewParagraphs: [
      "Fabric sofas anchor the living room yet endure continuous daily contact—dust, body oils, food spills, and shifting humidity gradually settle into woven fibres and seams. Because upholstery materials range from sturdy weaves to sensitive velvets, linens, and textured blends, guessing with off-the-shelf sprays often leaves water rings or colour patches.",
      "True Star Dry Cleaners takes an assessment-first approach to sofa and fabric cleaning. We ask about the upholstery type, seating size, removable versus fixed covers, and visible spill history so we can recommend the right handling path and confirm practical logistics upfront.",
      "Whether you are refreshing removable fabric covers or enquiring about complete upholstered seating, speaking directly with our team ensures you receive honest expectations on suitability, care method, and pricing.",
    ],
    careHighlights: [
      {
        title: "Upholstery Fibre Review",
        description:
          "Distinguishing cotton blends, linen, chenille, velvet, and textured weaves before selecting treatment.",
      },
      {
        title: "Honest Spill Assessment",
        description:
          "Setting realistic expectations for older coffee, oil, ink, or pet-related marks prior to work.",
      },
      {
        title: "Method Transparency",
        description:
          "Confirming clearly whether your fabric item is cleaned as a removable cover or requires a specific handling arrangement.",
      },
      {
        title: "Clear Seating Estimates",
        description:
          "Tailored quotes based on seat count, fabric category, cushion style, and overall condition.",
      },
    ],
    examplesPendingConfirmation: [
      "Removable sofa & cushion covers",
      "Fabric upholstered seating (3-seater, L-shape, armchairs)",
      "Dining chair fabric seats",
      "Fabric headboards & ottomans",
    ],
    examplesNote:
      "On-site versus workshop service method, equipment suitability, and South Delhi visit availability must be confirmed when enquiring.",
    processNotes: [
      "Share your sofa size (e.g., seat count), fabric type, and whether covers are removable.",
      "Our team confirms the appropriate cleaning method and service feasibility for your location.",
      "Fabric sensitivity, seams, and existing marks are reviewed before cleaning starts.",
      "Finish and drying guidance are shared clearly upon completion.",
    ],
    limitationsNote:
      "We do not assume on-site service availability, dismantling, or specific extraction machinery on every order. Always confirm exact method and coverage with True Star before scheduling.",
    faqs: [
      {
        question: "Is sofa cleaning performed at my home or at your workshop?",
        answer:
          "Service method depends on whether your upholstery consists of removable fabric covers or fixed frames. Please call us directly to confirm on-site visit availability and the exact method for your sofa.",
        requiresConfirmation: true,
      },
      {
        question: "Can water-ring marks or old spills always be lifted?",
        answer:
          "Older or previously treated spills can set deeply into backing foam or stain fibres unevenly. We assess visible marks honestly and explain realistic outcomes before starting.",
      },
      {
        question: "What details should I share to get a sofa cleaning quote?",
        answer:
          "Share the number of seats, approximate fabric type (such as linen, velvet, or woven polyester blend), whether covers unzip, and your locality (e.g., Chhattarpur or Sultanpur).",
      },
    ],
    seo: {
      title: "Sofa & Fabric Cleaning in South Delhi | Upholstery Care",
      description:
        "Assessment-led sofa and fabric upholstery cleaning enquiries in South Delhi near Chhattarpur and Sultanpur, New Delhi 110030. Request a tailored estimate.",
      primaryKeyword: "sofa cleaning South Delhi",
    },
    published: true,
  },
  {
    slug: "blanket-cleaning",
    name: "Blanket Cleaning",
    shortName: "Blanket Cleaning",
    eyebrow: "Heavy Textile Care",
    heroTitle: "Deep, Careful Cleaning for Heavy Blankets & Quilts.",
    heroSubtitle:
      "Built for bulky seasonal textiles that overwhelm household care—focused on clean freshness, thorough drying, and neat seasonal storage finish.",
    summary:
      "Specialist cleaning and drying attention for single, double, wool, and quilted blankets, prepared for fresh everyday use or folded off-season storage.",
    quickAnswer:
      "True Star Dry Cleaners cleans single, double, king, woollen, and quilted winter blankets at 318, Mandi Road, Sultanpur, near Chhattarpur Farm, New Delhi 110030—focused on thorough drying and neat storage folding.",
    image: {
      src: "/images/blanket-cleaning.webp",
      alt: "Neatly folded stack of luxury ivory, stone grey, and charcoal wool blankets on a warm oak bench",
      width: 1200,
      height: 900,
    },
    overviewParagraphs: [
      "Heavy blankets and winter quilts are notoriously difficult to care for properly at home. Even when they fit inside a domestic drum, trapped moisture inside thick filling can create musty odours, uneven clumping, and flattened loft.",
      "True Star Dry Cleaners handles bulky blankets with attention to outer fabric, inner filling, weight, and thorough drying—helping winter textiles feel fresh, clean, and ready for either immediate comfort or careful seasonal storage.",
      "Contact us with the approximate blanket size (single, double, or king), quantity, and material type so we can provide an accurate estimate and confirm expected handover timing.",
    ],
    careHighlights: [
      {
        title: "Material & Weight Sorting",
        description:
          "Evaluating fleece, acrylic, wool, mink-style, and quilted cotton blankets individually before cleaning.",
      },
      {
        title: "Complete Drying Focus",
        description:
          "Careful drying attention so dense seams and inner fill are thoroughly dried rather than left damp.",
      },
      {
        title: "Neat Folded Presentation",
        description:
          "Structured folding and tidy presentation suited for wardrobe storage between Delhi winters.",
      },
      {
        title: "No Hidden Surprise Tiers",
        description:
          "Clear quote confirmation by blanket size and material prior to leaving your items.",
      },
    ],
    examplesPendingConfirmation: [
      "Single & double heavy winter blankets",
      "Woollen & blended woven blankets",
      "Quilts & padded comforters (razai / duvets)",
      "Light AC blankets & cotton throws",
    ],
    examplesNote:
      "Specialty fills (such as down, silk-filled quilts, or hand-quilted heirlooms) should be discussed upfront to confirm safe handling.",
    processNotes: [
      "Share blanket count, size (single/double/king), and fabric/fill type when enquiring.",
      "Each item is checked for worn binding, loose stitches, or heavy soil patches.",
      "Appropriate cleaning and thorough drying are performed to suit the textile's weight.",
      "Finished blankets are folded neatly and prepared for handover.",
    ],
    limitationsNote:
      "Turnaround time varies with blanket thickness, weather drying considerations, and seasonal demand. Exact ready dates are confirmed at handover rather than guaranteed generically.",
    faqs: [
      {
        question: "How long does blanket cleaning usually take?",
        answer:
          "Timelines depend on blanket weight, fill thickness, and seasonal order volume. Please call or confirm when dropping off your items so we can give you a realistic ready date.",
        requiresConfirmation: true,
      },
      {
        question: "Should I get blankets cleaned before storing them after winter?",
        answer:
          "Yes—storing uncleaned blankets traps perspiration, skin oils, and dust inside fibres for months, making odours and yellowing more likely next winter. Cleaning before storage helps keep them fresher between seasons.",
      },
      {
        question: "Do you handle woollen blankets and thick winter quilts?",
        answer:
          "Blanket care is one of our core confirmed services. Please share whether your quilt is cotton, wool, down, or synthetic-filled so we can confirm suitability and provide an accurate quote.",
      },
    ],
    seo: {
      title: "Blanket Cleaning in South Delhi | Quilts & Heavy Textiles",
      description:
        "Specialist heavy blanket and winter quilt cleaning near Chhattarpur and Sultanpur, New Delhi 110030. Thorough care, drying attention, and neat storage folding.",
      primaryKeyword: "blanket cleaning South Delhi",
    },
    published: true,
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesContent.find((s) => s.slug === slug && s.published);
}

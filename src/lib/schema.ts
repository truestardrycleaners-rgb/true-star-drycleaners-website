import { contactConfig } from "@/config/contact";
import { reviewsConfig } from "@/config/reviews";
import { seoConfig } from "@/config/seo";
import { siteConfig } from "@/config/site";
import { servicesContent, type ServiceItem } from "@/content/services";
import type { BlogArticle } from "@/content/blog";
import { processContent } from "@/content/process";

/**
 * Generates strictly verified JSON-LD LocalBusiness markup with OfferCatalog
 * for SEO + AEO + GEO entity discovery.
 * Omits geo coordinates, openingHoursSpecification, priceRange, and ratings until verified.
 */
export function buildLocalBusinessSchema() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${seoConfig.siteUrl}/#business`,
    name: siteConfig.name,
    alternateName: "True Star",
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    url: seoConfig.siteUrl,
    email: contactConfig.email,
    telephone: contactConfig.phones.map((p) => p.e164),
    logo: `${seoConfig.siteUrl}${siteConfig.logo.lightSurfaceSrc}`,
    image: [
      `${seoConfig.siteUrl}/images/hero-garments.webp`,
      `${seoConfig.siteUrl}/images/professional-dry-cleaning-studio-south-delhi.webp`,
      `${seoConfig.siteUrl}/images/shoe-cleaning-care-south-delhi.webp`,
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: "Sultanpur, New Delhi",
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    areaServed: [
      { "@type": "Place", name: "Sultanpur, New Delhi 110030" },
      { "@type": "Place", name: "Chhattarpur, New Delhi 110030" },
    ],
    knowsAbout: [
      "Dry Cleaning",
      "Shoe Cleaning",
      "Curtain Cleaning",
      "Soft Toy Cleaning",
      "Sofa and Fabric Cleaning",
      "Blanket Cleaning",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "True Star Dry Cleaners Services",
      itemListElement: servicesContent
        .filter((s) => s.published)
        .map((svc) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: svc.name,
            description: svc.summary,
            url: `${seoConfig.siteUrl}/services/${svc.slug}`,
          },
        })),
    },
  };

  if (contactConfig.geo) {
    schema.geo = {
      "@type": "GeoCoordinates",
      latitude: contactConfig.geo.latitude,
      longitude: contactConfig.geo.longitude,
    };
  }

  if (contactConfig.googleBusinessProfileUrl) {
    schema.hasMap = contactConfig.googleBusinessProfileUrl;
  }

  const sameAsLinks: string[] = [
    ...siteConfig.socialLinks.map((s) => s.href),
    ...(contactConfig.googleBusinessProfileUrl
      ? [contactConfig.googleBusinessProfileUrl]
      : []),
  ];
  if (sameAsLinks.length > 0) {
    schema.sameAs = sameAsLinks;
  }

  if (
    reviewsConfig.averageRating !== null &&
    reviewsConfig.totalReviewCount !== null &&
    reviewsConfig.verifiedReviews.length > 0
  ) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: reviewsConfig.averageRating,
      reviewCount: reviewsConfig.totalReviewCount,
    };
  }

  return schema;
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${seoConfig.siteUrl}/#website`,
    url: seoConfig.siteUrl,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: "en-IN",
    publisher: { "@id": `${seoConfig.siteUrl}/#business` },
  };
}

export function buildHowToSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How True Star Dry Cleaners Handles Garments & Specialist Items",
    description:
      "Six-stage assessment-led garment and specialist fabric-care workflow from enquiry to handover.",
    step: processContent.steps.map((step, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: step.title,
      text: step.summary,
    })),
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${seoConfig.siteUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildServiceSchema(service: ServiceItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.summary,
    url: `${seoConfig.siteUrl}/services/${service.slug}`,
    provider: {
      "@id": `${seoConfig.siteUrl}/#business`,
    },
    areaServed: [
      { "@type": "Place", name: "Sultanpur, New Delhi 110030" },
      { "@type": "Place", name: "Chhattarpur, New Delhi 110030" },
    ],
    image: `${seoConfig.siteUrl}${service.image.src}`,
  };
}

export function buildFaqSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleSchema(article: BlogArticle) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedDate,
    dateModified: article.publishedDate,
    keywords: article.seo.keywords.join(", "),
    image: [
      {
        "@type": "ImageObject",
        url: `${seoConfig.siteUrl}${article.image.src}`,
        width: article.image.width,
        height: article.image.height,
        caption: article.image.caption,
      },
      ...article.sections
        .filter((s) => s.image)
        .map((s) => ({
          "@type": "ImageObject",
          url: `${seoConfig.siteUrl}${s.image!.src}`,
          width: s.image!.width,
          height: s.image!.height,
          caption: s.image!.caption,
        })),
    ],
    url: `${seoConfig.siteUrl}/blog/${article.slug}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${seoConfig.siteUrl}/blog/${article.slug}`,
    },
    author: {
      "@type": "Organization",
      name: article.authorLabel,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${seoConfig.siteUrl}${siteConfig.logo.lightSurfaceSrc}`,
      },
    },
  };
}

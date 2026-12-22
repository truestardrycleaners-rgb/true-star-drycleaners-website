import type { MetadataRoute } from "next";
import { seoConfig } from "@/config/seo";
import { publishedAreas } from "@/content/areas";
import { blogArticles } from "@/content/blog";
import { servicesContent } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = seoConfig.siteUrl;

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${base}`,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${base}/images/hero-garments.webp`,
        `${base}/images/professional-dry-cleaning-studio-south-delhi.webp`,
      ],
    },
    ...[
      "/services",
      "/pricing",
      "/how-it-works",
      "/about",
      "/compensation-policy",
      "/complaints",
      "/areas",
      "/faq",
      "/blog",
      "/contact",
      "/privacy-policy",
      "/terms-and-conditions",
    ].map((route) => ({
      url: `${base}${route}`,
      changeFrequency: "monthly" as const,
      priority:
        route === "/services" || route === "/pricing" || route === "/blog"
          ? 0.9
          : 0.7,
    })),
  ];

  for (const svc of servicesContent.filter((s) => s.published)) {
    entries.push({
      url: `${base}/services/${svc.slug}`,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [
        `${base}${svc.image.src}`,
        ...(svc.secondaryImage ? [`${base}${svc.secondaryImage.src}`] : []),
      ],
    });
  }

  for (const area of publishedAreas) {
    entries.push({
      url: `${base}/areas/${area.slug}`,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  for (const post of blogArticles) {
    const postImages = [
      `${base}${post.image.src}`,
      ...post.sections
        .filter((s) => s.image)
        .map((s) => `${base}${s.image!.src}`),
    ];
    entries.push({
      url: `${base}/blog/${post.slug}`,
      lastModified: post.publishedDate,
      changeFrequency: "monthly",
      priority: 0.85,
      images: postImages,
    });
  }

  return entries;
}

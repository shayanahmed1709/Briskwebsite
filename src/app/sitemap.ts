import type { MetadataRoute } from "next";

const siteUrl = "https://briskcyber.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/digital-products`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/industries`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/threat-intelligence`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/case-studies`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/contact`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/book-assessment`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];
}

import type { MetadataRoute } from "next";
import { SITE_INFO } from "@/data/site";
import { BLOG_POSTS } from "@/data/blog";
import { FIVE_PILLARS } from "@/data/pillars";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_INFO.domain;
  const staticRoutes = [
    "",
    "/our-story",
    "/team",
    "/the-challenge",
    "/our-approach",
    "/our-impact",
    "/pillars",
    "/products",
    "/blog",
    "/join-us",
    "/donate",
    "/contact",
    "/privacy-policy",
    "/terms-conditions",
    "/refund-policy",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/donate" ? 0.9 : 0.7,
  }));

  const pillarEntries: MetadataRoute.Sitemap = FIVE_PILLARS.map((pillar) => ({
    url: `${baseUrl}/pillars/${pillar.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  return [...staticEntries, ...pillarEntries, ...blogEntries];
}

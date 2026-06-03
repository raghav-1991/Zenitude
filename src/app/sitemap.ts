import type { MetadataRoute } from "next";
import { COBOT_SOLUTIONS } from "@/data/cobot-solutions";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: absoluteUrl("/"),
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: absoluteUrl("/solutions"),
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.95,
        },
        {
            url: absoluteUrl("/industries"),
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: absoluteUrl("/impact"),
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: absoluteUrl("/about"),
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.85,
        },
        {
            url: absoluteUrl("/digital-twin"),
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: absoluteUrl("/robotics"),
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.85,
        },
        {
            url: absoluteUrl("/privacy-policy"),
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 0.3,
        },
        {
            url: absoluteUrl("/terms-of-service"),
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 0.3,
        },
        {
            url: absoluteUrl("/disclaimer-policy"),
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 0.25,
        },
        {
            url: absoluteUrl("/refund-cancellation-policy"),
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 0.25,
        },
    ];

    const cobotRoutes: MetadataRoute.Sitemap = COBOT_SOLUTIONS.map((c) => ({
        url: absoluteUrl(`/robotics/${c.slug}`),
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.8,
    }));

    return [...staticRoutes, ...cobotRoutes];
}

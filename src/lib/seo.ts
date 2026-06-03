import type { Metadata } from "next";
import { absoluteUrl, siteUrl } from "@/lib/site";

/** Display brand (matches title template suffix). */
export const SITE_BRAND = "Zenitude";

/** Product / marketing name */
export const SITE_NAME_MARKETING = "Zenitude.ai";

export const SITE_TAGLINE = "Enterprise AI Solutions for Industry";

export const DEFAULT_DESCRIPTION =
    "Zenitude delivers AI-driven operational intelligence for industry — VizeOne for OEM field execution and after-sales, VizeEst for estimation and pre-construction, robotics, and digital twin capabilities.";

const DEFAULT_OG = "/og-image.png";
const DEFAULT_TWITTER = "/twitter-image.png";

export type PageSeoInput = {
    /** Page title before template (e.g. "Solutions" or full phrase without repeating brand). */
    title: string;
    description: string;
    path: string;
    keywords?: string[];
    /** Override OG/Twitter image path under `public/` */
    ogImagePath?: string;
    /** Twitter often uses same as OG; defaults to og image */
    twitterImagePath?: string;
};

/**
 * Consistent enterprise metadata: canonical, Open Graph, Twitter, robots.
 * Root layout `title.template` appends ` | Zenitude` when `title` is a string.
 */
export function buildPageMetadata(input: PageSeoInput): Metadata {
    const url = absoluteUrl(input.path);
    const ogPath = input.ogImagePath ?? DEFAULT_OG;
    const twPath = input.twitterImagePath ?? ogPath;
    const ogAbs = absoluteUrl(ogPath);
    const twAbs = absoluteUrl(twPath);

    return {
        title: input.title,
        description: input.description,
        ...(input.keywords?.length ? { keywords: input.keywords } : {}),
        alternates: {
            canonical: url,
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                "max-image-preview": "large",
                "max-snippet": -1,
                "max-video-preview": -1,
            },
        },
        openGraph: {
            type: "website",
            locale: "en_US",
            url,
            siteName: SITE_BRAND,
            title: input.title,
            description: input.description,
            images: [
                {
                    url: ogAbs,
                    width: 1200,
                    height: 630,
                    alt: input.title,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            site: "@zenitudeai",
            creator: "@zenitudeai",
            title: input.title,
            description: input.description,
            images: [twAbs],
        },
    };
}

/** Search engine verification from env (optional). */
export function siteVerification(): Metadata["verification"] {
    const google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
    const yandex = process.env.NEXT_PUBLIC_YANDEX_VERIFICATION;
    const other: Record<string, string> = {};
    if (google) other.google = google;
    if (yandex) other.yandex = yandex;
    if (Object.keys(other).length === 0) return undefined;
    return other;
}

export { siteUrl, absoluteUrl, DEFAULT_OG, DEFAULT_TWITTER };

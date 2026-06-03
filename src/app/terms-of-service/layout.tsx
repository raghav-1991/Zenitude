import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Terms of Service",
    description:
        "Terms governing use of Zenitude websites, software, APIs, AI and AR products, support, training, and related enterprise services.",
    path: "/terms-of-service",
    keywords: ["Zenitude terms", "software terms of use", "enterprise SaaS terms", "service agreement"],
});

export default function TermsOfServiceLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}

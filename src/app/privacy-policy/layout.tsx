import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Privacy Policy",
    description:
        "How Zenitude collects, uses, secures, and protects personal and organizational data across websites, platforms, mobile apps, cloud services, and APIs.",
    path: "/privacy-policy",
    keywords: [
        "Zenitude privacy",
        "data protection",
        "GDPR",
        "enterprise privacy policy",
        "AI data handling",
    ],
});

export default function PrivacyPolicyLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}

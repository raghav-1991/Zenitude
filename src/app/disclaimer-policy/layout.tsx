import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Disclaimer Policy",
    description:
        "Disclaimer for Zenitude websites and services covering warranties, liability limits, AI-generated outputs, third-party links, and regulatory clarifications.",
    path: "/disclaimer-policy",
    keywords: ["Zenitude disclaimer", "AI disclaimer", "enterprise legal disclaimer"],
});

export default function DisclaimerPolicyLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}

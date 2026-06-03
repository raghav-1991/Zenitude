import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Impact — Metrics That Matter",
    description:
        "See how Zenitude improves installs, reduces rework, accelerates estimates, and scales bid capacity with adoption-friendly workflows built for the field and the office.",
    path: "/impact",
    keywords: ["ROI", "industrial metrics", "installation KPIs", "estimation accuracy", "Zenitude impact"],
});

export default function ImpactLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}

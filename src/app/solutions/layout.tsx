import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "The Zenitude Stack — VizeOne & VizeEst",
    description:
        "One intelligence layer for industrial execution and estimation: VizeOne for OEM after-sales and field service, VizeEst for steel fabrication and construction pre-bid — accuracy, consistency, and measurable outcomes.",
    path: "/solutions",
    keywords: [
        "Zenitude Stack",
        "VizeOne",
        "VizeEst",
        "industrial AI",
        "OEM software",
        "estimation software",
        "pre-construction",
    ],
});

export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}

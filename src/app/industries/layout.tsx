import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Industries — OEM, Construction, Steel & More",
    description:
        "Zenitude serves industrial OEMs, steel fabrication, construction and EPC, HVAC and MEP, utilities, and operations teams that need precision in execution and estimation.",
    path: "/industries",
    keywords: [
        "industrial OEM",
        "steel fabrication",
        "construction software",
        "EPC",
        "HVAC MEP",
        "field service industries",
    ],
});

export default function IndustriesLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}

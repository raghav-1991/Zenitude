import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Why Zenitude — Human-First Industrial AI",
    description:
        "Human-first design, lifecycle-aware tools, and outcome-driven analytics — Zenitude connects estimation and execution without forcing one workflow to do everything.",
    path: "/about",
    keywords: [
        "Zenitude philosophy",
        "human-first AI",
        "lifecycle software",
        "industrial UX",
        "enterprise AI design",
    ],
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}

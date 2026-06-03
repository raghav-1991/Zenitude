import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Autonomous robotics & collaborative cobots",
    description:
        "Explore Zenitude robotics: warehouse picking AMRs, machine-tending cobots, hospital delivery robots, and retail assistance platforms — built for safe collaboration and enterprise integration.",
    path: "/robotics",
    keywords: [
        "Zenitude robotics",
        "collaborative robots",
        "warehouse AMR",
        "machine tending",
        "hospital delivery robot",
        "retail cobot",
        "industrial automation",
    ],
});

export default function RoboticsLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}

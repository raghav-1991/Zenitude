import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Digital Twin Platform — Simulate, Monitor & Optimize",
    description:
        "Build virtual replicas of physical assets, processes, and systems. Zenitude designs custom digital twin platforms using IoT, AI, and advanced 3D modeling to simulate, monitor, and optimize performance in real time across industries.",
    path: "/digital-twin",
    keywords: [
        "Digital Twin",
        "Digital Twin Platform",
        "IoT Integration",
        "Predictive Maintenance",
        "Real-Time Monitoring",
        "3D Visualization",
        "AI Analytics",
        "Simulation Engine",
        "Industrial IoT",
        "Smart Manufacturing",
        "Structural Health Monitoring",
        "Edge Computing",
        "SCADA Integration",
        "Asset Performance Management",
        "MQTT",
        "OPC-UA",
        "TimescaleDB",
        "Azure Digital Twins",
        "Physics-Informed Neural Networks",
    ],
});

export default function DigitalTwinLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}

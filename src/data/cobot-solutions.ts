export type CobotSolution = {
    slug: string;
    title: string;
    subtitle: string;
    /** Meta description (~155 chars) */
    description: string;
    metaTitle: string;
    keywords: string[];
    image: string;
    bullets: string[];
};

export const COBOT_SOLUTIONS: CobotSolution[] = [
    {
        slug: "warehouse-picking-cobot",
        title: "Autonomous Warehouse Picking Cobot",
        metaTitle: "Autonomous Warehouse Picking Cobot — LiDAR AMR & Fleet Integration",
        subtitle:
            "Shelf-to-bin automation with fleet-ready navigation, sensing, and scheduling for high-mix warehouse floors.",
        description:
            "Zenitude autonomous warehouse picking cobot: LiDAR + SLAM navigation, collaborative arm with force sensing, barcode and object detection, fleet management, obstacle avoidance, and automated charging.",
        keywords: [
            "warehouse cobot",
            "autonomous mobile robot",
            "AMR warehouse",
            "pick and place robot",
            "LiDAR SLAM",
            "collaborative robot arm",
            "warehouse automation",
            "fleet robotics",
        ],
        image: "/cobots/01_Robot.png",
        bullets: [
            "Autonomous navigation using LiDAR + SLAM",
            "Collaborative robotic arm with force sensing",
            "AI-based object detection and barcode scanning",
            "Autonomous shelf-to-bin pick-and-place",
            "Fleet management integration for multi-robot operation",
            "Dynamic obstacle avoidance in human environments",
            "Automated charging and task scheduling",
        ],
    },
    {
        slug: "machine-tending-cobot",
        title: "Mobile Machine-Tending Cobot",
        metaTitle: "Mobile Machine-Tending Cobot — PLC, MES & Vision-Guided Cobots",
        subtitle:
            "Dock at the line, align parts with vision, and stay connected to PLC and MES — without fencing off your team.",
        description:
            "Mobile machine-tending cobot for factories: precision collaborative arm, autonomous workstation docking, vision-guided alignment, PLC and MES connectivity, unfenced safe operation, tool changing, and live production monitoring.",
        keywords: [
            "machine tending robot",
            "cobot machine tending",
            "PLC robot integration",
            "MES robotics",
            "factory mobile robot",
            "vision-guided robotics",
            "collaborative manufacturing",
        ],
        image: "/cobots/02_Robot.png",
        bullets: [
            "Precision collaborative arm for machine interaction",
            "Autonomous docking at workstations",
            "Vision-guided part alignment and inspection",
            "PLC and MES connectivity",
            "Safe operation near workers without fencing",
            "Tool-changing end-effector support",
            "Real-time production monitoring",
        ],
    },
    {
        slug: "hospital-delivery-robot",
        title: "Hospital Service and Delivery Robot",
        metaTitle: "Hospital Service & Delivery Robot — Clinical Logistics & RFID Security",
        subtitle:
            "Corridor navigation, secure med transport, and optional sterilization — designed for always-on clinical logistics.",
        description:
            "Hospital service and delivery robot: autonomous corridors, collaborative tray handling, elevator and door integration, voice and touchscreen UX, optional UV sterilization, RFID-secured medicine storage, and 24/7 battery endurance.",
        keywords: [
            "hospital delivery robot",
            "healthcare AMR",
            "medical logistics robot",
            "RFID medicine cabinet",
            "UV sterilization robot",
            "clinical automation",
        ],
        image: "/cobots/03_Robot.png",
        bullets: [
            "Autonomous corridor navigation",
            "Compact collaborative arm for handling trays and supplies",
            "Elevator and automatic door integration",
            "Touchscreen and voice interaction support",
            "UV sterilization option",
            "Secure medicine compartment with RFID access",
            "Long battery endurance for 24/7 operation",
        ],
    },
    {
        slug: "retail-assistance-cobot",
        title: "Retail and Store Assistance Mobile Cobot",
        metaTitle: "Retail Store Assistance Cobot — Inventory, POS & Customer Guidance",
        subtitle:
            "Guided shopping, shelf replenishment, and inventory awareness with POS-aware, human-safe collaboration.",
        description:
            "Retail and store assistance mobile cobot: customer navigation, shelf replenishment arm, AI customer engagement, inventory scanning, digital signage, POS integration, and collaborative safety for public spaces.",
        keywords: [
            "retail robot",
            "store assistance robot",
            "inventory scanning robot",
            "POS integration robotics",
            "customer guidance robot",
            "retail automation",
        ],
        image: "/cobots/04_Robot.png",
        bullets: [
            "Autonomous customer navigation and guidance",
            "Robotic arm for shelf replenishment",
            "AI-powered customer interaction system",
            "Inventory scanning and stock monitoring",
            "Digital signage and touchscreen interface",
            "Integrated payment and POS connectivity",
            "Human-safe collaborative operation",
        ],
    },
];

export function getCobotBySlug(slug: string): CobotSolution | undefined {
    return COBOT_SOLUTIONS.find((c) => c.slug === slug);
}

export function getCobotIndex(slug: string): number {
    return COBOT_SOLUTIONS.findIndex((c) => c.slug === slug);
}

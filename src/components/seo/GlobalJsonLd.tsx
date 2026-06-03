import { absoluteUrl, siteUrl } from "@/lib/site";
import { SITE_BRAND, SITE_NAME_MARKETING } from "@/lib/seo";

/**
 * Site-wide JSON-LD (Organization, WebSite, products, FAQ).
 * Server-rendered; uses env-based URLs for canonical consistency.
 * Avoids SearchAction (no on-site search). Omits fabricated ratings/offers.
 */
export function GlobalJsonLd() {
    const orgId = `${siteUrl}/#organization`;
    const websiteId = `${siteUrl}/#website`;

    const graph: Record<string, unknown>[] = [
        {
            "@type": "Organization",
            "@id": orgId,
            name: SITE_NAME_MARKETING,
            alternateName: [SITE_BRAND, "Zenitude Technology Solutions Private Limited"],
            url: siteUrl,
            logo: {
                "@type": "ImageObject",
                url: absoluteUrl("/logo.svg"),
            },
            description:
                "Industrial AI platform for guided execution and estimation — VizeOne, VizeEst, robotics, and digital twin solutions for OEMs, fabrication, construction, and enterprise operations.",
            foundingDate: "2024",
            sameAs: [
                "https://twitter.com/zenitudeai",
                "https://www.linkedin.com/company/zenitude-ai/",
                "https://github.com/zenitudeai",
                "https://www.instagram.com/Zenitudeai",
                "https://x.com/ZenitudeAI",
            ],
            knowsAbout: [
                "Industrial artificial intelligence",
                "Augmented reality field service",
                "Construction estimation software",
                "Digital twin platforms",
                "Collaborative robotics",
                "OEM after-sales software",
            ],
            contactPoint: [
                {
                    "@type": "ContactPoint",
                    contactType: "sales",
                    email: "hello@zenitude.ai",
                    areaServed: ["US", "IN", "GB", "EU"],
                    availableLanguage: ["English"],
                },
                {
                    "@type": "ContactPoint",
                    contactType: "customer support",
                    email: "support@zenitude.ai",
                    areaServed: ["US", "IN", "GB", "EU"],
                    availableLanguage: ["English"],
                },
            ],
            address: {
                "@type": "PostalAddress",
                streetAddress:
                    "Building No: 9, Raheja Mindspace IT Park, Mindspace, Madhapur Rd, HITEC City",
                addressLocality: "Madhapur",
                addressRegion: "Telangana",
                postalCode: "500081",
                addressCountry: "IN",
            },
        },
        {
            "@type": "WebSite",
            "@id": websiteId,
            url: siteUrl,
            name: SITE_NAME_MARKETING,
            publisher: { "@id": orgId },
            inLanguage: "en-US",
        },
        {
            "@type": "SoftwareApplication",
            "@id": `${siteUrl}/#software-platform`,
            name: `${SITE_NAME_MARKETING} Platform`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description:
                "Enterprise AI platform for industrial execution, estimation, digital twin, and robotics workflows.",
            url: siteUrl,
            publisher: { "@id": orgId },
            brand: { "@id": orgId },
            featureList: [
                "Guided field workflows and AR-assisted procedures",
                "Drawing interpretation and structured takeoffs",
                "Digital twin monitoring and simulation",
                "Robotics portfolio for warehouse, factory, healthcare, and retail",
            ],
        },
        {
            "@type": "Product",
            "@id": `${siteUrl}/#product-vizeone`,
            name: "VizeOne",
            description:
                "OEM after-sales and field execution — documentation, installation workflows, troubleshooting, AR guidance, and service excellence.",
            brand: { "@type": "Brand", name: SITE_NAME_MARKETING },
            category: "Enterprise Software",
            url: "https://vizeone.com/",
        },
        {
            "@type": "Product",
            "@id": `${siteUrl}/#product-vizeest`,
            name: "VizeEst",
            description:
                "Estimation and pre-construction for steel fabricators and construction — takeoffs, drawing interpretation, scope visibility, and margin-aware quoting.",
            brand: { "@type": "Brand", name: SITE_NAME_MARKETING },
            category: "Enterprise Software",
            url: "https://vizeest.com/",
        },
        {
            "@type": "FAQPage",
            "@id": `${siteUrl}/#faq`,
            mainEntity: [
                {
                    "@type": "Question",
                    name: "What is Zenitude.ai?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Zenitude.ai is an enterprise AI platform for industrial operations. It includes VizeOne for OEM field execution and after-sales, VizeEst for estimation and pre-construction, robotics solutions, and digital twin capabilities — built for measurable outcomes in harsh field and office environments.",
                    },
                },
                {
                    "@type": "Question",
                    name: "What industries does Zenitude serve?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Zenitude serves industrial OEMs, steel fabrication, construction and EPC, HVAC and MEP, utilities and operations, and other sectors that require precision in execution and estimation.",
                    },
                },
                {
                    "@type": "Question",
                    name: "How does VizeOne help OEM teams?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "VizeOne digitizes manuals and workflows into guided experiences — installation procedures, troubleshooting, AR guidance, and after-sales support — so teams execute consistently across sites and regions.",
                    },
                },
                {
                    "@type": "Question",
                    name: "What does VizeEst provide for estimators?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "VizeEst helps teams interpret drawings and documents, structure takeoffs, surface scope gaps, and produce margin-aware estimates faster — improving throughput and bid quality.",
                    },
                },
            ],
        },
    ];

    const structuredData = {
        "@context": "https://schema.org",
        "@graph": graph,
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
    );
}

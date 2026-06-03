import Link from "next/link";
import Image from "next/image";
import { Section } from "@/components/ui";
import { COBOT_SOLUTIONS } from "@/data/cobot-solutions";
import { absoluteUrl, siteUrl } from "@/lib/site";
import { SITE_NAME_MARKETING } from "@/lib/seo";

function RoboticsHubJsonLd() {
    const hubUrl = absoluteUrl("/robotics");
    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "@id": `${hubUrl}#webpage`,
                url: hubUrl,
                name: "Autonomous robotics & collaborative cobots",
                description:
                    "Explore Zenitude robotics: warehouse picking AMRs, machine-tending cobots, hospital delivery robots, and retail assistance platforms.",
                isPartOf: {
                    "@type": "WebSite",
                    "@id": `${siteUrl}/#website`,
                    name: SITE_NAME_MARKETING,
                    url: siteUrl,
                },
            },
            {
                "@type": "ItemList",
                name: "Zenitude cobot portfolio",
                itemListElement: COBOT_SOLUTIONS.map((c, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    name: c.title,
                    url: absoluteUrl(`/robotics/${c.slug}`),
                })),
            },
        ],
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
    );
}

export default function RoboticsIndexPage() {
    return (
        <div className="pt-20">
            <RoboticsHubJsonLd />
            <Section
                eyebrow="Robotics"
                title="Autonomous cobot portfolio"
                subtitle="Dedicated pages for each platform — specifications, integration points, and deployment contexts."
                centered
            >
                <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
                    {COBOT_SOLUTIONS.map((cobot) => (
                        <Link
                            key={cobot.slug}
                            href={`/robotics/${cobot.slug}`}
                            className="group flex flex-col rounded-2xl border border-glass-border bg-background-secondary/40 overflow-hidden hover:border-primary/35 transition-colors"
                        >
                            <div className="relative aspect-[4/3] bg-gradient-to-b from-primary/5 to-transparent">
                                <Image
                                    src={cobot.image}
                                    alt={cobot.title}
                                    fill
                                    className="object-contain p-6 transition-transform duration-300 group-hover:scale-[1.02]"
                                    sizes="(max-width: 640px) 100vw, 50vw"
                                />
                            </div>
                            <div className="p-6 border-t border-glass-border flex flex-col flex-1">
                                <h2 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                                    {cobot.title}
                                </h2>
                                <p className="mt-2 text-sm text-foreground-muted leading-relaxed flex-1">
                                    {cobot.subtitle}
                                </p>
                                <span className="mt-4 text-sm font-medium text-primary">View details →</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </Section>
        </div>
    );
}

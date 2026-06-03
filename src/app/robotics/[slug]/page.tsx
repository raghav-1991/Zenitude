import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COBOT_SOLUTIONS, getCobotBySlug, getCobotIndex } from "@/data/cobot-solutions";
import { absoluteUrl, siteUrl } from "@/lib/site";
import { buildPageMetadata, SITE_NAME_MARKETING } from "@/lib/seo";
import { CobotPageContent } from "@/components/robotics/CobotPageContent";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return COBOT_SOLUTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const cobot = getCobotBySlug(slug);
    if (!cobot) return {};

    return buildPageMetadata({
        title: cobot.metaTitle,
        description: cobot.description,
        path: `/robotics/${slug}`,
        keywords: cobot.keywords,
        ogImagePath: cobot.image,
        twitterImagePath: cobot.image,
    });
}

function CobotJsonLd({ slug }: { slug: string }) {
    const cobot = getCobotBySlug(slug);
    if (!cobot) return null;

    const pageUrl = absoluteUrl(`/robotics/${slug}`);
    const imageUrl = absoluteUrl(cobot.image);

    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "@id": `${pageUrl}#webpage`,
                url: pageUrl,
                name: cobot.metaTitle,
                description: cobot.description,
                isPartOf: {
                    "@type": "WebSite",
                    "@id": `${siteUrl}/#website`,
                    name: "Zenitude",
                    url: siteUrl,
                },
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
                    { "@type": "ListItem", position: 2, name: "Robotics", item: absoluteUrl("/robotics") },
                    { "@type": "ListItem", position: 3, name: cobot.title, item: pageUrl },
                ],
            },
            {
                "@type": "Product",
                name: cobot.title,
                description: cobot.description,
                image: imageUrl,
                brand: { "@type": "Brand", name: SITE_NAME_MARKETING },
                url: pageUrl,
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

export default async function RoboticsCobotPage({ params }: Props) {
    const { slug } = await params;
    const cobot = getCobotBySlug(slug);
    if (!cobot) notFound();

    const index = getCobotIndex(slug);

    return (
        <>
            <CobotJsonLd slug={slug} />
            <CobotPageContent cobot={cobot} index={index} />
        </>
    );
}

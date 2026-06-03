import Link from "next/link";
import Image from "next/image";
import { Section } from "@/components/ui";
import { COBOT_SOLUTIONS } from "@/data/cobot-solutions";

export function RoboticsPreview() {
    return (
        <Section
            id="robotics"
            eyebrow="Robotics"
            title="Autonomous cobot portfolio"
            subtitle="Warehouse, factory, hospital, and retail platforms — each with dedicated product pages for specs and integration."
            dark
        >
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
                {COBOT_SOLUTIONS.map((cobot) => (
                    <Link
                        key={cobot.slug}
                        href={`/robotics/${cobot.slug}`}
                        className="group flex flex-col rounded-xl border border-glass-border bg-background/30 overflow-hidden hover:border-primary/30 transition-colors"
                    >
                        <div className="relative aspect-square bg-gradient-to-b from-primary/5 to-transparent">
                            <Image
                                src={cobot.image}
                                alt={cobot.title}
                                fill
                                className="object-contain p-4 transition-transform duration-300 group-hover:scale-[1.03]"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            />
                        </div>
                        <div className="p-4 border-t border-glass-border flex flex-col flex-1">
                            <h3 className="text-sm font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">
                                {cobot.title}
                            </h3>
                            <span className="mt-3 text-xs font-medium text-primary">Learn more</span>
                        </div>
                    </Link>
                ))}
            </div>

            <div className="mt-10 flex justify-center">
                <Link
                    href="/robotics"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                    View all robotics solutions
                    <span aria-hidden>→</span>
                </Link>
            </div>
        </Section>
    );
}

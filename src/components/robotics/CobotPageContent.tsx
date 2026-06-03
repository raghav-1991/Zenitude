"use client";

import { Section, AnimatedElement } from "@/components/ui";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { CobotSolution } from "@/data/cobot-solutions";

type Props = {
    cobot: CobotSolution;
    index: number;
};

export function CobotPageContent({ cobot, index }: Props) {
    const reverse = index % 2 === 1;

    return (
        <div className="pt-20">
            <nav className="container-custom py-4 text-sm text-foreground-muted" aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-2">
                    <li>
                        <Link href="/" className="hover:text-primary transition-colors">
                            Home
                        </Link>
                    </li>
                    <li aria-hidden>/</li>
                    <li>
                        <Link href="/robotics" className="hover:text-primary transition-colors">
                            Robotics
                        </Link>
                    </li>
                    <li aria-hidden>/</li>
                    <li className="text-foreground font-medium truncate max-w-[min(100%,12rem)] sm:max-w-md">
                        {cobot.title}
                    </li>
                </ol>
            </nav>

            <Section eyebrow="Robotics" title={cobot.title} subtitle={cobot.subtitle} dark={reverse} centered={false}>
                <AnimatedElement animation="fadeUp" delay={0.08}>
                    <div
                        className={`flex flex-col gap-10 lg:gap-14 lg:items-center ${
                            reverse ? "lg:flex-row-reverse" : "lg:flex-row"
                        }`}
                    >
                        <motion.div
                            className="relative w-full lg:w-1/2 aspect-[4/3] rounded-2xl border border-glass-border bg-gradient-to-b from-primary/5 to-transparent overflow-hidden"
                            whileHover={{ y: -2 }}
                            transition={{ type: "spring", stiffness: 400, damping: 28 }}
                        >
                            <Image
                                src={cobot.image}
                                alt={cobot.title}
                                fill
                                className="object-contain p-6 lg:p-10"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                priority
                            />
                        </motion.div>

                        <div className="w-full lg:w-1/2">
                            <ul className="space-y-3 text-foreground-muted">
                                {cobot.bullets.map((item) => (
                                    <li key={item} className="flex gap-3 text-base leading-relaxed">
                                        <span
                                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                                            aria-hidden
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-10 flex flex-wrap gap-4">
                                <Link
                                    href="/robotics"
                                    className="text-sm font-medium text-primary hover:underline"
                                >
                                    ← All robotics solutions
                                </Link>
                            </div>
                        </div>
                    </div>
                </AnimatedElement>
            </Section>
        </div>
    );
}

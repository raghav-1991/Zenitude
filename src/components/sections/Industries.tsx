"use client";

import { Section, AnimatedElement } from "@/components/ui";
import { motion } from "framer-motion";

const vizeOneIndustries = [
    {
        name: "Industrial Machinery OEMs",
        description: "From installation to service across complex equipment",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        stats: "80% faster installs",
    },
    {
        name: "Service & Maintenance Teams",
        description: "Standardized procedures across distributed teams",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
            </svg>
        ),
        stats: "90% less rework",
    },
    {
        name: "Utilities, Plants & O&M",
        description: "Compliance-ready workflows for critical infrastructure",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
        ),
        stats: "95% compliance rate",
    },
    {
        name: "HVAC / MEP / Fire Integrators",
        description: "Complex system installations made repeatable",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
            </svg>
        ),
        stats: "3x training speed",
    },
];

const vizeEstIndustries = [
    {
        name: "Steel Fabricators",
        description: "Automated takeoffs from structural drawings",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
            </svg>
        ),
        stats: "90% faster estimates",
    },
    {
        name: "PEB & EPC Companies",
        description: "End-to-end project estimation and tracking",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
        ),
        stats: "95% accuracy rate",
    },
    {
        name: "Structural Consultants",
        description: "Quick feasibility studies and preliminary estimates",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
        stats: "2x bid capacity",
    },
    {
        name: "Industrial Contractors",
        description: "Comprehensive scope coverage with margin protection",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z" />
            </svg>
        ),
        stats: "30% margin improvement",
    },
];

// Industry card component
function IndustryCard({
    industry,
    variant,
    index,
}: {
    industry: typeof vizeOneIndustries[0];
    variant: "vizeone" | "vizeest";
    index: number;
}) {
    const isVizeOne = variant === "vizeone";
    const colorClass = isVizeOne ? "text-vizeone" : "text-vizeest";
    const bgClass = isVizeOne ? "bg-vizeone/10" : "bg-vizeest/10";
    const borderHoverClass = isVizeOne ? "hover:border-vizeone/50" : "hover:border-vizeest/50";
    const statsBgClass = "bg-primary/20 text-primary";


    return (
        <motion.div
            className={`relative flex items-start gap-4 p-5 rounded-xl bg-background-tertiary/50 border border-glass-border ${borderHoverClass} transition-all duration-300 group`}
            initial={{ opacity: 0, x: isVizeOne ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ x: isVizeOne ? 8 : -8, scale: 1.02 }}
        >
            {/* Icon */}
            <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${bgClass} text-primary flex items-center justify-center group-hover:scale-110 transition-transform`}>
                {industry.icon}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-foreground mb-1 group-hover:text-white transition-colors">
                    {industry.name}
                </h4>
                <p className="text-sm text-foreground-muted mb-2">
                    {industry.description}
                </p>
                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${statsBgClass}`}>
                    {industry.stats}
                </span>
            </div>

            {/* Arrow indicator */}
            <motion.div
                className={`${colorClass} opacity-0 group-hover:opacity-100 transition-opacity`}
                initial={{ x: -5 }}
                whileHover={{ x: 0 }}
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </motion.div>
        </motion.div>
    );
}

// Product header component
function ProductHeader({ variant }: { variant: "vizeone" | "vizeest" }) {
    const isVizeOne = variant === "vizeone";
    const colorClass = isVizeOne ? "text-vizeone" : "text-vizeest";
    const bgClass = isVizeOne ? "bg-vizeone/20" : "bg-vizeest/20";
    const gradientClass = isVizeOne ? "from-vizeone via-vizeone/50" : "from-vizeest via-vizeest/50";

    return (
        <div className="relative mb-8">
            {/* Vertical accent line */}
            <motion.div
                className={`absolute -left-4 top-0 bottom-0 w-1 rounded-full bg-gradient-to-b ${gradientClass} to-transparent`}
                initial={{ height: 0 }}
                whileInView={{ height: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            />

            <div className="pl-6 flex items-center gap-4">
                <motion.div
                    className={`w-14 h-14 rounded-2xl ${bgClass} flex items-center justify-center`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                >
                                                    <img
                                src={isVizeOne ? "/logovizeone.svg" : "/logo-white.svg"}
                                alt={isVizeOne ? "VizeOne" : "VizeEST"}
                                className="w-7 h-7 object-contain"
                                />

                </motion.div>
                <div>
                    <h3 className={`text-2xl font-bold ${isVizeOne ? "text-vizeone-light" : "text-vizeest-light"}`}>
                        {isVizeOne ? "VizeOne" : "VizeEst"}
                    </h3>
                    <p className="text-foreground-muted">
                        {isVizeOne ? "Field Execution" : "Estimation & Pre-Con"}
                    </p>
                </div>
            </div>
        </div>
    );
}

// Connecting visual between products
function ConnectionVisual() {
    return (
        <div className="hidden lg:flex items-center justify-center">
            <div className="relative">
                {/* Central hub */}
                <motion.div
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 flex items-center justify-center"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                >
                    <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                </motion.div>

                {/* Pulse rings */}
                <motion.div
                    className="absolute inset-0 rounded-full border border-primary/30"
                    animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.div
                    className="absolute inset-0 rounded-full border border-primary/20"
                    animate={{ scale: [1, 1.8], opacity: [0.3, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                />

                {/* Labels */}
                <motion.div
                    className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs text-primary font-medium whitespace-nowrap"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    Shared AI Engine
                </motion.div>
            </div>
        </div>
    );
}

export function Industries() {
    return (
        <Section
            id="industries"
            eyebrow="Industries"
            title="Where Zenitude  Fits"
            subtitle="Purpose-built for teams who need precision in execution and estimation. Our AI understands your domain."
            dark
        >
            <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-12">
                {/* VizeOne Industries */}
                <AnimatedElement animation="fadeLeft">
                    <div className="relative">
                        <ProductHeader variant="vizeone" />
                        <div className="space-y-4 pl-6">
                            {vizeOneIndustries.map((industry, index) => (
                                <IndustryCard
                                    key={industry.name}
                                    industry={industry}
                                    variant="vizeone"
                                    index={index}
                                />
                            ))}
                        </div>
                    </div>
                </AnimatedElement>

                {/* Connection visual */}
                <ConnectionVisual />

                {/* VizeEST Industries */}
                <AnimatedElement animation="fadeRight">
                    <div className="relative">
                        <ProductHeader variant="vizeest" />
                        <div className="space-y-4 pl-6">
                            {vizeEstIndustries.map((industry, index) => (
                                <IndustryCard
                                    key={industry.name}
                                    industry={industry}
                                    variant="vizeest"
                                    index={index}
                                />
                            ))}
                        </div>
                    </div>
                </AnimatedElement>
            </div>

            {/* Bottom CTA */}
            <AnimatedElement animation="fadeUp" delay={0.4}>
                <motion.div
                    className="mt-16 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <p className="text-foreground-muted mb-4">
                        Don&apos;t see your industry? We work with custom implementations.
                    </p>
                    <motion.button
                        className="inline-flex items-center gap-2 text-primary hover:text-primary-light transition-colors"
                        whileHover={{ x: 5 }}
                    >
                        <span>Talk to our solutions team</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </motion.button>
                </motion.div>
            </AnimatedElement>
        </Section>
    );
}

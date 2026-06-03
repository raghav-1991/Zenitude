"use client";

import { Section, AnimatedElement } from "@/components/ui";
import { motion } from "framer-motion";

const pillars = [
    {
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
        ),
        title: "Human-First Design",
        description: "Easy to use in field or office. Designed around the way technicians and estimators actually work.",
        details: [
            "Intuitive interfaces that require minimal training",
            "Mobile-optimized for harsh field conditions",
            "Contextual guidance that adapts to user expertise"
        ],
        stat: { value: "85%", label: "User adoption in first week" },
        color: "primary",
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
        ),
        title: "Lifecycle-Aware",
        description: "Clean split between estimation and execution. Both phases connected, but purpose-built.",
        details: [
            "Seamless data flow from bid to build",
            "Purpose-built tools for each workflow stage",
            "Real-time sync across| project phases"
        ],
        stat: { value: "100%", label: "Data continuity across phases" },
        color: "primary",
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
        ),
        title: "Outcome-Driven",
        description: "Fewer errors, faster cycles, better margins. We measure success |  by your results.",
        details: [
            "Built-in analytics and performance tracking",
            "Clear ROI metrics from day one",
            "Continuous improvement | feedback loops"
        ],
        stat: { value: "3.2x", label: "Average ROI within 6 months" },
        color: "accent",
    },
];

const colorClasses = {
    primary: {
        bg: "bg-primary/10",
        text: "text-primary",
        border: "border-primary/30",
        gradient: "from-primary/20 via-primary/10 to-transparent",
        glow: "rgba(78, 186, 189, 0.4)",
        ring: "ring-primary/20",
    },
    secondary: {
        bg: "bg-secondary/10",
        text: "text-secondary",
        border: "border-secondary/30",
        gradient: "from-secondary/20 via-secondary/10 to-transparent",
        glow: "rgba(139, 92, 246, 0.4)",
        ring: "ring-secondary/20",
    },
    accent: {
        bg: "bg-accent/10",
        text: "text-accent",
        border: "border-accent/30",
        gradient: "from-accent/20 via-accent/10 to-transparent",
        glow: "rgba(244, 63, 94, 0.4)",
        ring: "ring-accent/20",
    },
};

const coreValues = [
    {
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
        title: "Enterprise Security",
        description: "SOC 2 Type II certified with end-to-end encryption"
    },
    {
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
        title: "Rapid Deployment",
        description: "Go live in weeks, not months"
    },
    {
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
            </svg>
        ),
        title: "Seamless Integration",
        description: "Works with your existing ERP, CAD, and CRM systems"
    },
    {
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
        ),
        title: "24/7 Support",
        description: "Dedicated success team for enterprise clients"
    },
];

// Animated card border
function AnimatedCardBorder({ color }: { color: keyof typeof colorClasses }) {
    const colors = colorClasses[color];
    return (
        <motion.div
            className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${colors.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
        />
    );
}

// Floating orb animation
function FloatingOrb({ color, delay }: { color: string; delay: number }) {
    return (
        <motion.div
            className="absolute w-32 h-32 rounded-full blur-3xl pointer-events-none"
            style={{ background: color }}
            animate={{
                y: [0, -20, 0],
                x: [0, 10, 0],
                opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
                duration: 6,
                delay,
                repeat: Infinity,
                ease: "easeInOut",
            }}
        />
    );
}

export function WhyZenitude() {
    return (
        <Section
            id="about"
            eyebrow="Philosophy"
            title="Built for People, Not Just Models"
            subtitle="We design around the way technicians and estimators actually work, then let AI quietly close the gaps."
        >
            {/* Main pillars */}
            <div className="grid md:grid-cols-3 gap-8 mb-20">
                {pillars.map((pillar, index) => {
                    const colors = colorClasses[pillar.color as keyof typeof colorClasses];
                    return (
                        <AnimatedElement key={pillar.title} animation="fadeUp" delay={index * 0.15}>
                            <motion.div
                                className={`group relative h-full p-8 rounded-2xl bg-background-secondary border ${colors.border} transition-all duration-500 overflow-hidden`}
                                style={{
                                    boxShadow: `0 0 0 rgba(0,0,0,0)`,
                                }}
                                whileHover={{
                                    y: -8,
                                    scale: 1.02,
                                    boxShadow: `0 25px 50px -12px ${colors.glow}`,
                                }}
                            >
                                <AnimatedCardBorder color={pillar.color as keyof typeof colorClasses} />

                                {/* Floating orb */}
                                <FloatingOrb color={colors.glow} delay={index * 0.5} />

                                <div className="relative z-10">
                                    {/* Icon */}
                                    <motion.div
                                        className={`w-16 h-16 rounded-2xl ${colors.bg} text-primary flex items-center justify-center mb-6 ring-4 ${colors.ring}`}
                                        whileHover={{ rotate: 5, scale: 1.1 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                    >
                                        {pillar.icon}
                                    </motion.div>

                                    {/* Title & Description */}
                                    <h3 className="text-xl font-bold text-foreground mb-3">{pillar.title}</h3>
                                    <p className="text-foreground-muted mb-6">
                                            {pillar.description.split("|").map((part, idx) => (
                                                <span key={idx}>
                                                {part}
                                                {idx !== pillar.description.split("|").length - 1 && <br />}
                                                </span>
                                            ))}
                                            </p>

                                    {/* Details list */}
                                    <ul className="space-y-2 mb-6">
                                        {pillar.details.map((detail, i) => (
                                            <motion.li
                                                key={i}
                                                className="flex items-start gap-2 text-sm text-foreground-muted"
                                                initial={{ opacity: 0, x: -10 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: 0.3 + i * 0.1 }}
                                            >
                                                <svg className={`w-4 h-4 text-primary flex-shrink-0 mt-0.5`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                                <span>
                                                            {detail.split("|").map((part, idx) => (
                                                                <span key={idx}>
                                                                {part}
                                                                {idx !== detail.split("|").length - 1 && <br />}
                                                                </span>
                                                            ))}
                                                            </span>

                                            </motion.li>
                                        ))}
                                    </ul>

                                    {/* Stat */}
                                    <div className={`pt-6 border-t ${colors.border}`}>
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.5 }}
                                        >
                                           <div className="text-3xl font-bold text-primary mb-1">{pillar.stat.value}</div>
                                            <div className="text-sm text-foreground-subtle">{pillar.stat.label}</div>
                                        </motion.div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatedElement>
                    );
                })}
            </div>

            {/* Core values grid */}
            <AnimatedElement animation="fadeUp" delay={0.3}>
                <div className="relative">
                    {/* Background decoration */}
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5" />

                    <div className="relative p-8 lg:p-12 rounded-3xl border border-glass-border">
                        <div className="text-center mb-10">
                            <h3 className="text-2xl font-bold text-foreground mb-2">Enterprise-Ready Infrastructure</h3>
                            <p className="text-foreground-muted">Built for scale, security, and seamless integration</p>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {coreValues.map((value, index) => (
                                <motion.div
                                    key={value.title}
                                    className="p-5 rounded-xl bg-background-secondary/50 border border-glass-border hover:border-primary/30 transition-all group"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4 + index * 0.1 }}
                                    whileHover={{ y: -4 }}
                                >
                                    <div className="text-primary mb-3 group-hover:scale-110 transition-transform">
                                        {value.icon}
                                    </div>
                                    <h4 className="font-semibold text-foreground mb-1">{value.title}</h4>
                                    <p className="text-sm text-foreground-muted">{value.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </AnimatedElement>
        </Section>
    );
}

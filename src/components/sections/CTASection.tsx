"use client";

import { AnimatedElement } from "@/components/ui";
import { motion } from "framer-motion";

const timelineSteps = [
    {
        week: "Week 1-2",
        title: "Discovery & Design",
        description: "We map your workflows, identify quick wins, and design your pilot scope",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
        ),
    },
    {
        week: "Week 3-6",
        title: "Configure & Integrate",
        description: "We set up your content, connect your systems, and train your team",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
    },
    {
        week: "Week 7-10",
        title: "Pilot & Measure",
        description: "We launch with real users, track KPIs, and gather feedback",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
        ),
    },
    {
        week: "Week 11-12",
        title: "Review & Scale",
        description: "We analyze results, document ROI, and plan enterprise rollout",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
        ),
    },
];

const benefits = [
    "Dedicated implementation team",
    "Custom workflow configuration",
    "Full training & enablement",
    "Success metrics dashboard",
];

// Timeline step component
function TimelineStep({
    step,
    index,
    isLast,
}: {
    step: typeof timelineSteps[0];
    index: number;
    isLast: boolean;
}) {
    return (
        <motion.div
            className="relative flex gap-4"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
        >
            {/* Timeline dot and line */}
            <div className="flex flex-col items-center">
                <motion.div
                    className="relative z-10 w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary"
                    whileHover={{ scale: 1.2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                >
                    {step.icon}
                </motion.div>
                {!isLast && (
                    <motion.div
                        className="w-0.5 flex-1 bg-gradient-to-b from-primary/40 to-primary/10 mt-2"
                        initial={{ height: 0 }}
                        whileInView={{ height: "100%" }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.15 + 0.2, duration: 0.3 }}
                    />
                )}
            </div>

            {/* Content */}
            <div className="flex-1 pb-8">
                <span className="text-xs font-medium text-primary uppercase tracking-wider">{step.week}</span>
                <h4 className="text-lg font-semibold text-foreground mt-1">{step.title}</h4>
                <p className="text-sm text-foreground-muted mt-1">{step.description}</p>
            </div>
        </motion.div>
    );
}

// Animated particles
function FloatingParticles() {
    const particles = [
        { size: 4, x: "10%", y: "20%", delay: 0 },
        { size: 3, x: "85%", y: "15%", delay: 1 },
        { size: 5, x: "70%", y: "70%", delay: 2 },
        { size: 3, x: "20%", y: "80%", delay: 1.5 },
        { size: 4, x: "90%", y: "50%", delay: 0.5 },
        { size: 3, x: "50%", y: "10%", delay: 2.5 },
    ];

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {particles.map((p, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full bg-primary opacity-30"
                    style={{ width: p.size, height: p.size, left: p.x, top: p.y }}
                    animate={{
                        y: [0, -30, 0],
                        opacity: [0.2, 0.5, 0.2],
                    }}
                    transition={{
                        duration: 5,
                        delay: p.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            ))}
        </div>
    );
}

export function CTASection() {
    return (
        <section className="relative py-24 md:py-32 overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 hero-gradient">
                <motion.div
                    className="absolute inset-0"
                    style={{
                        background: "radial-gradient(ellipse at 50% 50%, rgba(78, 186, 189, 0.15) 0%, transparent 70%)",
                    }}
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
                <motion.div
                    className="absolute inset-0"
                    style={{
                        background: "radial-gradient(ellipse at 30% 70%, rgba(139, 92, 246, 0.1) 0%, transparent 60%)",
                    }}
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            </div>

            {/* Grid pattern */}
            <div className="absolute inset-0 grid-pattern opacity-30"></div>

            {/* Floating particles */}
            <FloatingParticles />

            <div className="container-custom relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
                    {/* Left side - CTA content */}
                    <AnimatedElement animation="fadeLeft">
                        <div>
                            <motion.div
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background-secondary/50 border border-glass-border mb-8"
                                whileHover={{ scale: 1.05 }}
                            >
                                <motion.span
                                    className="w-2 h-2 rounded-full bg-accent"
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                />
                                <span className="text-sm text-foreground-muted">Start Your 90-Day Pilot</span>
                            </motion.div>

                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                                Map Your First{" "}
                                <span className="gradient-text">90 Days</span>
                                {" "}with Zenitude Technology Solutions Private Limited
                            </h2>

                            <p className="text-lg text-foreground-muted mb-8 leading-relaxed">
                                Start with one product line, plant, or region. We help you design a focused
                                pilot with clear before/after metrics and guaranteed measurable outcomes.
                            </p>

                            {/* Benefits list */}
                            <div className="grid grid-cols-2 gap-3 mb-10">
                                {benefits.map((benefit, i) => (
                                    <motion.div
                                        key={benefit}
                                        className="flex items-center gap-2 text-sm text-foreground-muted"
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.3 + i * 0.1 }}
                                    >
                                        <svg className="w-4 h-4 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span>{benefit}</span>
                                    </motion.div>
                                ))}
                            </div>

                        </div>
                    </AnimatedElement>

                    {/* Right side - Timeline */}
                    <AnimatedElement animation="fadeRight" delay={0.2}>
                        <div className="relative">
                            {/* Card wrapper */}
                            <motion.div
                                className="relative p-8 rounded-3xl bg-background-secondary/80 border border-glass-border backdrop-blur-sm"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                {/* Decorative gradient */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                                <div className="relative z-10">
                                    <h3 className="text-xl font-bold text-foreground mb-6">Your 90-Day Journey</h3>

                                    <div>
                                        {timelineSteps.map((step, index) => (
                                            <TimelineStep
                                                key={step.week}
                                                step={step}
                                                index={index}
                                                isLast={index === timelineSteps.length - 1}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </AnimatedElement>
                </div>

                {/* Trust indicators
                <AnimatedElement animation="fadeUp" delay={0.4}>
                    <motion.div
                        className="mt-20 pt-12 border-t border-glass-border"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <div className="text-center mb-8">
                            <p className="text-sm text-foreground-subtle">Trusted by leading industrial enterprises</p>
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-12">
                            {["Manufacturing", "Construction", "Oil & Gas", "Aerospace", "Utilities"].map((industry, i) => (
                                <motion.div
                                    key={industry}
                                    className="text-foreground-subtle/50 font-medium text-lg"
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5 + i * 0.1 }}
                                    whileHover={{ color: "rgba(78, 186, 189, 0.8)", scale: 1.05 }}
                                >
                                    {industry}
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </AnimatedElement>

                <AnimatedElement animation="fadeUp" delay={0.5}>
                    <motion.div
                        className="mt-12 text-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-flex flex-col sm:flex-row items-center gap-6 text-foreground-muted text-sm">
                            <span className="flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                Hyderabad, India
                            </span>
                        </div>
                    </motion.div>
                </AnimatedElement> */}
            </div>
        </section>
    );
}

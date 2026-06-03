"use client";

import { Section, AnimatedElement } from "@/components/ui";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
type Phase = {
    step: string;
    title: string;
   description: ReactNode;
    icon: ReactNode;
    details: string[];
};


const vizeOnePhases: Phase[] = [
    {
        step: "01",
        title: "Install & Commission",
        description: "Guided installation workflows with visual verification checkpoints",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
            </svg>
        ),
        details: ["AR overlays for complex assembly", "Real-time quality verification", "Auto-generated completion reports"]
    },
    {
        step: "02",
        title: "Execute Workflows",
        description: "Step-by-step task execution with contextual guidance",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
        ),
        details: ["Interactive checklists", "Photo/video documentation", "Exception handling flows"]
    },
    {
        step: "03",
        title: "Service & Support",
        description: "Remote assistance with live expert connection",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
        ),
        details: ["Screen share with annotation", "AI-assisted diagnostics", "Parts identification & ordering"]
    },
    {
        step: "04",
        title: "Training & Enablement",
        description: "On-the-job skill building with adaptive learning",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
        ),
        details: ["Competency tracking", "Skill assessments", "Certification management"]
    },
];

const vizeEstPhases: Phase[] = [
    {
        step: "01",
        title: "Read Drawings",
        description:(<>AI-powered drawing interpretation and data <br/> extraction</>) ,
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
        details: ["PDF, CAD, BIM support", "Symbol recognition", "Dimension extraction"]
    },
    {
        step: "02",
        title: "Extract Quantities",
        description: "Automated takeoff generation with AI verification",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
            </svg>
        ),
        details: ["Member identification", "Weight calculations", "Material optimization"]
    },
    {
        step: "03",
        title: "Build Pricing",
        description: "Margin-aware quote assembly with live costs",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        details: ["Real-time material costs", "Labor rate integration", "Markup calculations"]
    },
    {
        step: "04",
        title: "Feedback Loop",
        description: "Connect insights to design for continuous improvement",
        icon: (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
        ),
        details: ["Variance analysis", "Historical comparisons", "Design optimization suggestions"]
    },
];

// Phase card component
function PhaseCard({
    phase,
    variant,
    index,
    totalPhases,
}: {
     phase: Phase;
    variant: "vizeone" | "vizeest";
    index: number;
    totalPhases: number;
}) {
    const isVizeOne = variant === "vizeone";
    const colorClass = isVizeOne ? "text-vizeone" : "text-vizeest";
    const bgClass = isVizeOne ? "bg-vizeone/10" : "bg-vizeest/10";
    const borderClass = isVizeOne ? "border-vizeone/30" : "border-vizeest/30";
    const lineClass =  "bg-vizeone/30" 

    return (
        <motion.div
            className="relative flex gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
        >
            {/* Step indicator with connector */}
            <div className="flex flex-col items-center">
                <motion.div
                    className={`relative z-10 flex-shrink-0 w-14 h-14 rounded-2xl ${bgClass} border text-primary flex items-center justify-center`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                >
                    <span className={`text-sm font-bold text-primary`}>{phase.step}</span>
                </motion.div>

                {/* Connector line */}
                {index < totalPhases - 1 && (
                    <motion.div
                        className={`w-0.5 flex-1 mt-2 ${lineClass}`}
                        initial={{ height: 0 }}
                        whileInView={{ height: "100%" }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.15 + 0.2, duration: 0.4 }}
                    />
                )}
            </div>

            {/* Content */}
            <div className="flex-1 pb-8">
                <div className="flex items-start gap-3 mb-3">
                    <div className={`text-primary mt-1`}>{phase.icon}</div>
                    <div>
                        <h4 className="text-lg font-semibold text-foreground">{phase.title}</h4>
                        <p className="text-foreground-muted text-sm mt-1">{phase.description}</p>
                    </div>
                </div>

                {/* Details */}
                <motion.div
                    className="ml-8 mt-4 grid gap-2"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 + 0.3 }}
                >
                    {phase.details.map((detail, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-foreground-muted">
                            <svg className={`w-3 h-3 text-primary flex-shrink-0`} fill="currentColor" viewBox="0 0 8 8">
                                <circle cx="4" cy="4" r="3" />
                            </svg>
                            <span>{detail}</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </motion.div>
    );
}

// Product column header
function ProductColumnHeader({ variant }: { variant: "vizeone" | "vizeest" }) {
    const isVizeOne = variant === "vizeone";

    return (
        <div className="flex items-center gap-4 mb-10">
            <motion.div
               className={`w-14 h-14 rounded-full bg-gradient-to-br ${
  isVizeOne ? "from-vizeone to-vizeone-light" : "from-vizeone to-vizeone-light"
} flex items-center justify-center shadow-lg`}

                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
            >
                <img
                                                src={isVizeOne ? "/logovizeone.svg" : "/logo-white.svg"}
                                                alt={isVizeOne ? "VizeOne" : "VizeEST"}
                                                className="w-7 h-7 object-contain"
                                                />

            </motion.div>
            <div>
                <h3 className="text-xl font-bold text-foreground">
                    {isVizeOne ? "VizeOne Covers" : "VizeEst Covers"}
                </h3>
                <p className={`text-sm ${isVizeOne ? "text-vizeone" : "text-vizeone"}`}>
                    {isVizeOne ? "Execution Phase" : "Estimation Phase"}
                </p>
            </div>
        </div>
    );
}

// Central flow indicator
function FlowIndicator() {
    return (
        <div className="hidden lg:flex flex-col items-center justify-center gap-4 py-10">
            {/* Arrow down */}
            <motion.div
                className="flex flex-col items-center gap-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                <span className="text-xs text-foreground-subtle font-medium uppercase tracking-wider">Data Flow</span>
                <motion.svg
                    className="w-6 h-6 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </motion.svg>
            </motion.div>

            {/* Vertical line with dots */}
            <div className="relative h-40">
                <div className="absolute left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-primary/50 via-primary/20 to-primary/50" />
                {[0, 1, 2].map((i) => (
                    <motion.div
                        key={i}
                        className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary"
                        style={{ top: `${i * 40 + 10}%` }}
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
                    />
                ))}
            </div>

            {/* Arrow down */}
            <motion.div
                className="flex flex-col items-center gap-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                <motion.svg
                    className="w-6 h-6 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </motion.svg>
                <span className="text-xs text-foreground-subtle font-medium uppercase tracking-wider">Handoff</span>
            </motion.div>
        </div>
    );
}

export function LifecycleCoverage() {
    return (
        <Section
            eyebrow="Lifecycle Coverage"
            title="End-to-End Coverage"
            subtitle="From estimation to execution, Zenitude Technology Solutions Private Limited covers the complete project lifecycle with purpose-built tools for each phase."
        >
            <div className="relative">
                {/* Center divider for desktop */}
                <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-foreground-subtle/20 to-transparent -translate-x-1/2"></div>

                <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-16">
                    {/* VizeOne Lifecycle */}
                    <AnimatedElement animation="fadeLeft">
                        <div className="relative">
                            <ProductColumnHeader variant="vizeone" />
                            <div>
                                {vizeOnePhases.map((phase, index) => (
                                    <PhaseCard
                                        key={index}
                                        phase={phase}
                                        variant="vizeone"
                                        index={index}
                                        totalPhases={vizeOnePhases.length}
                                    />
                                ))}
                            </div>
                        </div>
                    </AnimatedElement>

                    {/* Flow indicator */}
                    <FlowIndicator />

                    {/* VizeEST Lifecycle */}
                    <AnimatedElement animation="fadeRight">
                        <div className="relative">
                            <ProductColumnHeader variant="vizeest" />
                            <div>
                                {vizeEstPhases.map((phase, index) => (
                                    <PhaseCard
                                        key={phase.title}
                                        phase={phase}
                                        variant="vizeest"
                                        index={index}
                                        totalPhases={vizeEstPhases.length}
                                    />
                                ))}
                            </div>
                        </div>
                    </AnimatedElement>
                </div>

                {/* Bottom connection indicator */}
                <AnimatedElement animation="fadeUp" delay={0.5}>
                    <motion.div
                        className="mt-16 text-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        {/* <div className="inline-flex items-center gap-4 px-6 py-4 rounded-2xl bg-gradient-to-r from-vizeest/10 via-primary/10 to-vizeone/10 border border-glass-border">
                            <span className="text-vizeest font-semibold">Estimation</span>
                            <motion.svg
                                className="w-6 h-6 text-primary"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                animate={{ x: [0, 5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </motion.svg>
                            <span className="text-primary font-semibold">Seamless Handoff</span>
                            <motion.svg
                                className="w-6 h-6 text-primary"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                animate={{ x: [0, 5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </motion.svg>
                            <span className="text-vizeone font-semibold">Execution</span>
                        </div> */}
                    </motion.div>
                </AnimatedElement>
            </div>
        </Section>
    );
}

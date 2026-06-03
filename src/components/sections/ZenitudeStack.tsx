"use client";

import { Section, Button, AnimatedElement } from "@/components/ui";
import { motion } from "framer-motion";

const vizeOneFeatures = [
    {
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
        title: "Product Documentation",
        description: "Transform static manuals into interactive, searchable digital guides with version control and multi-language support"
    },
    {
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
        ),
        title: "Installation Workflows",
        description: "Step-by-step procedures with visual instructions, verification checkpoints, and automatic progress tracking"
    },
    {
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
        ),
        title: "Troubleshooting Guide",
        description: "AI-powered diagnostics with contextual solutions, parts identification, and warranty claim integration"
    },
    {
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
        ),
        title: "AR Guidance",
        description: "Augmented reality overlays for real-time equipment visualization, assembly guidance, and quality verification"
    },
    {
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
        title: "After-Sales Excellence",
        description: "Remote support, warranty tracking, customer satisfaction management, and automated service scheduling"
    },
    {
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
        ),
        title: "Mobile-First Design",
        description: "Optimized for tablets and smartphones in the field with offline mode and cloud synchronization"
    },
];

const vizeEstFeatures = [
    {
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
            </svg>
        ),
        title: "Structured Takeoffs",
        description: "AI-assisted quantity extraction from drawings and models with automatic member identification and weight calculations"
    },
    {
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
        title: "Drawing Interpretation",
        description: "Intelligent parsing of CAD files, PDFs, and BIM models with automated dimension and annotation extraction"
    },
    {
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
        ),
        title: "Scope Gap Visibility",
        description: "Automatic detection of missing items, specification conflicts, and inconsistencies across project documents"
    },
    {
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        title: "Margin-Aware Quoting",
        description: "Dynamic pricing with real-time material cost integration, labor rates, and competitive markup strategies"
    },
    {
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        ),
        title: "Project Timeline",
        description: "Automated scheduling based on resource availability, critical path analysis, and dependency management"
    },
    {
        icon: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        ),
        title: "Team Collaboration",
        description: "Multi-user bid rooms with revision tracking, comment threads, and role-based access control"
    },
];

const vizeOneStats = [
    { value: "80%", label: "Faster Installs" },
    { value: "90%", label: "Less Rework" },
    { value: "3x", label: "Training Speed" },
];

const vizeEstStats = [
    { value: "90%", label: "Faster Estimates" },
    { value: "99%", label: "Accuracy Rate" },
    { value: "2x", label: "Bid Capacity" },
];

// Animated border component
function AnimatedBorder({ color }: { color: "vizeone" | "vizeest" }) {
    const gradientColors = color === "vizeone"
        ? "from-vizeone via-vizeone-light to-vizeone"
        : "from-vizeest via-vizeest-light to-vizeest";

    return (
        <div className="absolute inset-0 rounded-2xl overflow-hidden">
            <motion.div
                className={`absolute inset-[-100%] bg-gradient-to-r ${gradientColors} opacity-20`}
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute inset-[1px] rounded-2xl bg-background-secondary" />
        </div>
    );
}

// Floating particles for cards
function FloatingParticles({ color }: { color: "vizeone" | "vizeest" }) {
    const particles = [
        { size: 4, x: "10%", y: "20%", delay: 0, duration: 4 },
        { size: 3, x: "80%", y: "30%", delay: 1, duration: 5 },
        { size: 5, x: "60%", y: "70%", delay: 2, duration: 4.5 },
        { size: 3, x: "30%", y: "80%", delay: 0.5, duration: 5.5 },
        { size: 4, x: "90%", y: "60%", delay: 1.5, duration: 4 },
    ];

    const bgColor = color === "vizeone" ? "bg-vizeone" : "bg-vizeest";

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {particles.map((p, i) => (
                <motion.div
                    key={i}
                    className={`absolute rounded-full ${bgColor} opacity-30`}
                    style={{ width: p.size, height: p.size, left: p.x, top: p.y }}
                    animate={{
                        y: [0, -20, 0],
                        opacity: [0.2, 0.5, 0.2],
                    }}
                    transition={{
                        duration: p.duration,
                        delay: p.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            ))}
        </div>
    );
}

// Intelligence Layer connecting visual
function IntelligenceLayer() {
    return (
        <div className="relative py-16">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent" />

            <motion.div
                className="relative z-10 flex flex-col items-center"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <div className="relative">
                    {/* Pulsing rings */}
                    <motion.div
                        className="absolute inset-0 rounded-full border border-primary/30"
                        animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        style={{ width: 120, height: 120, left: -20, top: -20 }}
                    />
                    <motion.div
                        className="absolute inset-0 rounded-full border border-primary/20"
                        animate={{ scale: [1, 1.8], opacity: [0.3, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                        style={{ width: 120, height: 120, left: -20, top: -20 }}
                    />

                    {/* Core */}
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 flex items-center justify-center backdrop-blur-sm">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        >
                            <svg className="w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </motion.div>
                    </div>
                </div>

                <div className="mt-6 text-center">
                    <h4 className="text-lg font-semibold text-foreground">Shared Intelligence Layer</h4>
                    <p className="text-sm text-foreground-muted mt-1 max-w-xs">
                        Unified AI backbone powering both products
                    </p>
                </div>

                {/* Connection lines to products */}
                <div className="flex items-center justify-center gap-8 mt-8">
                    <motion.div
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <div className="w-16 h-px bg-gradient-to-r from-transparent to-vizeone" />
                        <div className="w-2 h-2 rounded-full bg-vizeone" />
                    </motion.div>
                    <motion.div
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <div className="w-2 h-2 rounded-full bg-vizeone" />
                        <div className="w-16 h-px bg-gradient-to-l from-transparent to-vizeone" />
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}

// Product card component
function ProductCard({
    variant,
    title,
    subtitle,
    description,
    features,
    stats,
    delay,
    href
}: {
    variant: "vizeone" | "vizeest";
    title: string;
    subtitle: string;
    description:React.ReactNode;
    features: typeof vizeOneFeatures;
    stats: typeof vizeOneStats;
    delay: number;
    href: string;
}) {
    const isVizeOne = variant === "vizeone";
    const colorClass = isVizeOne ? "text-vizeone" : "text-vizeest";
    const lightColorClass = isVizeOne ? "text-vizeone-light" : "text-vizeest-light";
    const bgColorClass = isVizeOne ? "bg-vizeone" : "bg-vizeest";
    const bgColorLightClass = isVizeOne ? "bg-vizeone/20" : "bg-vizeest/20";
    const borderColorClass = isVizeOne ? "border-vizeone/30" : "border-vizeest/30";
    const hoverBorderClass = isVizeOne ? "hover:border-vizeone/50" : "hover:border-vizeest/50";
    const buttonVariant = "vizeone";
    const animation = isVizeOne ? "fadeLeft" : "fadeRight";

    return (
        <AnimatedElement animation={animation} delay={delay}>
            <div className="relative h-full group">
                <AnimatedBorder color={variant} />
                <FloatingParticles color={variant} />

               <div className="relative z-10 p-8 lg:p-10 flex flex-col h-full">

                    {/* Header */}
                    <div className="flex items-start justify-between mb-8">
                        <div className="flex items-center gap-4">
                            <motion.div
                                className={`w-14 h-14 rounded-2xl ${bgColorLightClass} flex items-center justify-center`}
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                                                        <img
                                        src={isVizeOne ? "/logovizeone.svg" : "/logo-white.svg"}
                                        alt={isVizeOne ? "VizeOne" : "VizeEst"}
                                        className="w-7 h-7 object-contain"
                                        />

                                {/* {isVizeOne ? (
                                    <svg className={`w-7 h-7 ${colorClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                                    </svg>
                                ) : (
                                    <svg className={`w-7 h-7 ${colorClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                )} */}
                            </motion.div>
                            <div>
                                <h3 className={`text-2xl font-bold ${lightColorClass}`}>{title}</h3>
                                <p className="text-sm text-foreground-muted">{subtitle}</p>
                            </div>
                        </div>

                        {/* Status indicator */}
                        {/* <motion.div
                            className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${bgColorLightClass} border ${borderColorClass}`}
                            animate={{ opacity: [0.7, 1, 0.7] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <span className={`w-1.5 h-1.5 rounded-full ${bgColorClass}`} />
                            <span className={`text-xs font-medium ${colorClass}`}>Live</span>
                        </motion.div> */}
                    </div>

                    {/* Description */}
                    <p className="text-foreground-muted mb-8 text-lg leading-relaxed min-h-[96px]">
  {description}
</p>


                    {/* Stats */}
                   <div
  className={`grid grid-cols-3 gap-4 mb-8 p-4 rounded-xl bg-background/50 border ${borderColorClass} min-h-[96px] items-center`}
>

                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                className="text-center"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: delay + 0.1 + index * 0.1 }}
                            >
                                                                                            <div className="text-2xl font-bold text-vizeone">
                                                            {stat.value}
                                                            </div>

                                <div className="text-xs text-foreground-muted mt-1">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Features */}
                    <div className="space-y-3 mb-8 min-h-[260px]">

                        <h4 className="text-sm font-semibold text-foreground-subtle uppercase tracking-wider">Key Capabilities</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={feature.title}
                                    className={`p-3 rounded-xl bg-background/30 border border-glass-border ${hoverBorderClass} transition-colors group/feature`}
                                    initial={{ opacity: 0, x: isVizeOne ? -20 : 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: delay + 0.2 + index * 0.05 }}
                                    whileHover={{ scale: 1.02 }}
                                >
                                    <div className="flex items-start gap-3">
                                        <div
                                                        className={`${
                                                            isVizeOne ? "text-vizeone" : "text-vizeone"
                                                        } mt-0.5 group-hover/feature:scale-110 transition-transform`}
                                                        >

                                            {feature.icon}
                                        </div>
                                        <div>
                                            <div className="text-sm font-medium text-foreground">{feature.title}</div>
                                            <div className="text-xs text-foreground-muted mt-0.5 leading-relaxed">{feature.description}</div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* CTA */}
                   <div className="mt-auto flex flex-col sm:flex-row items-center justify-center gap-6">

                        <a href={href} target="_blank" rel="noopener noreferrer">
                                                                        <Button
                                            variant={buttonVariant}
                                            size="md"
                                            className="inline-flex px-6"
                                            >

                                Open {title} ®
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                            </Button>
                        </a>
                            {/* <Button
                                            variant={buttonVariant}
                                            size="md"
                                            className="inline-flex px-6"
                                            >


                            View Demo
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </Button> */}
                    </div>
                </div>
            </div>
        </AnimatedElement>
    );
}

// Use cases section
function UseCases() {
    const useCases = [
        {
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
            ),
            title: "Equipment Installation",
            description: "Guide technicians through complex machinery setup with AR-powered visual instructions",
            products: ["Vizeone"],
        },
        {
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
            title: "Predictive Maintenance",
            description: "Schedule service based on usage patterns and AI-predicted failure points",
            products: ["Vizeone"],
        },
        {
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            ),
            title: "Steel Fabrication Bids",
            description: "Extract quantities from structural drawings and generate accurate estimates",
            products: ["Vizeest"],
        },
        {
            icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            ),
            title: "Construction Pre-Bid",
            description: "Review project documents and identify scope gaps before submission",
            products: ["Vizeest"],
        },
    ];

    return (
        <div className="mt-20">
            <AnimatedElement animation="fadeUp" delay={0.1}>
                <div className="text-center mb-12">
                    <h3 className="text-2xl font-bold text-foreground mb-3">Real-World Applications</h3>
                    <p className="text-foreground-muted max-w-2xl mx-auto">
                        See how leading industrial companies leverage The Zenitude Stack
                    </p>
                </div>
            </AnimatedElement>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {useCases.map((useCase, index) => (
                    <AnimatedElement key={useCase.title} animation="fadeUp" delay={0.2 + index * 0.1}>
                        <motion.div
                            className="p-6 rounded-xl bg-background-secondary/50 border border-glass-border hover:border-primary/30 transition-all h-full"
                            whileHover={{ y: -5 }}
                        >
                            <div className="text-primary mb-4">{useCase.icon}</div>
                            <h4 className="font-semibold text-foreground mb-2">{useCase.title}</h4>
                            <p className="text-sm text-foreground-muted mb-4">{useCase.description}</p>
                            <div className="flex gap-2">
                                {useCase.products.map((product) => (
                                    <span
                                        key={product}
                                        className={`text-xs px-2 py-1 rounded-full ${
                                            product === "VizeOne"
                                                ? "bg-vizeone/10 text-vizeone border border-vizeone/20"
                                                : "bg-vizeone/10 text-vizeone border border-vizeone/20"
                                        }`}
                                    >
                                        {product}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatedElement>
                ))}
            </div>
        </div>
    );
}

export function ZenitudeStack() {
    return (
        <Section
            id="solutions"
            eyebrow="Solutions"
            title="The Zenitude Stack"
            subtitle="One intelligence layer. Two focused products — one for execution, one for estimation. Built for enterprise teams who demand consistency, accuracy, and measurable outcomes."
            dark
        >
            {/* Intelligence Layer Visual */}
            <IntelligenceLayer />

            {/* Product Cards */}
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                <ProductCard
                    variant="vizeone"
                    title="VizeOne"
                    subtitle="OEM After-Sales & Service"
                    description="For OEMs who need product documentation, installation workflows, troubleshooting, AR guidance, and after-sales excellence — consistent support across every customer, every location, every time."
                    features={vizeOneFeatures}
                    stats={vizeOneStats}
                    delay={0.1}
                    href="http://vizeone.com/"
                />

                <ProductCard
                    variant="vizeest"
                    title="VizeEst"
                    subtitle="Estimation & Pre-Construction"
                    description={
  <>
    For steel fabricators and construction teams, <br/>who work across drawings, <br/>quantities, and competitive bids —
    <br />
    where accuracy directly impacts profitability.
  </>
}

                    features={vizeEstFeatures}
                    stats={vizeEstStats}
                    delay={0.2}
                    href="https://vizeest.com/"
                />
            </div>

            {/* Use Cases */}
            <UseCases />
        </Section>
    );
}

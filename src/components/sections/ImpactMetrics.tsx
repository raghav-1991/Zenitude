"use client";

import { Section, AnimatedElement } from "@/components/ui";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import type { ReactNode } from "react";

type Metric = {

    value: number;
  suffix: string;
  label: ReactNode;
  icon: ReactNode;
  description: string;
};

const vizeOneMetrics: Metric[] = [
    {
        value: 40,
        suffix: "%",
        label: "Reduction in install & service errors",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
            </svg>
        ),
        description: "Fewer callbacks, reduced warranty claims"
    },
    {
        value: 3,
        suffix: "x",
        label: "Faster technician onboarding",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
        description: "New hires productive in days, not weeks"
    },
    {
        value: 95,
        suffix: "%",
        label: "First-time-right execution rate",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        description: "Consistent quality across all technicians"
    },
    {
        value: 60,
        suffix: "%",
        label: "Lower support ticket volume",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
        ),
        description: "Self-service troubleshooting with AI"
    },
];

const vizeEstMetrics: Metric[] = [
    {
        value: 50,
        suffix: "%",
        label: "Faster estimation turnaround",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        description: "Bid on more projects in less time"
    },
    {
        value: 95,
        suffix: "%",
        label: (
                        <>
                            Takeoff accuracy
                            <br />
                            rate
                        </>
),

        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
        ),
        description: "AI-verified quantities with confidence"
    },
    {
        value: 2,
        suffix: "x",
        label: (<> Increased in bid <br/> capacity</>),
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
        ),
        description: "Handle more RFQs with same team"
    },
    {
        value: 30,
        suffix: "%",
        label: "Better margin protection",
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        description: "Catch scope gaps before they hurt"
    },
];

// Animated counter component
function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
     const hasAnimated = useRef(false);
    const [displayValue, setDisplayValue] = useState(value);

    useEffect(() => {
        if (isInView && !hasAnimated.current) {
            hasAnimated.current = true;  
            const duration = 1500;
            const steps = 60;
            
            let current = 0;

            const timer = setInterval(() => {
                current += 1;
                const progress = current / steps;
                const easedProgress = 1 - Math.pow(1 - progress, 3);
                setDisplayValue(Math.round(easedProgress * value));

                if (current >= steps) {
                    clearInterval(timer);
                    setDisplayValue(value);
                }
            },  duration / steps);
            return () => clearInterval(timer);
        }
    }, [isInView, value]);

    return (
        <span ref={ref}>
            {displayValue}{suffix}
        </span>
    );
}

// Metric card component
function MetricCard({
    metric,
    variant,
    index,
}: {
     metric: Metric;
    variant: "vizeone" | "vizeest";
    index: number;
}) {
    const isVizeOne = variant === "vizeone";
    const colorClass = "text-vizeone";
    const bgClass ="bg-vizeone/10" 
    const borderClass = isVizeOne ? "border-vizeone/20" : "border-vizeest/20";
    const hoverBorderClass = isVizeOne ? "hover:border-vizeone/40" : "hover:border-vizeest/40";
    const glowClass = isVizeOne ? "group-hover:shadow-vizeone/20" : "group-hover:shadow-vizeest/20";

    return (
        <motion.div
            className={`group relative p-6 rounded-2xl bg-background/50 border ${borderClass} ${hoverBorderClass} transition-all duration-300 hover:shadow-xl ${glowClass}`}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 + index * 0.1 }}
            whileHover={{ y: -5 }}
        >
            {/* Icon
            <div className={`${colorClass} mb-4 group-hover:scale-110 transition-transform`}>
                {metric.icon}
            </div> */}

            {/* Value */}
            <div className={`text-4xl font-bold ${colorClass} mb-2`}>
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
            </div>

            {/* Label */}
            <h4 className="text-foreground font-medium mb-2">{metric.label}</h4>

            {/* Description */}
            <p className="text-sm text-foreground-muted">{metric.description}</p>

            {/* Decorative corner */}
           {/* Decorative corner with icon */}
<div
  className={`
    absolute top-0 right-0
    w-16 h-16
    ${bgClass}
    rounded-bl-3xl rounded-tr-2xl
    flex items-center justify-center
    opacity-70 group-hover:opacity-100
    transition-opacity
  `}
>
  <span className={`${colorClass} group-hover:scale-110 transition-transform`}>
    {metric.icon}
  </span>
</div>

        </motion.div>
    );
}

// Product impact section
function ProductImpact({
    variant,
    metrics,
    delay,
}: {
    variant: "vizeone" | "vizeest";
   metrics: Metric[];
    delay: number;
}) {
    const isVizeOne = variant === "vizeone";
    const gradientFrom = "from-vizeone/10" 
    const borderColor = "border-vizeone/30" 
    const colorClass = isVizeOne ? "text-vizeone" : "text-vizeone";

    return (
        <AnimatedElement animation="fadeUp" delay={delay}>
            <motion.div
                className={`relative p-8 lg:p-10 rounded-3xl bg-gradient-to-br ${gradientFrom} to-background-tertiary border ${borderColor} overflow-hidden`}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.3 }}
            >
                {/* Background glow */}
                <motion.div
                    className={`absolute top-0 right-0 w-80 h-80 bg-vizeone/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2`}
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 6, repeat: Infinity }}
                />

                <div className="relative z-10">
                    {/* Header */}
                    <div className="flex items-center gap-4 mb-8">
                        <motion.div
                            className={`w-16 h-16 rounded-2xl bg-vizeone/20  flex items-center justify-center`}
                            whileHover={{ rotate: 5, scale: 1.1 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                                               <img
                                                src={isVizeOne ? "/logovizeone.svg" : "/logo-white.svg"}
                                                alt={isVizeOne ? "VizeOne" : "VizeEST"}
                                                className="w-8 h-8 object-contain"
                                                />

                        </motion.div>
                        <div>
                            <h3 className="text-2xl font-bold text-foreground">
                                {isVizeOne ? "VizeOne" : "VizeEst"}
                            </h3>
                            <p className={colorClass}>
                                {isVizeOne ? "Operational Impact" : "Commercial Impact"}
                            </p>
                        </div>
                    </div>

                    {/* Metrics grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {metrics.map((metric, index) => (
                            <MetricCard
                                key={index}
                                metric={metric}
                                variant={variant}
                                index={index}
                            />
                        ))}
                    </div>
                </div>
            </motion.div>
        </AnimatedElement>
    );
}

// ROI Summary component
function ROISummary() {
    const stats = [
        { label: "Typical Payback Period", value: "< 6 months" },
        { label: "Average ROI", value: "320%" },
        { label: "Customer Retention", value: "98%" },
    ];

    return (
        <AnimatedElement animation="fadeUp" delay={0.4}>
            <div className="mt-16">
                <motion.div
                    className="p-8 rounded-3xl bg-gradient-to-r from-primary/10 via-background-secondary to-primary/10 border border-primary/20"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="text-center mb-8">
                        <h3 className="text-2xl font-bold text-foreground mb-2">Proven ROI</h3>
                        <p className="text-foreground-muted">Results backed by real customer data</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                className="text-center"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 + index * 0.1 }}
                            >
                                <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                                <div className="text-foreground-muted">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </AnimatedElement>
    );
}

export function ImpactMetrics() {
    return (
        <Section
            id="impact"
            eyebrow="Impact"
            title="Measurable Results"
            subtitle="Real outcomes backed by data. Our customers see tangible improvements from day one."
            dark
        >
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                <ProductImpact variant="vizeone" metrics={vizeOneMetrics} delay={0.1} />
                <ProductImpact variant="vizeest" metrics={vizeEstMetrics} delay={0.2} />
            </div>

            <ROISummary />
        </Section>
    );
}

"use client";

import { Button, AnimatedElement } from "@/components/ui";
import { motion } from "framer-motion";
import Link from "next/link";

const capabilities = [
  { title: "IoT & Real-Time Data", desc: "Sensors, SCADA, and APIs unified", icon: "M9.348 14.651a3.75 3.75 0 010-5.303m5.304 0a3.75 3.75 0 010 5.303m-7.425 2.122a6.75 6.75 0 010-9.546m9.546 0a6.75 6.75 0 010 9.546M12 12h.008v.007H12V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" },
  { title: "3D Visualization", desc: "Immersive replicas with AR/VR", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { title: "AI Predictions", desc: "Anomaly detection & maintenance", icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" },
  { title: "Simulation Engine", desc: "What-if scenarios without risk", icon: "M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
];

function MiniTwinVisual() {
  return (
    <div className="relative w-full h-full min-h-[320px]">
      <motion.div className="absolute inset-[12%] rounded-full border border-primary/10" animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} />
      <motion.div className="absolute inset-[24%] rounded-full border border-primary/15" animate={{ rotate: -360 }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }} />

      {[0, 1, 2, 3, 4, 5].map((i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-primary/50"
          style={{ top: "50%", left: "50%" }}
          animate={{
            x: [Math.cos((i * Math.PI) / 3) * 95, Math.cos((i * Math.PI) / 3 + Math.PI * 2) * 95],
            y: [Math.sin((i * Math.PI) / 3) * 95, Math.sin((i * Math.PI) / 3 + Math.PI * 2) * 95],
            opacity: [0.15, 0.6, 0.15],
          }}
          transition={{ duration: 10, delay: i * 0.5, repeat: Infinity, ease: "linear" }}
        />
      ))}

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div className="relative" initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <div className="absolute -inset-8 rounded-full bg-primary/6 blur-2xl" />
          <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-primary/12 to-transparent border border-primary/20 flex flex-col items-center justify-center">
            <svg className="w-10 h-10 text-primary/70 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <span className="text-[8px] font-bold text-primary/50 tracking-[0.2em] uppercase">Digital Twin</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function DigitalTwinGlimpse() {
  return (
    <section id="digital-twin" className="relative py-20 md:py-28 overflow-hidden">
      {/* Full-bleed highlight background */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.03] via-primary/[0.06] to-primary/[0.03]" />
      <div className="absolute inset-0 grid-pattern opacity-[0.04]" />

      {/* Accent glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(78,186,189,0.05) 0%, transparent 70%)" }}
      />

      {/* Top/bottom border accents */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <AnimatedElement animation="fadeUp">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/8 border border-primary/15 text-xs font-bold text-primary tracking-[0.2em] uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-primary" />
              New
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 tracking-tight">
              Digital Twin <span className="gradient-text">Platform</span>
            </h2>
            <p className="text-lg md:text-xl text-foreground-muted max-w-2xl mx-auto font-light">
              Create virtual replicas of physical assets — simulate, monitor, and optimize performance in real-time.
            </p>
          </div>
        </AnimatedElement>

        {/* Content grid */}
        <div className="grid lg:grid-cols-[1fr_360px] gap-10 lg:gap-16 items-center">
          {/* Left — Capabilities + CTA */}
          <div>
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {capabilities.map((cap, i) => (
                <AnimatedElement key={cap.title} animation="fadeUp" delay={0.05 + i * 0.07}>
                  <motion.div
                    className="group flex items-start gap-4 p-5 rounded-2xl bg-background/60 border border-glass-border hover:border-primary/20 transition-all duration-300 backdrop-blur-sm"
                    whileHover={{ y: -4, boxShadow: "0 20px 40px -10px rgba(78,186,189,0.08)" }}
                  >
                    <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-primary/8 text-primary flex items-center justify-center ring-1 ring-primary/10 group-hover:ring-primary/25 group-hover:scale-110 transition-all duration-300">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={cap.icon} />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-foreground mb-0.5">{cap.title}</h4>
                      <p className="text-sm text-foreground-muted leading-relaxed">{cap.desc}</p>
                    </div>
                  </motion.div>
                </AnimatedElement>
              ))}
            </div>

            {/* Stats */}
            <AnimatedElement animation="fadeUp" delay={0.3}>
              <div className="grid grid-cols-4 rounded-2xl overflow-hidden border border-primary/10 mb-10 bg-background/40 backdrop-blur-sm">
                {[
                  { value: "40%", label: "Less Downtime" },
                  { value: "25%", label: "Cut Costs" },
                  { value: "3x", label: "Faster" },
                  { value: "12", label: "Industries" },
                ].map((stat) => (
                  <div key={stat.label} className="p-4 md:p-5 text-center border-r border-primary/5 last:border-r-0">
                    <div className="text-xl md:text-2xl font-bold text-primary">{stat.value}</div>
                    <div className="text-[10px] md:text-xs text-foreground-muted uppercase tracking-wider mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </AnimatedElement>

            {/* CTA */}
            <AnimatedElement animation="fadeUp" delay={0.4}>
              <Link href="/digital-twin">
                <motion.div
                  className="inline-flex"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button variant="primary" size="lg">
                    Explore the Platform
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Button>
                </motion.div>
              </Link>
            </AnimatedElement>
          </div>

          {/* Right — Visual */}
          <AnimatedElement animation="fadeRight" delay={0.2}>
            <MiniTwinVisual />
          </AnimatedElement>
        </div>
      </div>
    </section>
  );
}

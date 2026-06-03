"use client";

import { useState } from "react";
import { Button, AnimatedElement, ScheduleDemoModal } from "@/components/ui";
import { motion, useReducedMotion } from "framer-motion";

const capabilities = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Custom LLMs",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
    label: "AR/VR Training",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    label: "Smart Analytics",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "Process Automation",
  },
];

export function Hero() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[100dvh] flex-col overflow-hidden border-b border-glass-border/60 pt-20 sm:pt-24 md:pt-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_15%,rgba(78,186,189,0.1),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_100%,rgba(44,113,129,0.06),transparent_50%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,transparent_0%,rgba(78,186,189,0.03)_45%,transparent_70%)]" />
        <div
          className="absolute inset-0 opacity-[0.2]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='72' height='72' viewBox='0 0 72 72' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M36 0v72M0 36h72' stroke='%2394a3b8' stroke-opacity='0.06' stroke-width='1' fill='none'/%3E%3C/svg%3E")`,
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background via-background/90 to-transparent" />
      </div>

      <div className="relative z-10 flex min-h-0 flex-1 flex-col justify-center">
        <div className="container-custom w-full pb-20 md:pb-24 lg:pb-28">
          {/* Enterprise column: one measure, centered — aligns eyebrow + headline + body */}
          <div className="mx-auto max-w-4xl text-center px-4 sm:px-6">
            <AnimatedElement animation="fadeUp" delay={0}>
              <div className="flex justify-center mb-7 md:mb-8">
                <motion.div
                  className="inline-flex items-center gap-2.5 rounded-full border border-glass-border bg-background-secondary/95 px-5 py-2 md:py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-md"
                  whileHover={reducedMotion ? undefined : { scale: 1.015 }}
                  transition={{ type: "spring", stiffness: 400, damping: 24 }}
                >
                  <span className="relative flex h-2 w-2 shrink-0">
                    {!reducedMotion && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
                    )}
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary shadow-[0_0_14px_rgba(78,186,189,0.55)]" />
                  </span>
                  <span className="text-xs sm:text-sm font-medium tracking-wide text-foreground-muted text-center leading-snug">
                    Enterprise AI Solutions for Industry
                  </span>
                </motion.div>
              </div>
            </AnimatedElement>

            <AnimatedElement animation="fadeUp" delay={0.06}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 md:mb-8 leading-[1.08] tracking-[-0.02em] text-balance mx-auto max-w-5xl">
                <span className="text-foreground block">Unlock the Power of</span>
                <span className="mt-2 md:mt-3 block gradient-text">Industrial Intelligence</span>
              </h1>
            </AnimatedElement>

            <AnimatedElement animation="fadeUp" delay={0.12}>
              <p className="text-base md:text-lg lg:text-xl text-foreground-muted mx-auto mb-10 md:mb-12 max-w-3xl leading-relaxed text-pretty font-light">
                Transform your manufacturing, construction, and industrial operations with
                custom AI solutions, immersive training, and intelligent automation.
              </p>
            </AnimatedElement>

            <AnimatedElement animation="fadeUp" delay={0.18}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10 md:mb-12 max-w-2xl mx-auto text-left">
                {capabilities.map((cap, index) => (
                  <motion.div
                    key={cap.label}
                    className="flex items-center gap-3 rounded-xl border border-glass-border bg-background-secondary/55 px-4 py-3 text-sm text-foreground-muted shadow-sm backdrop-blur-sm"
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.06 }}
                    whileHover={
                      reducedMotion
                        ? undefined
                        : {
                            borderColor: "rgba(78, 186, 189, 0.35)",
                            transition: { duration: 0.2 },
                          }
                    }
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
                      {cap.icon}
                    </span>
                    <span className="font-medium text-foreground/90">{cap.label}</span>
                  </motion.div>
                ))}
              </div>
            </AnimatedElement>

            <AnimatedElement animation="fadeUp" delay={0.26}>
              <div className="flex justify-center">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto min-w-[220px] justify-center shadow-[0_16px_48px_-12px_rgba(78,186,189,0.4)] cursor-pointer focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  onClick={() => setIsDemoModalOpen(true)}
                >
                  Schedule Demo
                  <svg className="w-5 h-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Button>
              </div>
            </AnimatedElement>
          </div>
        </div>
      </div>

      <div className="relative z-10 pb-10 flex justify-center">
        <motion.div
          className="flex flex-col items-center gap-2 text-foreground-subtle"
          animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={reducedMotion ? undefined : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        >
          <span className="text-[10px] uppercase tracking-[0.22em] text-foreground-subtle/80">Scroll</span>
          <div className="flex h-9 w-5 items-start justify-center rounded-full border border-foreground-subtle/20 bg-background-secondary/50 p-1.5 backdrop-blur-sm">
            <motion.div
              className="h-1 w-1 rounded-full bg-primary"
              animate={reducedMotion ? undefined : { y: [0, 11, 0] }}
              transition={reducedMotion ? undefined : { duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </div>

      <ScheduleDemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
    </section>
  );
}

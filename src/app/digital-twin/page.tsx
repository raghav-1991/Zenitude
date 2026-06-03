"use client";

import { Button, AnimatedElement } from "@/components/ui";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

/* ─── Animated Counter ─── */
function Counter({ value, suffix, prefix = "" }: { value: number; suffix: string; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const ran = useRef(false);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView || ran.current) return;
    ran.current = true;
    let frame = 0;
    const total = 50;
    const id = setInterval(() => {
      frame++;
      const t = 1 - Math.pow(1 - frame / total, 3);
      setDisplay(Math.round(t * value));
      if (frame >= total) { clearInterval(id); setDisplay(value); }
    }, 25);
    return () => clearInterval(id);
  }, [isInView, value]);

  return <span ref={ref}>{prefix}{display}{suffix}</span>;
}

/* ═══════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════ */

const services = [
  { title: "Real-Time Data Integration", desc: "Connect IoT sensors, SCADA systems, ERPs, and any data source into a unified real-time data pipeline powering your twin.", icon: "M9.348 14.651a3.75 3.75 0 010-5.303m5.304 0a3.75 3.75 0 010 5.303m-7.425 2.122a6.75 6.75 0 010-9.546m9.546 0a6.75 6.75 0 010 9.546M12 12h.008v.007H12V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" },
  { title: "3D Model & Visualization", desc: "High-fidelity 3D digital replicas with interactive dashboards, spatial analytics, and immersive AR/VR experiences.", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { title: "AI & Predictive Analytics", desc: "Machine learning models embedded in your twin for predictive maintenance, anomaly detection, and demand forecasting.", icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" },
  { title: "Simulation & Scenario Engine", desc: "Run what-if scenarios, stress tests, and optimization simulations without risking your physical assets or operations.", icon: "M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
  { title: "Edge & Cloud Architecture", desc: "Hybrid edge-cloud deployments for low-latency processing at the source with scalable cloud compute for heavy analytics.", icon: "M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" },
  { title: "Security & Compliance", desc: "Enterprise-grade security with role-based access, encryption at rest and in transit, and compliance with ISO, SOC 2, GDPR.", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
];

const process = [
  { n: "01", title: "Connect", desc: "Ingest data from sensors, APIs, and legacy systems" },
  { n: "02", title: "Model", desc: "Build a digital replica with physics & behavior models" },
  { n: "03", title: "Synchronize", desc: "Real-time bidirectional sync between physical & digital" },
  { n: "04", title: "Analyze", desc: "AI-powered insights, predictions, and anomaly detection" },
  { n: "05", title: "Optimize", desc: "Automate decisions and close the loop with actions" },
];

const industries = [
  { name: "Manufacturing", tagline: "Production line optimization, quality control, predictive maintenance", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z", accent: "cyan" },
  { name: "Healthcare", tagline: "Patient twins, hospital operations, medical device monitoring", icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z", accent: "rose" },
  { name: "Construction & AEC", tagline: "BIM integration, structural health monitoring, project simulation", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4", accent: "amber" },
  { name: "Energy & Utilities", tagline: "Grid management, renewable asset monitoring, load optimization", icon: "M13 10V3L4 14h7v7l9-11h-7z", accent: "yellow" },
  { name: "Automotive", tagline: "Vehicle performance, factory automation, supply chain twins", icon: "M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4", accent: "blue" },
  { name: "Smart Cities", tagline: "Traffic, utilities, waste management, urban planning simulation", icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z", accent: "emerald" },
  { name: "Logistics & Supply Chain", tagline: "Fleet tracking, warehouse twins, route optimization", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4", accent: "indigo" },
  { name: "Agriculture", tagline: "Crop modeling, irrigation systems, precision farming analytics", icon: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z", accent: "lime" },
  { name: "Aerospace & Defense", tagline: "Engine monitoring, mission simulation, fleet lifecycle management", icon: "M12 19l9 2-9-18-9 18 9-2zm0 0v-8", accent: "slate" },
  { name: "Retail & CPG", tagline: "Store layout optimization, supply chain visibility, demand sensing", icon: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z", accent: "fuchsia" },
  { name: "Mining & Resources", tagline: "Equipment monitoring, geological modeling, safety simulation", icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z", accent: "orange" },
  { name: "Financial Services", tagline: "Risk modeling, process twins, fraud simulation, market scenario testing", icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z", accent: "teal" },
];

const techStack = [
  { cat: "IoT & Edge", desc: "Real-time ingestion from physical assets", items: ["MQTT", "OPC-UA", "Kafka", "AWS IoT Greengrass", "Azure IoT Edge"], icon: "M9.348 14.651a3.75 3.75 0 010-5.303m5.304 0a3.75 3.75 0 010 5.303m-7.425 2.122a6.75 6.75 0 010-9.546m9.546 0a6.75 6.75 0 010 9.546M12 12h.008v.007H12V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" },
  { cat: "Cloud Platforms", desc: "Scalable compute, storage & orchestration", items: ["AWS", "Azure Digital Twins", "GCP"], icon: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" },
  { cat: "AI & Machine Learning", desc: "Intelligent models for prediction & automation", items: ["TensorFlow", "PyTorch", "Custom LLMs", "Physics-Informed Neural Nets"], icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" },
  { cat: "3D & Visualization", desc: "Immersive replicas & spatial analytics", items: ["Unity", "Unreal Engine", "Three.js", "Cesium"], icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { cat: "Data Layer", desc: "Time-series storage & analytics processing", items: ["TimescaleDB", "InfluxDB", "Apache Spark", "Delta Lake"], icon: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" },
  { cat: "APIs & Integration", desc: "Flexible connectivity with any system", items: ["REST", "GraphQL", "gRPC", "Webhooks"], icon: "M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
];

const caseStudies = [
  { ind: "Manufacturing", title: "Predictive Maintenance for Automotive OEM", metric: "35%", label: "unplanned downtime", dir: "down", tags: ["Predictive Maintenance", "IoT", "ML"] },
  { ind: "Energy", title: "Wind Farm Performance Optimization", metric: "18%", label: "energy output", dir: "up", tags: ["SCADA", "Physics Models", "RL"] },
  { ind: "Smart City", title: "Urban Traffic Flow Simulation", metric: "22%", label: "avg. commute time", dir: "down", tags: ["Simulation", "Signal Optimization"] },
  { ind: "Healthcare", title: "Hospital Operations Twin", metric: "40%", label: "patient wait time", dir: "down", tags: ["Process Twin", "Patient Flow"] },
  { ind: "Supply Chain", title: "Global Logistics Network Twin", metric: "$12M", label: "annual logistics savings", dir: "down", tags: ["Route Optimization", "Forecasting"] },
  { ind: "Construction", title: "BIM-Integrated Building Twin", metric: "28%", label: "energy consumption", dir: "down", tags: ["BIM", "Energy Optimization"] },
];

/* ─── Hero Visual ─── */
function HeroVisual() {
  return (
    <div className="relative w-full aspect-square max-w-lg mx-auto">
      {/* Ambient glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/3 rounded-full blur-3xl" />

      {/* Orbiting rings */}
      <motion.div className="absolute inset-[5%] rounded-full border border-primary/8" animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} />
      <motion.div className="absolute inset-[15%] rounded-full border border-primary/12" animate={{ rotate: -360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} />
      <motion.div className="absolute inset-[28%] rounded-full border border-primary/6" animate={{ rotate: 360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} />

      {/* Orbiting particles */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-primary/60"
          style={{ top: "50%", left: "50%" }}
          animate={{
            x: [Math.cos((i * Math.PI) / 4) * 145, Math.cos((i * Math.PI) / 4 + Math.PI * 2) * 145],
            y: [Math.sin((i * Math.PI) / 4) * 145, Math.sin((i * Math.PI) / 4 + Math.PI * 2) * 145],
            opacity: [0.1, 0.6, 0.1],
          }}
          transition={{ duration: 14, delay: i * 0.5, repeat: Infinity, ease: "linear" }}
        />
      ))}

      {/* Core */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div className="relative" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.2, ease: "easeOut" }}>
          <motion.div className="absolute -inset-16 rounded-full bg-primary/5 blur-3xl" animate={{ scale: [1, 1.4, 1], opacity: [0.08, 0.2, 0.08] }} transition={{ duration: 6, repeat: Infinity }} />
          <div className="relative w-40 h-40 md:w-52 md:h-52 rounded-full bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/15 flex flex-col items-center justify-center backdrop-blur-sm">
            <svg className="w-14 h-14 md:w-16 md:h-16 text-primary/80 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <span className="text-[10px] md:text-xs font-semibold text-primary/50 tracking-[0.3em] uppercase">Digital Twin</span>
          </div>
        </motion.div>
      </div>

      {/* Floating labels */}
      {[
        { l: "IoT Sensors", x: "2%", y: "10%" },
        { l: "AI Engine", x: "70%", y: "4%" },
        { l: "3D Models", x: "76%", y: "82%" },
        { l: "Live Sync", x: "-2%", y: "80%" },
      ].map((t, i) => (
        <motion.div
          key={t.l}
          className="absolute px-3 py-1.5 rounded-lg bg-background-secondary/60 border border-primary/8 backdrop-blur-md"
          style={{ left: t.x, top: t.y }}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4 + i * 0.7, delay: i * 1, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-[10px] font-semibold text-primary/50 tracking-[0.15em] uppercase">{t.l}</span>
        </motion.div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════ */
export default function DigitalTwinPage() {
  return (
    <div className="bg-background">

      {/* ────────────────── HERO ────────────────── */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 grid-pattern opacity-10" />
        <motion.div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse at 50% 30%, rgba(78,186,189,0.06) 0%, transparent 50%)" }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <AnimatedElement animation="fadeLeft">
              <div>
                <motion.span
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-xs font-semibold text-primary tracking-[0.15em] uppercase mb-10"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                >
                  <motion.span className="w-1.5 h-1.5 rounded-full bg-primary" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2.5, repeat: Infinity }} />
                  Digital Twin Platform
                </motion.span>

                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.05] mb-8 tracking-tight">
                  Build the Digital{" "}
                  <br className="hidden md:block" />
                  Mirror of{" "}
                  <span className="gradient-text">Any{" "}
                  <br className="hidden lg:block" />
                  Physical System</span>
                </h1>

                <p className="text-xl md:text-2xl text-foreground-muted leading-relaxed mb-12 max-w-lg font-light">
                  We design and build custom digital twin platforms that let you simulate, monitor,
                  and optimize real-world assets in real time.
                </p>

                <Button variant="primary" size="lg">
                  Schedule a Consultation
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </Button>
              </div>
            </AnimatedElement>

            <AnimatedElement animation="fadeRight" delay={0.15}>
              <HeroVisual />
            </AnimatedElement>
          </div>
        </div>
      </section>

      {/* ────────────────── SERVICES ────────────────── */}
      <section className="py-16 md:py-20 bg-background-secondary/30">
        <div className="container-custom">
          <AnimatedElement animation="fadeUp">
            <div className="text-center mb-12">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-primary mb-4 block">Services</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">End-to-End Solutions</h2>
              <p className="text-lg md:text-xl text-foreground-muted max-w-2xl mx-auto font-light">From data ingestion to actionable insights — we build every layer of your digital twin platform.</p>
            </div>
          </AnimatedElement>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <AnimatedElement key={s.title} animation="fadeUp" delay={0.04 + i * 0.06}>
                <motion.div
                  className="group h-full p-8 rounded-2xl bg-background/50 border border-glass-border hover:border-primary/20 transition-all duration-500"
                  whileHover={{ y: -8, boxShadow: "0 25px 60px -12px rgba(78,186,189,0.08)" }}
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/6 text-primary flex items-center justify-center mb-6 ring-1 ring-primary/8 group-hover:ring-primary/20 group-hover:bg-primary/10 group-hover:scale-110 transition-all duration-500">
                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={s.icon} /></svg>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3 tracking-tight">{s.title}</h3>
                  <p className="text-base text-foreground-muted leading-relaxed">{s.desc}</p>
                </motion.div>
              </AnimatedElement>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────── HOW IT WORKS ────────────────── */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <AnimatedElement animation="fadeUp">
            <div className="text-center mb-12">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-primary mb-4 block">Process</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">Five Steps, One Flow</h2>
              <p className="text-lg md:text-xl text-foreground-muted max-w-2xl mx-auto font-light">A proven methodology that bridges the physical and digital worlds.</p>
            </div>
          </AnimatedElement>

          {/* Desktop horizontal */}
          <div className="hidden md:block relative max-w-5xl mx-auto">
            <div className="absolute top-10 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent" />
            <div className="grid grid-cols-5 gap-6">
              {process.map((p, i) => (
                <AnimatedElement key={p.n} animation="fadeUp" delay={0.08 + i * 0.08}>
                  <div className="flex flex-col items-center text-center">
                    <motion.div
                      className="relative z-10 w-20 h-20 rounded-full bg-background border-2 border-primary/15 flex items-center justify-center mb-6 text-primary"
                      whileHover={{ scale: 1.15, borderColor: "rgba(78,186,189,0.4)", boxShadow: "0 0 40px rgba(78,186,189,0.1)" }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      <span className="text-xl font-bold">{p.n}</span>
                    </motion.div>
                    <h4 className="text-lg font-bold text-foreground mb-2 tracking-tight">{p.title}</h4>
                    <p className="text-sm text-foreground-muted leading-relaxed">{p.desc}</p>
                  </div>
                </AnimatedElement>
              ))}
            </div>
          </div>

          {/* Mobile vertical */}
          <div className="md:hidden space-y-8">
            {process.map((p, i) => (
              <AnimatedElement key={p.n} animation="fadeLeft" delay={0.05 + i * 0.06}>
                <div className="flex gap-5 items-start">
                  <div className="flex-shrink-0 w-14 h-14 rounded-full bg-primary/6 border-2 border-primary/15 flex items-center justify-center text-lg font-bold text-primary">{p.n}</div>
                  <div>
                    <h4 className="text-lg font-bold text-foreground mb-1">{p.title}</h4>
                    <p className="text-base text-foreground-muted">{p.desc}</p>
                  </div>
                </div>
              </AnimatedElement>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────── INDUSTRIES ────────────────── */}
      <section className="py-16 md:py-20 bg-background-secondary/30">
        <div className="container-custom">
          <AnimatedElement animation="fadeUp">
            <div className="text-center mb-12">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-primary mb-4 block">Industries</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">Tailored for Every Vertical</h2>
              <p className="text-lg md:text-xl text-foreground-muted max-w-2xl mx-auto font-light">Custom solutions across 12 industries — built for unique data, regulations, and workflows.</p>
            </div>
          </AnimatedElement>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {industries.map((ind, i) => (
              <AnimatedElement key={ind.name} animation="fadeUp" delay={0.03 + i * 0.04}>
                <motion.div
                  className="group relative h-full p-8 rounded-2xl bg-background/40 border border-glass-border hover:border-primary/20 transition-all duration-500 overflow-hidden"
                  whileHover={{ y: -8, boxShadow: "0 30px 60px -15px rgba(78,186,189,0.08)" }}
                >
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="w-12 h-12 rounded-xl bg-primary/6 text-primary flex items-center justify-center mb-5 ring-1 ring-primary/8 group-hover:ring-primary/20 group-hover:bg-primary/10 group-hover:scale-110 transition-all duration-500">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={ind.icon} />
                      </svg>
                    </div>

                    <h4 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300 tracking-tight">{ind.name}</h4>
                    <p className="text-base text-foreground-muted leading-relaxed">{ind.tagline}</p>

                    {/* Hover arrow */}
                    <div className="mt-5 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-60 transition-all duration-500">
                      <span className="text-xs font-semibold tracking-wider uppercase">Learn more</span>
                      <svg className="w-4 h-4 -translate-x-2 group-hover:translate-x-0 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </motion.div>
              </AnimatedElement>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────── TECHNOLOGY ────────────────── */}
      <section className="py-16 md:py-20 relative overflow-hidden">
        {/* Background glow */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(78,186,189,0.03) 0%, transparent 70%)" }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="container-custom relative z-10">
          <AnimatedElement animation="fadeUp">
            <div className="text-center mb-12">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-primary mb-4 block">Technology</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">Enterprise-Grade Stack</h2>
              <p className="text-lg md:text-xl text-foreground-muted max-w-2xl mx-auto font-light">Purpose-built for digital twin workloads — from edge to cloud to screen.</p>
            </div>
          </AnimatedElement>

          {/* Bento grid — col-span on wrapper divs directly in grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">

            {/* Row 1: IoT (7) + Cloud (5) */}
            <motion.div
              className="group relative md:col-span-7 p-8 lg:p-10 rounded-3xl border border-glass-border hover:border-primary/15 transition-all duration-500 overflow-hidden bg-gradient-to-br from-background-secondary/50 via-background-secondary/30 to-background/20"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }}
              whileHover={{ y: -6, boxShadow: "0 30px 60px -15px rgba(78,186,189,0.08)" }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500/40 via-primary/20 to-transparent" />
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/8 text-primary flex items-center justify-center ring-1 ring-primary/10 group-hover:ring-primary/25 group-hover:scale-110 transition-all duration-500">
                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={techStack[0].icon} /></svg>
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-foreground tracking-tight">{techStack[0].cat}</h4>
                    <p className="text-base text-foreground-subtle">{techStack[0].desc}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {techStack[0].items.map((item) => (
                    <span key={item} className="px-4 py-2.5 text-sm font-medium rounded-xl bg-background/40 text-foreground-muted border border-glass-border group-hover:border-primary/10 group-hover:text-foreground transition-all duration-300">{item}</span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              className="group relative md:col-span-5 p-8 lg:p-10 rounded-3xl border border-glass-border hover:border-primary/15 transition-all duration-500 overflow-hidden bg-gradient-to-b from-background-secondary/40 to-background/20"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
              whileHover={{ y: -6, boxShadow: "0 30px 60px -15px rgba(78,186,189,0.08)" }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500/40 via-indigo-500/20 to-transparent" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-primary/8 text-primary flex items-center justify-center ring-1 ring-primary/10 group-hover:ring-primary/25 group-hover:scale-110 transition-all duration-500 mb-5">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={techStack[1].icon} /></svg>
                </div>
                <h4 className="text-2xl font-bold text-foreground tracking-tight mb-1">{techStack[1].cat}</h4>
                <p className="text-base text-foreground-subtle mb-6">{techStack[1].desc}</p>
                <div className="flex flex-wrap gap-2.5">
                  {techStack[1].items.map((item) => (
                    <span key={item} className="px-4 py-2.5 text-sm font-medium rounded-xl bg-background/40 text-foreground-muted border border-glass-border group-hover:border-primary/10 group-hover:text-foreground transition-all duration-300">{item}</span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Row 2: AI (5) + 3D (7) */}
            <motion.div
              className="group relative md:col-span-5 p-8 lg:p-10 rounded-3xl border border-glass-border hover:border-primary/15 transition-all duration-500 overflow-hidden bg-gradient-to-br from-background-secondary/40 via-background/30 to-background-secondary/20"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}
              whileHover={{ y: -6, boxShadow: "0 30px 60px -15px rgba(78,186,189,0.08)" }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500/40 via-purple-500/20 to-transparent" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-primary/8 text-primary flex items-center justify-center ring-1 ring-primary/10 group-hover:ring-primary/25 group-hover:scale-110 transition-all duration-500 mb-5">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={techStack[2].icon} /></svg>
                </div>
                <h4 className="text-2xl font-bold text-foreground tracking-tight mb-1">{techStack[2].cat}</h4>
                <p className="text-base text-foreground-subtle mb-6">{techStack[2].desc}</p>
                <div className="flex flex-wrap gap-2.5">
                  {techStack[2].items.map((item) => (
                    <span key={item} className="px-4 py-2.5 text-sm font-medium rounded-xl bg-background/40 text-foreground-muted border border-glass-border group-hover:border-primary/10 group-hover:text-foreground transition-all duration-300">{item}</span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              className="group relative md:col-span-7 p-8 lg:p-10 rounded-3xl border border-glass-border hover:border-primary/15 transition-all duration-500 overflow-hidden bg-gradient-to-bl from-background-secondary/50 via-background-secondary/20 to-background/20"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
              whileHover={{ y: -6, boxShadow: "0 30px 60px -15px rgba(78,186,189,0.08)" }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500/40 via-teal-500/20 to-transparent" />
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/8 text-primary flex items-center justify-center ring-1 ring-primary/10 group-hover:ring-primary/25 group-hover:scale-110 transition-all duration-500">
                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={techStack[3].icon} /></svg>
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-foreground tracking-tight">{techStack[3].cat}</h4>
                    <p className="text-base text-foreground-subtle">{techStack[3].desc}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {techStack[3].items.map((item) => (
                    <span key={item} className="px-4 py-2.5 text-sm font-medium rounded-xl bg-background/40 text-foreground-muted border border-glass-border group-hover:border-primary/10 group-hover:text-foreground transition-all duration-300">{item}</span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Row 3: Data (6) + APIs (6) */}
            <motion.div
              className="group relative md:col-span-6 p-8 lg:p-10 rounded-3xl border border-glass-border hover:border-primary/15 transition-all duration-500 overflow-hidden bg-gradient-to-br from-background-secondary/30 to-background/20"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.25 }}
              whileHover={{ y: -6, boxShadow: "0 30px 60px -15px rgba(78,186,189,0.08)" }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500/40 via-orange-500/20 to-transparent" />
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/8 text-primary flex items-center justify-center ring-1 ring-primary/10 group-hover:ring-primary/25 group-hover:scale-110 transition-all duration-500">
                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={techStack[4].icon} /></svg>
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-foreground tracking-tight">{techStack[4].cat}</h4>
                    <p className="text-base text-foreground-subtle">{techStack[4].desc}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {techStack[4].items.map((item) => (
                    <span key={item} className="px-4 py-2.5 text-sm font-medium rounded-xl bg-background/40 text-foreground-muted border border-glass-border group-hover:border-primary/10 group-hover:text-foreground transition-all duration-300">{item}</span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              className="group relative md:col-span-6 p-8 lg:p-10 rounded-3xl border border-glass-border hover:border-primary/15 transition-all duration-500 overflow-hidden bg-gradient-to-bl from-background-secondary/30 to-background/20"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
              whileHover={{ y: -6, boxShadow: "0 30px 60px -15px rgba(78,186,189,0.08)" }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-500/40 via-pink-500/20 to-transparent" />
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/8 text-primary flex items-center justify-center ring-1 ring-primary/10 group-hover:ring-primary/25 group-hover:scale-110 transition-all duration-500">
                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={techStack[5].icon} /></svg>
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-foreground tracking-tight">{techStack[5].cat}</h4>
                    <p className="text-base text-foreground-subtle">{techStack[5].desc}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {techStack[5].items.map((item) => (
                    <span key={item} className="px-4 py-2.5 text-sm font-medium rounded-xl bg-background/40 text-foreground-muted border border-glass-border group-hover:border-primary/10 group-hover:text-foreground transition-all duration-300">{item}</span>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ────────────────── IMPACT ────────────────── */}
      <section className="py-16 md:py-20 bg-background-secondary/30">
        <div className="container-custom">
          <AnimatedElement animation="fadeUp">
            <div className="text-center mb-12">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-primary mb-4 block">Impact</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">Measurable Outcomes</h2>
              <p className="text-lg md:text-xl text-foreground-muted max-w-2xl mx-auto font-light">Digital twins deliver ROI from day one.</p>
            </div>
          </AnimatedElement>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { v: 40, s: "%", title: "Reduce Downtime", desc: "Predict failures before they happen with AI-driven alerts.", c: "text-cyan-400" },
              { v: 25, s: "%", title: "Cut Operational Costs", desc: "Optimize energy, resources, and workflows via simulation.", c: "text-emerald-400" },
              { v: 3, s: "x", title: "Faster Time-to-Market", desc: "Virtual prototyping in hours instead of weeks.", c: "text-violet-400" },
              { v: 60, s: "%", title: "Improve Decisions", desc: "Single source of truth with live data and scenario planning.", c: "text-amber-400" },
            ].map((b, i) => (
              <AnimatedElement key={b.title} animation="fadeUp" delay={0.08 + i * 0.08}>
                <motion.div
                  className="h-full p-8 rounded-2xl bg-background/40 border border-glass-border hover:border-primary/10 transition-all duration-500 text-center"
                  whileHover={{ y: -8, boxShadow: "0 25px 60px -12px rgba(78,186,189,0.06)" }}
                >
                  <div className={`text-6xl md:text-7xl font-bold ${b.c} mb-4 tracking-tight`}><Counter value={b.v} suffix={b.s} /></div>
                  <h3 className="text-lg font-bold text-foreground mb-2 tracking-tight">{b.title}</h3>
                  <p className="text-base text-foreground-muted leading-relaxed">{b.desc}</p>
                </motion.div>
              </AnimatedElement>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────── CASE STUDIES ────────────────── */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <AnimatedElement animation="fadeUp">
            <div className="text-center mb-12">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-primary mb-4 block">Case Studies</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">Proven Results</h2>
              <p className="text-lg md:text-xl text-foreground-muted max-w-2xl mx-auto font-light">How organizations across industries are transforming operations with digital twins.</p>
            </div>
          </AnimatedElement>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((cs, i) => (
              <AnimatedElement key={cs.title} animation="fadeUp" delay={0.04 + i * 0.06}>
                <motion.div
                  className="group h-full p-8 rounded-2xl bg-background-secondary/40 border border-glass-border hover:border-primary/12 transition-all duration-500"
                  whileHover={{ y: -6, boxShadow: "0 25px 60px -12px rgba(78,186,189,0.06)" }}
                >
                  <span className="inline-flex px-3 py-1 text-xs font-bold rounded-full bg-primary/6 text-primary border border-primary/10 uppercase tracking-[0.15em] mb-5">{cs.ind}</span>
                  <h4 className="text-lg font-bold text-foreground mb-5 leading-snug tracking-tight">{cs.title}</h4>

                  <div className="flex items-center gap-3 p-4 rounded-xl bg-background/40 border border-glass-border mb-5">
                    <svg className={`w-5 h-5 flex-shrink-0 ${cs.dir === "up" ? "text-primary" : "text-emerald-400"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={cs.dir === "up" ? "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" : "M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"} />
                    </svg>
                    <span className="text-2xl font-bold text-primary">{cs.metric}</span>
                    <span className="text-sm text-foreground-muted">{cs.dir === "up" ? "increase" : "reduction"} in {cs.label}</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cs.tags.map((t) => <span key={t} className="px-2.5 py-1 text-xs rounded-lg bg-background/40 text-foreground-subtle border border-glass-border">{t}</span>)}
                  </div>
                </motion.div>
              </AnimatedElement>
            ))}
          </div>
        </div>
      </section>

      {/* ────────────────── CTA ────────────────── */}
      <section className="relative py-20 md:py-24 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <motion.div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(78,186,189,0.08) 0%, transparent 55%)" }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 grid-pattern opacity-10" />

        <div className="container-custom relative z-10 text-center">
          <AnimatedElement animation="fadeUp">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-8 leading-tight max-w-3xl mx-auto tracking-tight">
              Ready to Build Your{" "}<span className="gradient-text">Digital Twin?</span>
            </h2>
            <p className="text-xl md:text-2xl text-foreground-muted mb-12 max-w-xl mx-auto leading-relaxed font-light">
              Tell us about your use case. We&apos;ll map your requirements and show you a working prototype in weeks, not months.
            </p>
            <Button variant="primary" size="lg">
              Schedule a Consultation
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Button>
          </AnimatedElement>
        </div>
      </section>
    </div>
  );
}

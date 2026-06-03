"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AnimatedLogo } from "@/components/ui";

const products = [
    { name: "VizeOne", href: "http://vizeone.com/", description: "OEM After-Sales & Service" },
    { name: "VizeEst", href: "https://vizeest.com/", description: "Estimation & Pre-Construction" },
];

const socialLinks = [
    {
        name: "LinkedIn",
        href:  "https://www.linkedin.com/company/zenitude-ai/",
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
    },
    {
        name: "Twitter",
        href:  "https://x.com/ZenitudeAI",
        icon: (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
        ),
    },
    {
  name: "Instagram",
  href: "https://www.instagram.com/Zenitudeai",
  icon: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M7.75 2C4.574 2 2 4.574 2 7.75v8.5C2 19.426 4.574 22 7.75 22h8.5C19.426 22 22 19.426 22 16.25v-8.5C22 4.574 19.426 2 16.25 2h-8.5zm0 2h8.5A3.75 3.75 0 0 1 20 7.75v8.5A3.75 3.75 0 0 1 16.25 20h-8.5A3.75 3.75 0 0 1 4 16.25v-8.5A3.75 3.75 0 0 1 7.75 4zm8.75 1.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"/>
    </svg>
  ),
}
];

export function Footer() {
    return (
        <footer className="relative bg-background-secondary border-t border-glass-border pt-12 md:pt-16 pb-8">
            {/* Background gradient */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background-secondary to-background-secondary" />
                <motion.div
                    className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full"
                    style={{
                        background: "radial-gradient(ellipse, rgba(78, 186, 189, 0.08) 0%, transparent 70%)",
                    }}
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            </div>

            <div className="container-custom relative z-10">
                {/* Main Footer Content */}
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 mb-16">
                    {/* Brand */}
                    <div className="flex-shrink-0">
                        <Link href="/" className="inline-flex items-center gap-3 group">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                transition={{ type: "spring", stiffness: 400 }}
                            >
                                <AnimatedLogo size={48} />
                            </motion.div>
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold text-foreground">
                                    Zenitude<span className="text-primary">.ai</span>
                                </span>
                                <span className="text-xs text-foreground-muted tracking-wider">
                                    AI + Immersive Intelligence
                                </span>
                            </div>
                        </Link>
                    </div>

                    {/* Products */}
                    <div className="flex flex-col sm:flex-row gap-8 sm:gap-16">
                        {products.map((product) => (
                            <a
                                key={product.name}
                                href={product.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group"
                            >
                                <motion.div
                                    className="flex flex-col"
                                    whileHover={{ x: 5 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <span className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                                        {product.name}
                                    </span>
                                    <span className="text-sm text-foreground-muted">
                                        {product.description}
                                    </span>
                                </motion.div>
                            </a>
                        ))}
                    </div>

                    {/* Information */}
                                                    <div className="flex flex-col gap-4 ">
                                                        <h3 className="text-lg font-semibold  text-foreground">
                                                            Information
                                                        </h3>

                                                        <div className="flex flex-col gap-2 text-sm text-foreground-muted">
                                                            <Link href="/terms-of-service" className="hover:text-primary transition-colors">
                                                                Terms of Service
                                                            </Link>

                                                            <Link href="/privacy-policy" className="hover:text-primary transition-colors">
                                                                Privacy Policy
                                                            </Link>

                                                            <Link href="/refund-cancellation-policy" className="hover:text-primary transition-colors">
                                                                Refund & Cancellation
                                                            </Link>

                                                            <Link href="/disclaimer-policy" className="hover:text-primary transition-colors">
                                                                Disclaimer Policy
                                                            </Link>
                                                        </div>
                                                    </div>
                                                    

                    {/* Address */}
                    <div className="flex items-start gap-3 text-foreground-muted">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <div className="text-sm leading-relaxed">
                            <h1  className="text-lg font-semibold  text-foreground">Zenitude Technology Solutions</h1>
                           <div>
                             <p>Building No: 9, Raheja Mindspace IT Park,
                            Mindspace, Madhapur Rd, HITEC City,<br />
                            Madhapur, Telangana-500081, India</p>
                           </div>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-glass-border mb-8" />

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    {/* Copyright */}
                    <p className="text-sm text-foreground-subtle">
                        © 2025, Zenitude Technology Solutions Private Limited - All rights reserved.
                    </p>

                    {/* Social Links */}
                    <div className="flex items-center gap-4">
                        {socialLinks.map((social) => (
                            <motion.a
                                key={social.name}
                                href={social.href}
                                className="w-10 h-10 rounded-xl bg-background-tertiary/50 border border-glass-border flex items-center justify-center text-foreground-muted hover:text-primary hover:border-primary/30 hover:bg-primary/10 transition-all duration-300"
                                aria-label={social.name}
                                whileHover={{ y: -3 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {social.icon}
                            </motion.a>
                        ))}
                    </div>

                    {/* Back to top */}
                    <motion.button
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        className="flex items-center gap-2 text-sm text-foreground-muted hover:text-primary transition-colors"
                        whileHover={{ y: -2 }}
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                        </svg>
                        Back to Top
                    </motion.button>
                </div>
            </div>
        </footer>
    );
}

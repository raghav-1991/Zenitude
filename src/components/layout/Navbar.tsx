"use client";

import { cn } from "@/lib/utils";
import { Button, AnimatedLogo, TalkToUsModal } from "@/components/ui";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

const navLinks = [
  { name: "Solutions", href: "/solutions" },
  { name: "Robotics", href: "/robotics" },
  { name: "Industries", href: "/industries" },
  { name: "Impact", href: "/impact" },
  { name: "About", href: "/about" },
  { name: "Digital Twin", href: "/digital-twin" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isTalkModalOpen, setIsTalkModalOpen] = useState(false);

  const { scrollY } = useScroll();
  const headerBg = useTransform(
    scrollY,
    [0, 100],
    ["rgba(3, 7, 18, 0)", "rgba(3, 7, 18, 0.9)"]
  );

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      style={{ backgroundColor: headerBg }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled && "backdrop-blur-xl border-b border-glass-border"
      )}
    >
      <nav className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-4 group">
            <motion.div
              className="relative w-16 h-16"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <motion.div
                className="absolute -inset-2 rounded-full bg-gradient-to-r from-primary/30 via-secondary/30 to-primary/30 blur-lg"
                animate={{ opacity: [0.2, 0.5, 0.2], scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="relative w-full h-full drop-shadow-[0_0_12px_rgba(78,186,189,0.4)]">
                          <img
                            src="/logo.svg"
                            alt="Logo"
                            className="w-16 h-16 object-contain"
                          />
                        </div>
            </motion.div>

            <Image
              src="/text_logo.svg"
              alt="Zenitude"
              width={200}
              height={32}
              className="h-8 w-auto"
            />
          </Link>

          {/* Center Navigation */}
<nav className="hidden lg:flex items-center gap-10">
  {navLinks.map((link) => (
    <Link
      key={link.name}
      href={link.href}
      className="text-foreground-muted hover:text-foreground font-medium transition"
    >
      {link.name}
    </Link>
  ))}
</nav>

{/* Right Side: Products + CTA */}
<div className="hidden md:flex items-center gap-6">
  <span className="w-px h-6 bg-glass-border" />

  {/* VizeEST */}
  <Link href="/vizeest" className="flex flex-col items-center gap-1 group">
    <Image
      src="/logo-white.svg"
      alt="VizeEST"
      width={120}
      height={40}
      className="h-7 w-auto opacity-80 group-hover:opacity-100 transition"
    />
    <span className="text-xs text-foreground-muted">VizeEst</span>
  </Link>

  {/* VizeOne */}
  <Link href="/vizeone" className="flex flex-col items-center gap-1 group">
    <Image
      src="/logovizeone.svg"
      alt="VizeOne"
      width={120}
      height={40}
      className="h-7 w-auto opacity-80 group-hover:opacity-100 transition"
    />
    <span className="text-xs text-foreground-muted">VizeOne</span>
  </Link>

  <Button
    variant="outline"
    size="sm"
    onClick={() => setIsTalkModalOpen(true)}
  >
    Talk to Us
  </Button>
</div>


          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 right-0 bg-background-secondary border-b border-glass-border p-4"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-foreground-muted hover:text-foreground font-medium py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}


              {/* Mobile Products */}
<div className="flex justify-center gap-10 pt-4 border-t border-glass-border">
  <div className="flex flex-col items-center gap-2">
    <Image
      src="/logo-white.svg"
      alt="Vizeest"
      width={300}
      height={60}
      className="h-12 w-auto"
    />
    <span className="text-sm font-medium">Vizeest</span>
  </div>

  <div className="flex flex-col items-center gap-2">
    <Image
      src="/logovizeone.svg"
      alt="Vizeone"
      width={200}
      height={40}
      className="h-10 w-auto"
    />
    <span className="text-sm font-medium">Vizeone</span>
  </div>
</div>


              <Button
                size="sm"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsTalkModalOpen(true);
                }}
              >
                Talk to Us
              </Button>
            </div>
          </motion.div>
        )}
      </nav>

      <TalkToUsModal isOpen={isTalkModalOpen} onClose={() => setIsTalkModalOpen(false)} />
    </motion.header>
  );
}

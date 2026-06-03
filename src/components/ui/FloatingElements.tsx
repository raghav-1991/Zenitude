"use client";

import { motion } from "framer-motion";

interface FloatingIconProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
}

export function FloatingIcon({
  children,
  delay = 0,
  duration = 6,
  x = 0,
  y = 20,
  className = "",
}: FloatingIconProps) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{
        opacity: [0.4, 0.7, 0.4],
        scale: [1, 1.1, 1],
        y: [0, -y, 0],
        x: [0, x, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}

// Geometric floating shapes for enterprise feel
export function GeometricShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Hexagon */}
      <FloatingIcon
        delay={0}
        duration={8}
        y={30}
        x={15}
        className="top-[15%] left-[10%]"
      >
        <svg
          width="60"
          height="60"
          viewBox="0 0 60 60"
          fill="none"
          className="text-primary/20"
        >
          <path
            d="M30 5L52.5 17.5V42.5L30 55L7.5 42.5V17.5L30 5Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </FloatingIcon>

      {/* Circuit node */}
      <FloatingIcon
        delay={1}
        duration={7}
        y={25}
        x={-10}
        className="top-[25%] right-[15%]"
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          className="text-vizeone/30"
        >
          <circle cx="20" cy="20" r="8" stroke="currentColor" strokeWidth="1.5" />
          <line x1="20" y1="0" x2="20" y2="12" stroke="currentColor" strokeWidth="1" />
          <line x1="20" y1="28" x2="20" y2="40" stroke="currentColor" strokeWidth="1" />
          <line x1="0" y1="20" x2="12" y2="20" stroke="currentColor" strokeWidth="1" />
          <line x1="28" y1="20" x2="40" y2="20" stroke="currentColor" strokeWidth="1" />
        </svg>
      </FloatingIcon>

      {/* Diamond */}
      <FloatingIcon
        delay={2}
        duration={9}
        y={20}
        x={20}
        className="bottom-[30%] left-[8%]"
      >
        <svg
          width="50"
          height="50"
          viewBox="0 0 50 50"
          fill="none"
          className="text-secondary/20"
        >
          <path
            d="M25 5L45 25L25 45L5 25L25 5Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </FloatingIcon>

      {/* Triangle */}
      <FloatingIcon
        delay={0.5}
        duration={10}
        y={35}
        x={-15}
        className="top-[40%] right-[8%]"
      >
        <svg
          width="45"
          height="45"
          viewBox="0 0 45 45"
          fill="none"
          className="text-primary/15"
        >
          <path
            d="M22.5 5L42 40H3L22.5 5Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </FloatingIcon>

      {/* Data blocks */}
      <FloatingIcon
        delay={1.5}
        duration={8}
        y={15}
        x={10}
        className="bottom-[20%] right-[20%]"
      >
        <svg
          width="35"
          height="35"
          viewBox="0 0 35 35"
          fill="none"
          className="text-vizeest/25"
        >
          <rect x="2" y="2" width="12" height="12" stroke="currentColor" strokeWidth="1" />
          <rect x="21" y="2" width="12" height="12" stroke="currentColor" strokeWidth="1" />
          <rect x="2" y="21" width="12" height="12" stroke="currentColor" strokeWidth="1" />
          <rect x="21" y="21" width="12" height="12" stroke="currentColor" strokeWidth="1" />
        </svg>
      </FloatingIcon>

      {/* Gear/Cog */}
      <FloatingIcon
        delay={3}
        duration={12}
        y={25}
        x={5}
        className="top-[60%] left-[15%]"
      >
        <motion.svg
          width="55"
          height="55"
          viewBox="0 0 55 55"
          fill="none"
          className="text-primary/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <path
            d="M27.5 18a9.5 9.5 0 100 19 9.5 9.5 0 000-19zm0 15a5.5 5.5 0 110-11 5.5 5.5 0 010 11z"
            fill="currentColor"
          />
          <path
            d="M45 27.5c0-1.4-.1-2.7-.3-4h5.8l-1.2-4.5-5.5 1.5a17.3 17.3 0 00-2.8-4.8l3.5-4.7-3.5-3-4.2 4a17.5 17.5 0 00-5.3-2.2V4h-4.5v5.7c-2-.3-4-.2-6 .3l-2-5.5-4.3 1.5 1.8 5.3A17.3 17.3 0 0012 16l-4.5-3.5-3 3.5 4 4a17.5 17.5 0 00-2.5 6H0v4.5h6c0 2 .4 4 1 5.8l-5 2.2 1.7 4.2 5-2.2a17.3 17.3 0 004 4.3l-2.5 5 3.8 2.2 2.8-4.8c1.8.7 3.7 1 5.7 1.2V55h4.5v-7c2-.2 3.8-.7 5.5-1.5l3 5 3.8-2.2-3-5a17.3 17.3 0 003.7-4.3l5.5 2 1.5-4.3-5.3-2c.5-1.7.8-3.5.8-5.2h6V27.5H45z"
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
          />
        </motion.svg>
      </FloatingIcon>

      {/* Neural network node cluster */}
      <FloatingIcon
        delay={2.5}
        duration={7}
        y={20}
        x={-8}
        className="bottom-[40%] right-[5%]"
      >
        <svg
          width="70"
          height="50"
          viewBox="0 0 70 50"
          fill="none"
          className="text-vizeone/20"
        >
          <circle cx="10" cy="25" r="4" fill="currentColor" />
          <circle cx="35" cy="10" r="4" fill="currentColor" />
          <circle cx="35" cy="40" r="4" fill="currentColor" />
          <circle cx="60" cy="25" r="4" fill="currentColor" />
          <line x1="14" y1="25" x2="31" y2="12" stroke="currentColor" strokeWidth="1" />
          <line x1="14" y1="25" x2="31" y2="38" stroke="currentColor" strokeWidth="1" />
          <line x1="39" y1="12" x2="56" y2="25" stroke="currentColor" strokeWidth="1" />
          <line x1="39" y1="38" x2="56" y2="25" stroke="currentColor" strokeWidth="1" />
        </svg>
      </FloatingIcon>
    </div>
  );
}

// Animated gradient orbs
export function GradientOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Primary orb */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(78, 186, 189, 0.15) 0%, transparent 70%)",
          top: "-200px",
          left: "-100px",
        }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Secondary orb */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(44, 113, 129, 0.12) 0%, transparent 70%)",
          bottom: "-150px",
          right: "-100px",
        }}
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -40, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      {/* Accent orb */}
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(78, 186, 189, 0.1) 0%, transparent 70%)",
          top: "40%",
          left: "50%",
          transform: "translateX(-50%)",
        }}
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
    </div>
  );
}

// Scanning line effect
export function ScanLines() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        initial={{ top: "0%" }}
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent"
        initial={{ top: "100%" }}
        animate={{ top: ["100%", "0%", "100%"] }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
          delay: 4,
        }}
      />
    </div>
  );
}

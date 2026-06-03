"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useCallback } from "react";

// Premium Mesh Gradient - Modern enterprise aesthetic
export function MeshGradient() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Primary gradient blob - top left */}
      <motion.div
        className="absolute -top-[40%] -left-[20%] w-[70%] h-[70%] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(78, 186, 189, 0.12) 0%, rgba(78, 186, 189, 0.03) 40%, transparent 70%)",
          filter: "blur(80px)",
        }}
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Secondary gradient blob - bottom right */}
      <motion.div
        className="absolute -bottom-[30%] -right-[20%] w-[60%] h-[60%] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(44, 113, 129, 0.1) 0%, rgba(44, 113, 129, 0.02) 40%, transparent 70%)",
          filter: "blur(80px)",
        }}
        animate={{
          x: [0, -80, 0],
          y: [0, -60, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      {/* Accent gradient - center */}
      <motion.div
        className="absolute top-[20%] left-[30%] w-[50%] h-[50%] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(78, 186, 189, 0.06) 0%, transparent 60%)",
          filter: "blur(60px)",
        }}
        animate={{
          opacity: [0.2, 0.35, 0.2],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Subtle purple accent for depth */}
      <motion.div
        className="absolute top-[50%] right-[10%] w-[30%] h-[30%] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(100, 150, 180, 0.04) 0%, transparent 60%)",
          filter: "blur(50px)",
        }}
        animate={{
          x: [0, -40, 0],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
      />
    </div>
  );
}

// AI Neural Network Canvas - Brain-like neural connections
interface NeuralNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  layer: number;
  pulsePhase: number;
  connections: number[];
}

export function NeuralNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodesRef = useRef<NeuralNode[]>([]);
  const animationRef = useRef<number | undefined>(undefined);
  const timeRef = useRef(0);

  const initNodes = useCallback((width: number, height: number) => {
    const nodes: NeuralNode[] = [];
    const layers = 5;
    const nodesPerLayer = 8;

    for (let layer = 0; layer < layers; layer++) {
      for (let i = 0; i < nodesPerLayer; i++) {
        const layerX = (width * 0.15) + (layer * (width * 0.7) / (layers - 1));
        const layerY = (height * 0.2) + (i * (height * 0.6) / (nodesPerLayer - 1));

        nodes.push({
          x: layerX + (Math.random() - 0.5) * 40,
          y: layerY + (Math.random() - 0.5) * 30,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          size: Math.random() * 2 + 2,
          layer,
          pulsePhase: Math.random() * Math.PI * 2,
          connections: [],
        });
      }
    }

    // Create connections between layers
    nodes.forEach((node, idx) => {
      const nextLayerNodes = nodes.filter(n => n.layer === node.layer + 1);
      const connectionCount = Math.floor(Math.random() * 3) + 2;
      for (let i = 0; i < Math.min(connectionCount, nextLayerNodes.length); i++) {
        const targetIdx = nodes.indexOf(nextLayerNodes[Math.floor(Math.random() * nextLayerNodes.length)]);
        if (targetIdx !== -1 && !node.connections.includes(targetIdx)) {
          node.connections.push(targetIdx);
        }
      }
    });

    return nodes;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      nodesRef.current = initNodes(rect.width, rect.height);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const animate = () => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      timeRef.current += 0.02;

      const nodes = nodesRef.current;

      // Draw connections with data flow animation
      nodes.forEach((node) => {
        node.connections.forEach((targetIdx) => {
          const target = nodes[targetIdx];
          if (!target) return;

          const pulse = (Math.sin(timeRef.current * 2 + node.pulsePhase) + 1) / 2;

          // Draw connection line
          const gradient = ctx.createLinearGradient(node.x, node.y, target.x, target.y);
          gradient.addColorStop(0, `rgba(78, 186, 189, ${0.1 + pulse * 0.1})`);
          gradient.addColorStop(0.5, `rgba(78, 186, 189, ${0.2 + pulse * 0.15})`);
          gradient.addColorStop(1, `rgba(78, 186, 189, ${0.1 + pulse * 0.1})`);

          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(target.x, target.y);
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 1;
          ctx.stroke();

          // Draw flowing data particle
          const flowPos = ((timeRef.current * 0.5 + node.pulsePhase) % 1);
          const particleX = node.x + (target.x - node.x) * flowPos;
          const particleY = node.y + (target.y - node.y) * flowPos;

          ctx.beginPath();
          ctx.arc(particleX, particleY, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(78, 186, 189, ${0.6 + pulse * 0.4})`;
          ctx.fill();
        });
      });

      // Draw nodes
      nodes.forEach((node) => {
        const pulse = (Math.sin(timeRef.current * 3 + node.pulsePhase) + 1) / 2;

        // Subtle movement
        node.x += node.vx;
        node.y += node.vy;

        // Boundary check with soft bounce
        if (node.x < 50 || node.x > rect.width - 50) node.vx *= -1;
        if (node.y < 50 || node.y > rect.height - 50) node.vy *= -1;

        // Glow
        const glow = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.size * 6);
        glow.addColorStop(0, `rgba(78, 186, 189, ${0.3 + pulse * 0.2})`);
        glow.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size * 6, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(78, 186, 189, ${0.6 + pulse * 0.4})`;
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [initNodes]);

  return (
    <motion.canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.2 }}
      transition={{ duration: 2 }}
    />
  );
}

// AI Data Streams - Vertical flowing data
export function DataStreams() {
  const streams = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: `${8 + i * 8}%`,
    delay: Math.random() * 5,
    duration: 4 + Math.random() * 4,
    height: 60 + Math.random() * 100,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-15">
      {streams.map((stream) => (
        <motion.div
          key={stream.id}
          className="absolute w-px"
          style={{
            left: stream.left,
            height: stream.height,
            background: "linear-gradient(180deg, transparent 0%, rgba(78, 186, 189, 0.6) 50%, transparent 100%)",
          }}
          initial={{ top: "-150px" }}
          animate={{ top: "110%" }}
          transition={{
            duration: stream.duration,
            repeat: Infinity,
            ease: "linear",
            delay: stream.delay,
          }}
        />
      ))}
    </div>
  );
}

// AI Pulse Rings - Emanating from center
export function AIPulseRings() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-primary/20"
          style={{
            width: 100 + i * 150,
            height: 100 + i * 150,
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.08, 0, 0.08],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeOut",
            delay: i * 1,
          }}
        />
      ))}

      {/* Central AI core */}
      <motion.div
        className="absolute w-20 h-20 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(78, 186, 189, 0.1) 0%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

// Circuit Pattern - Tech circuit board effect
export function CircuitPattern() {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-[0.015]">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            {/* Horizontal lines */}
            <path d="M0 25 H40 M60 25 H100" stroke="#4EBABD" strokeWidth="1" fill="none" />
            <path d="M0 75 H30 M70 75 H100" stroke="#4EBABD" strokeWidth="1" fill="none" />
            {/* Vertical lines */}
            <path d="M25 0 V30 M25 70 V100" stroke="#4EBABD" strokeWidth="1" fill="none" />
            <path d="M75 0 V40 M75 60 V100" stroke="#4EBABD" strokeWidth="1" fill="none" />
            {/* Nodes */}
            <circle cx="25" cy="25" r="3" fill="#4EBABD" />
            <circle cx="75" cy="25" r="2" fill="#4EBABD" />
            <circle cx="25" cy="75" r="2" fill="#4EBABD" />
            <circle cx="75" cy="75" r="3" fill="#4EBABD" />
            <circle cx="50" cy="50" r="4" fill="none" stroke="#4EBABD" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#circuit)" />
      </svg>
    </div>
  );
}

// Binary Rain - Falling 0s and 1s
export function BinaryRain() {
  const columns = 15;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.06]">
      {Array.from({ length: columns }, (_, i) => (
        <motion.div
          key={i}
          className="absolute text-[10px] font-mono text-primary/60 leading-tight"
          style={{
            left: `${5 + (i / columns) * 90}%`,
            writingMode: "vertical-rl",
          }}
          initial={{ top: "-200px" }}
          animate={{ top: "110%" }}
          transition={{
            duration: 8 + Math.random() * 8,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 8,
          }}
        >
          {Array.from({ length: 20 }, () => Math.random() > 0.5 ? "1" : "0").join("")}
        </motion.div>
      ))}
    </div>
  );
}

// ML Layer Visualization
export function MLLayers() {
  const layers = [
    { width: 60, nodes: 4 },
    { width: 80, nodes: 6 },
    { width: 100, nodes: 8 },
    { width: 80, nodes: 6 },
    { width: 60, nodes: 4 },
  ];

  return (
    <div className="absolute right-[5%] top-1/2 -translate-y-1/2 pointer-events-none opacity-[0.1] hidden lg:block">
      <div className="flex gap-8">
        {layers.map((layer, layerIdx) => (
          <div key={layerIdx} className="flex flex-col gap-3 items-center">
            {Array.from({ length: layer.nodes }, (_, nodeIdx) => (
              <motion.div
                key={nodeIdx}
                className="w-3 h-3 rounded-full bg-primary/40 border border-primary/60"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: (layerIdx * 0.2) + (nodeIdx * 0.1),
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// Floating AI Icons
export function FloatingAIElements() {
  const elements = [
    { icon: "brain", x: "15%", y: "20%", delay: 0 },
    { icon: "chip", x: "80%", y: "25%", delay: 1 },
    { icon: "network", x: "10%", y: "70%", delay: 2 },
    { icon: "data", x: "85%", y: "65%", delay: 1.5 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none">
      {elements.map((el, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: el.x, top: el.y }}
          animate={{
            y: [0, -15, 0],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: el.delay,
          }}
        >
          {el.icon === "brain" && (
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="rgba(78, 186, 189, 0.5)" strokeWidth="1">
              <path d="M12 4.5a2.5 2.5 0 0 0-4.96-.46 2.5 2.5 0 0 0-1.98 3 2.5 2.5 0 0 0 0 4.92 2.5 2.5 0 0 0 1.98 3 2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 4.96.46 2.5 2.5 0 0 0 1.98-3 2.5 2.5 0 0 0 0-4.92 2.5 2.5 0 0 0-1.98-3 2.5 2.5 0 0 0-4.96.46"/>
              <path d="M12 8v8"/>
              <path d="M8 12h8"/>
            </svg>
          )}
          {el.icon === "chip" && (
            <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="rgba(78, 186, 189, 0.5)" strokeWidth="1">
              <rect x="4" y="4" width="16" height="16" rx="2"/>
              <rect x="9" y="9" width="6" height="6"/>
              <path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/>
            </svg>
          )}
          {el.icon === "network" && (
            <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="rgba(78, 186, 189, 0.5)" strokeWidth="1">
              <circle cx="12" cy="5" r="2"/>
              <circle cx="5" cy="19" r="2"/>
              <circle cx="19" cy="19" r="2"/>
              <path d="M12 7v4M7.5 17.5 11 13M16.5 17.5 13 13"/>
              <circle cx="12" cy="12" r="2"/>
            </svg>
          )}
          {el.icon === "data" && (
            <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="rgba(78, 186, 189, 0.5)" strokeWidth="1">
              <ellipse cx="12" cy="5" rx="9" ry="3"/>
              <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/>
              <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/>
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}

// Subtle grid overlay
export function GridOverlay() {
  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-[0.01]"
      style={{
        backgroundImage: `
          linear-gradient(rgba(78, 186, 189, 1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(78, 186, 189, 1) 1px, transparent 1px)
        `,
        backgroundSize: "80px 80px",
      }}
    />
  );
}

// Dotted pattern with faded edges
export function DottedPattern() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Dotted pattern - light opacity */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(78, 186, 189, 0.15) 1px, transparent 1px)`,
          backgroundSize: "20px 20px",
        }}
      />
      {/* Radial fade overlay - fades dots at edges */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center, transparent 0%, transparent 40%, rgba(3, 7, 18, 0.5) 75%, rgba(3, 7, 18, 0.9) 100%)`,
        }}
      />
    </div>
  );
}

// Radial glow effect
export function RadialGlow() {
  return (
    <motion.div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none"
      style={{
        background: "radial-gradient(circle, rgba(78, 186, 189, 0.03) 0%, transparent 60%)",
      }}
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.15, 0.25, 0.15],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

// Complete Hero Background composition
export function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-background">
      {/* Base dark gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, rgba(3, 7, 18, 1) 0%, rgba(8, 15, 30, 1) 50%, rgba(3, 7, 18, 1) 100%)",
        }}
      />

      {/* Mesh gradient blobs */}
      <MeshGradient />

      {/* Circuit pattern background */}
      <CircuitPattern />

      {/* Grid pattern */}
      <GridOverlay />

      {/* Central radial glow */}
      <RadialGlow />

      {/* AI Pulse rings */}
      <AIPulseRings />

      {/* Neural network visualization */}
      <NeuralNetwork />

      {/* Data streams */}
      <DataStreams />

      {/* Binary rain effect */}
      <BinaryRain />

      {/* ML Layer visualization */}
      <MLLayers />

      {/* Floating AI icons */}
      <FloatingAIElements />

      {/* Noise texture overlay for premium feel */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Vignette effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 0%, transparent 40%, rgba(3, 7, 18, 0.6) 100%)",
        }}
      />

      {/* Top gradient for navbar blend */}
      <div
        className="absolute top-0 left-0 right-0 h-40 pointer-events-none"
        style={{
          background: "linear-gradient(180deg, rgba(3, 7, 18, 0.9) 0%, transparent 100%)",
        }}
      />

      {/* Bottom gradient for section blend */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(0deg, rgba(3, 7, 18, 0.8) 0%, transparent 100%)",
        }}
      />
    </div>
  );
}

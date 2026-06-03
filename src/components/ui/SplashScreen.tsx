"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

// Animated concentric rings
function PulseRings() {
    const rings = [
        { delay: 0, scale: 1.5, opacity: 0.3 },
        { delay: 0.3, scale: 2, opacity: 0.2 },
        { delay: 0.6, scale: 2.5, opacity: 0.15 },
        { delay: 0.9, scale: 3, opacity: 0.1 },
    ];

    return (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {rings.map((ring, i) => (
                <motion.div
                    key={i}
                    className="absolute w-48 h-48 rounded-full border border-primary/30"
                    initial={{ scale: 1, opacity: 0 }}
                    animate={{
                        scale: [1, ring.scale],
                        opacity: [ring.opacity, 0],
                    }}
                    transition={{
                        duration: 2,
                        delay: ring.delay,
                        repeat: Infinity,
                        ease: "easeOut" as const,
                    }}
                />
            ))}
        </div>
    );
}

// Orbiting particles around the logo
function OrbitingParticles() {
    const particles = [
        { id: 0, radius: 120, duration: 8, size: 4, delay: 0 },
        { id: 1, radius: 120, duration: 8, size: 3, delay: 2 },
        { id: 2, radius: 160, duration: 12, size: 5, delay: 1 },
        { id: 3, radius: 160, duration: 12, size: 4, delay: 4 },
        { id: 4, radius: 200, duration: 16, size: 6, delay: 0.5 },
        { id: 5, radius: 200, duration: 16, size: 4, delay: 8 },
    ];

    return (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute"
                    style={{
                        width: p.radius * 2,
                        height: p.radius * 2,
                    }}
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        ease: "linear" as const,
                        delay: p.delay,
                    }}
                >
                    <motion.div
                        className="absolute top-0 left-1/2 -translate-x-1/2 rounded-full bg-primary"
                        style={{
                            width: p.size,
                            height: p.size,
                            boxShadow: `0 0 ${p.size * 3}px ${p.size}px rgba(78, 186, 189, 0.5)`,
                        }}
                        animate={{
                            opacity: [0.4, 1, 0.4],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut" as const,
                        }}
                    />
                </motion.div>
            ))}
        </div>
    );
}

// Data streams flowing into center
function DataStreams() {
    const streams = [
        { id: 0, angle: 0, length: 150 },
        { id: 1, angle: 45, length: 180 },
        { id: 2, angle: 90, length: 160 },
        { id: 3, angle: 135, length: 140 },
        { id: 4, angle: 180, length: 170 },
        { id: 5, angle: 225, length: 150 },
        { id: 6, angle: 270, length: 180 },
        { id: 7, angle: 315, length: 160 },
    ];

    return (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {streams.map((stream) => (
                <motion.div
                    key={stream.id}
                    className="absolute w-px origin-bottom"
                    style={{
                        height: stream.length,
                        transform: `rotate(${stream.angle}deg)`,
                        background: `linear-gradient(to top, rgba(78, 186, 189, 0.8), transparent)`,
                    }}
                    initial={{ scaleY: 0, opacity: 0 }}
                    animate={{ scaleY: [0, 1, 0], opacity: [0, 0.6, 0] }}
                    transition={{
                        duration: 1.5,
                        delay: stream.id * 0.15,
                        repeat: Infinity,
                        repeatDelay: 1,
                        ease: "easeInOut" as const,
                    }}
                />
            ))}
        </div>
    );
}

// Hexagonal grid background
function HexGrid() {
    return (
        <div className="absolute inset-0 overflow-hidden opacity-10">
            <svg className="absolute inset-0 w-full h-full">
                <defs>
                    <pattern
                        id="hexagons"
                        width="50"
                        height="43.4"
                        patternUnits="userSpaceOnUse"
                        patternTransform="scale(2)"
                    >
                        <polygon
                            points="24.8,22 37.3,29.2 37.3,43.4 24.8,50.6 12.3,43.4 12.3,29.2"
                            fill="none"
                            stroke="rgba(78, 186, 189, 0.5)"
                            strokeWidth="0.5"
                        />
                    </pattern>
                </defs>
                <motion.rect
                    width="100%"
                    height="100%"
                    fill="url(#hexagons)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 2 }}
                />
            </svg>
        </div>
    );
}

// Central glow effect
function CentralGlow() {
    return (
        <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
        >
            <motion.div
                className="absolute w-64 h-64 rounded-full"
                style={{
                    background: "radial-gradient(circle, rgba(78, 186, 189, 0.4) 0%, rgba(78, 186, 189, 0.1) 40%, transparent 70%)",
                }}
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut" as const,
                }}
            />
        </motion.div>
    );
}

// Animated logo with draw effect
function SplashLogo() {
    const drawVariants = {
        hidden: {
            pathLength: 0,
            strokeOpacity: 0,
            strokeWidth: 2.5,
        },
        visible: (i: number) => ({
            pathLength: 1,
            strokeOpacity: [0, 1, 1, 0.3],
            strokeWidth: [2.5, 2.5, 2.5, 1],
            transition: {
                pathLength: {
                    delay: 0.5 + i * 0.08,
                    duration: 0.8,
                    ease: "easeInOut" as const,
                },
                strokeOpacity: {
                    delay: 0.5 + i * 0.08,
                    duration: 1,
                    times: [0, 0.2, 0.7, 1],
                    ease: "easeInOut" as const,
                },
                strokeWidth: {
                    delay: 0.5 + i * 0.08,
                    duration: 1,
                    times: [0, 0.2, 0.7, 1],
                    ease: "easeInOut" as const,
                },
            },
        }),
    };

    const fillVariants = {
        hidden: {
            opacity: 0,
            scale: 0.95,
        },
        visible: (i: number) => ({
            opacity: 1,
            scale: 1,
            transition: {
                delay: 0.8 + i * 0.08,
                duration: 0.4,
                ease: "easeOut" as const,
            },
        }),
    };

    const glowVariants = {
        hidden: { filter: "drop-shadow(0 0 0px rgba(78, 186, 189, 0))" },
        visible: {
            filter: [
                "drop-shadow(0 0 10px rgba(78, 186, 189, 0.5))",
                "drop-shadow(0 0 30px rgba(78, 186, 189, 0.8))",
                "drop-shadow(0 0 15px rgba(78, 186, 189, 0.6))",
            ],
            transition: {
                delay: 1.8,
                duration: 1.5,
                times: [0, 0.5, 1],
                ease: "easeInOut" as const,
            },
        },
    };

    return (
        <motion.svg
            viewBox="0 0 252.05 246.2"
            className="w-40 h-40 md:w-56 md:h-56"
            initial="hidden"
            animate="visible"
            variants={glowVariants}
        >
            {/* Head */}
            <motion.path
                d="M127.31,8.99c-22.72-.17-45.64,10.51-45.64,28.33v50.35c0,12.49,10.13,22.62,22.62,22.62h43.32c12.49,0,22.62-10.13,22.62-22.62v-50.35c0-17.54-21.39-28.17-42.92-28.33ZM162.3,87.67c0,8.11-6.59,14.7-14.7,14.7h-43.32c-8.11,0-14.7-6.59-14.7-14.7v-50.35c0-6.69,5.51-11.27,10.13-13.93,7.15-4.12,17.01-6.48,27.05-6.48h.48c16.86.13,35.06,7.97,35.06,20.41v50.35Z"
                stroke="#4fbbbe"
                strokeWidth="2.5"
                fill="transparent"
                variants={drawVariants}
                custom={0}
            />
            <motion.path
                d="M127.31,8.99c-22.72-.17-45.64,10.51-45.64,28.33v50.35c0,12.49,10.13,22.62,22.62,22.62h43.32c12.49,0,22.62-10.13,22.62-22.62v-50.35c0-17.54-21.39-28.17-42.92-28.33ZM162.3,87.67c0,8.11-6.59,14.7-14.7,14.7h-43.32c-8.11,0-14.7-6.59-14.7-14.7v-50.35c0-6.69,5.51-11.27,10.13-13.93,7.15-4.12,17.01-6.48,27.05-6.48h.48c16.86.13,35.06,7.97,35.06,20.41v50.35Z"
                fill="#4fbbbe"
                variants={fillVariants}
                custom={0}
            />

            {/* Aura */}
            <motion.path
                d="M139.43,16.07c-2.54,4.86-7.63,8.17-13.49,8.17s-10.94-3.32-13.48-8.17h-8.28c2.97,9.18,11.59,15.83,21.76,15.83s18.79-6.64,21.76-15.83h-8.27Z"
                stroke="#4fbbbe"
                strokeWidth="2.5"
                fill="transparent"
                variants={drawVariants}
                custom={1}
            />
            <motion.path
                d="M139.43,16.07c-2.54,4.86-7.63,8.17-13.49,8.17s-10.94-3.32-13.48-8.17h-8.28c2.97,9.18,11.59,15.83,21.76,15.83s18.79-6.64,21.76-15.83h-8.27Z"
                fill="#4fbbbe"
                variants={fillVariants}
                custom={1}
            />

            {/* Eyes */}
            <motion.path
                d="M156.8,64.11c-.79,0-1.51.44-1.87,1.14-1.32,2.56-3.99,4.31-7.07,4.31s-5.74-1.75-7.07-4.31c-.36-.7-1.08-1.14-1.87-1.14h0c-1.58,0-2.61,1.68-1.88,3.08,2.03,3.91,6.11,6.58,10.82,6.58s8.79-2.67,10.82-6.58c.73-1.4-.3-3.08-1.88-3.08h0Z"
                stroke="#4fbbbe"
                strokeWidth="2"
                fill="transparent"
                variants={drawVariants}
                custom={2}
            />
            <motion.path
                d="M156.8,64.11c-.79,0-1.51.44-1.87,1.14-1.32,2.56-3.99,4.31-7.07,4.31s-5.74-1.75-7.07-4.31c-.36-.7-1.08-1.14-1.87-1.14h0c-1.58,0-2.61,1.68-1.88,3.08,2.03,3.91,6.11,6.58,10.82,6.58s8.79-2.67,10.82-6.58c.73-1.4-.3-3.08-1.88-3.08h0Z"
                fill="#4fbbbe"
                variants={fillVariants}
                custom={2}
            />

            <motion.path
                d="M113.79,64.11c-.79,0-1.51.44-1.87,1.14-1.32,2.56-3.99,4.31-7.07,4.31s-5.74-1.75-7.07-4.31c-.36-.7-1.08-1.14-1.87-1.14h0c-1.58,0-2.61,1.68-1.88,3.08,2.03,3.91,6.11,6.58,10.82,6.58s8.79-2.67,10.82-6.58c.73-1.4-.3-3.08-1.88-3.08h0Z"
                stroke="#4fbbbe"
                strokeWidth="2"
                fill="transparent"
                variants={drawVariants}
                custom={2}
            />
            <motion.path
                d="M113.79,64.11c-.79,0-1.51.44-1.87,1.14-1.32,2.56-3.99,4.31-7.07,4.31s-5.74-1.75-7.07-4.31c-.36-.7-1.08-1.14-1.87-1.14h0c-1.58,0-2.61,1.68-1.88,3.08,2.03,3.91,6.11,6.58,10.82,6.58s8.79-2.67,10.82-6.58c.73-1.4-.3-3.08-1.88-3.08h0Z"
                fill="#4fbbbe"
                variants={fillVariants}
                custom={2}
            />

            {/* Lip */}
            <motion.path
                d="M140.34,82.27c-.6,0-1.17.24-1.58.69-3.12,3.41-7.6,5.55-12.58,5.55s-9.47-2.14-12.58-5.55c-.4-.44-.98-.69-1.58-.69h0c-1.87,0-2.87,2.23-1.61,3.61,3.91,4.27,9.52,6.95,15.77,6.95s11.86-2.68,15.77-6.95c1.26-1.38.26-3.61-1.61-3.61h0Z"
                stroke="#4fbbbe"
                strokeWidth="2"
                fill="transparent"
                variants={drawVariants}
                custom={3}
            />
            <motion.path
                d="M140.34,82.27c-.6,0-1.17.24-1.58.69-3.12,3.41-7.6,5.55-12.58,5.55s-9.47-2.14-12.58-5.55c-.4-.44-.98-.69-1.58-.69h0c-1.87,0-2.87,2.23-1.61,3.61,3.91,4.27,9.52,6.95,15.77,6.95s11.86-2.68,15.77-6.95c1.26-1.38.26-3.61-1.61-3.61h0Z"
                fill="#4fbbbe"
                variants={fillVariants}
                custom={3}
            />

            {/* Neck connectors */}
            <motion.rect x="109.79" y="109.78" width="7.92" height="13.3" stroke="#4fbbbe" strokeWidth="2" fill="transparent" variants={drawVariants} custom={4} />
            <motion.rect x="109.79" y="109.78" width="7.92" height="13.3" fill="#4fbbbe" variants={fillVariants} custom={4} />
            <motion.rect x="134.47" y="109.78" width="7.92" height="13.3" stroke="#4fbbbe" strokeWidth="2" fill="transparent" variants={drawVariants} custom={4} />
            <motion.rect x="134.47" y="109.78" width="7.92" height="13.3" fill="#4fbbbe" variants={fillVariants} custom={4} />

            {/* Chest */}
            <motion.path
                d="M152.75,120.67h-53.46c-2.88,0-5.22,2.34-5.22,5.22v48.23c0,2.88,2.34,5.22,5.22,5.22h53.46c2.88,0,5.22-2.34,5.22-5.22v-48.23c0-2.88-2.34-5.22-5.22-5.22ZM150.37,172.36h-48.7v-44.71h48.7v44.71Z"
                stroke="#4fbbbe"
                strokeWidth="2.5"
                fill="transparent"
                variants={drawVariants}
                custom={5}
            />
            <motion.path
                d="M152.75,120.67h-53.46c-2.88,0-5.22,2.34-5.22,5.22v48.23c0,2.88,2.34,5.22,5.22,5.22h53.46c2.88,0,5.22-2.34,5.22-5.22v-48.23c0-2.88-2.34-5.22-5.22-5.22ZM150.37,172.36h-48.7v-44.71h48.7v44.71Z"
                fill="#4fbbbe"
                variants={fillVariants}
                custom={5}
            />

            {/* Spine */}
            <motion.rect x="121.62" y="177.52" width="7.92" height="13.3" stroke="#4fbbbe" strokeWidth="2" fill="transparent" variants={drawVariants} custom={6} />
            <motion.rect x="121.62" y="177.52" width="7.92" height="13.3" fill="#4fbbbe" variants={fillVariants} custom={6} />

            {/* Chest details */}
            <motion.path d="M126.98,159.73l-6.13,4.98h20.43v-4.98h-14.3Z" fill="#4fbbbe" variants={fillVariants} custom={5} />
            <motion.path d="M131.34,137.13h-20.25v4.96h14.15l6.11-4.96Z" fill="#4fbbbe" variants={fillVariants} custom={5} />
            <motion.circle cx="125.8" cy="151.14" r="2.55" fill="#4fbbbe" variants={fillVariants} custom={5} />

            {/* Ear pieces */}
            <motion.path
                d="M170.54,44.48h-7.78v39.03h7.78c7.67,0,13.9-6.22,13.9-13.9v-11.23c0-7.67-6.22-13.9-13.9-13.9ZM176.81,71.39c0,2.74-2.22,4.97-4.97,4.97h-1.63v-23.88h1.63c2.74,0,4.97,2.22,4.97,4.97v13.94Z"
                stroke="#4fbbbe"
                strokeWidth="2"
                fill="transparent"
                variants={drawVariants}
                custom={3}
            />
            <motion.path
                d="M170.54,44.48h-7.78v39.03h7.78c7.67,0,13.9-6.22,13.9-13.9v-11.23c0-7.67-6.22-13.9-13.9-13.9ZM176.81,71.39c0,2.74-2.22,4.97-4.97,4.97h-1.63v-23.88h1.63c2.74,0,4.97,2.22,4.97,4.97v13.94Z"
                fill="#4fbbbe"
                variants={fillVariants}
                custom={3}
            />
            <motion.path
                d="M67.87,58.38v11.23c0,7.67,6.22,13.9,13.9,13.9h7.78s0-39.03,0-39.03h-7.78c-7.67,0-13.9,6.22-13.9,13.9ZM75.5,57.45c0-2.74,2.22-4.97,4.97-4.97h1.63v23.88h-1.63c-2.74,0-4.97-2.22-4.97-4.97v-13.94Z"
                stroke="#4fbbbe"
                strokeWidth="2"
                fill="transparent"
                variants={drawVariants}
                custom={3}
            />
            <motion.path
                d="M67.87,58.38v11.23c0,7.67,6.22,13.9,13.9,13.9h7.78s0-39.03,0-39.03h-7.78c-7.67,0-13.9,6.22-13.9,13.9ZM75.5,57.45c0-2.74,2.22-4.97,4.97-4.97h1.63v23.88h-1.63c-2.74,0-4.97-2.22-4.97-4.97v-13.94Z"
                fill="#4fbbbe"
                variants={fillVariants}
                custom={3}
            />

            {/* Base */}
            <motion.path
                d="M114.19,212.82c-.35-1.16-.54-2.38-.54-3.65,0-6.92,5.63-12.55,12.55-12.55s12.55,5.63,12.55,12.55c0,1.27-.19,2.5-.54,3.65h7.4c.22-1.18.34-2.41.34-3.65,0-10.91-8.84-19.75-19.75-19.75s-19.75,8.84-19.75,19.75c0,1.25.12,2.47.34,3.65h7.4Z"
                stroke="#4fbbbe"
                strokeWidth="2"
                fill="transparent"
                variants={drawVariants}
                custom={7}
            />
            <motion.path
                d="M114.19,212.82c-.35-1.16-.54-2.38-.54-3.65,0-6.92,5.63-12.55,12.55-12.55s12.55,5.63,12.55,12.55c0,1.27-.19,2.5-.54,3.65h7.4c.22-1.18.34-2.41.34-3.65,0-10.91-8.84-19.75-19.75-19.75s-19.75,8.84-19.75,19.75c0,1.25.12,2.47.34,3.65h7.4Z"
                fill="#4fbbbe"
                variants={fillVariants}
                custom={7}
            />

            {/* Hands */}
            <motion.path
                d="M238.22,175.92c-1.3-.03-2.49-.76-3.11-1.91l-5.62-10.42c-2.97-5.5-10.99-5.1-13.4.67l-3.99,8.9-21.34-16.87c-3.57-2.81-6.69-6.14-9.26-9.88l-7.81-11.38c-3.7-5.39-11.08-6.76-16.47-3.06l-1.69,1.16c-5.39,3.7-6.76,11.08-3.06,16.47l12.34,17.98c.99,1.44,2.13,2.78,3.4,3.99l1.12,1.07c4.31,4.11,9.29,7.47,14.73,9.91l12.84,5.78,17.57,7.62c.67.29,1.37.5,2.09.63l1.6.28c7.51.76,16.29-3.41,20.01-8.71,3.72-5.3,8.37-12.34.07-12.24ZM168,159.37c-3.31-5.57-15.81-16.93-6.85-20.88,1.26-.56,2.72-.62,3.97-.04,5.06,2.32,8.5,11.34,11.58,14.34-4.23.56-6.98,2.7-8.71,6.59ZM221.6,189.34c-1.92.14-3.89-.26-5.98-1.19-12.37-6.28-26.74-10.37-38.51-17.65-2.12-1.31-3.22-3.85-2.53-6.24.32-1.11.93-2.15,1.75-2.98,2.01-2.04,5.23-2.27,7.65-.73,8.31,5.28,15.61,12.01,23.29,18.04.32.25.56.6.65,1,.47,2.05-.22,4.42,2.3,5.44.11.04.23.08.35.1,3.81.75,7.28.68,10.79.56,2.37-.08,2.61,3.49.25,3.66ZM217.52,178.05l5.32-10.95,5.28,10.95h-10.6Z"
                fill="#4fbbbe"
                variants={fillVariants}
                custom={8}
            />
            <motion.path
                d="M13.91,188.16c3.72,5.3,12.49,9.46,20.01,8.71l1.6-.28c.72-.13,1.42-.34,2.09-.63l17.57-7.62,12.84-5.78c5.43-2.45,10.41-5.8,14.73-9.91l1.12-1.07c1.27-1.21,2.41-2.55,3.4-3.99l12.34-17.98c3.7-5.39,2.33-12.77-3.06-16.47l-1.69-1.16c-5.39-3.7-12.77-2.33-16.47,3.06l-7.81,11.38c-2.57,3.74-5.69,7.08-9.26,9.88l-21.34,16.87-3.99-8.9c-2.4-5.77-10.43-6.17-13.4-.67l-5.62,10.42c-.62,1.15-1.81,1.88-3.11,1.91-8.3-.1-3.64,6.94.07,12.24ZM75.35,152.79c3.08-3,6.52-12.02,11.58-14.34,1.25-.57,2.71-.51,3.97.04,8.97,3.95-3.53,15.32-6.85,20.88-1.73-3.88-4.48-6.03-8.71-6.59ZM30.7,185.68c3.51.12,6.99.18,10.79-.56.12-.02.24-.06.35-.1,2.51-1.02,1.83-3.39,2.3-5.44.09-.4.33-.75.65-1,7.68-6.03,14.98-12.76,23.29-18.04,2.42-1.54,5.63-1.31,7.65.73.82.83,1.44,1.87,1.75,2.98.68,2.4-.42,4.93-2.53,6.24-11.76,7.28-26.14,11.37-38.51,17.65-2.09.93-4.06,1.33-5.98,1.19-2.36-.17-2.12-3.74.25-3.66ZM23.93,178.05l5.28-10.95,5.32,10.95h-10.6Z"
                fill="#4fbbbe"
                variants={fillVariants}
                custom={8}
            />

            {/* Legs */}
            <motion.path
                d="M45.61,214.99l43.26,14.19c1.16.38,2.43.28,3.52-.29l1.61-.84c1.4-.6,3.03-.25,4.05.87l1.72,1.88,26.26,6.39v-18.32s-21.89-13.28-21.89-13.28c-2.05-1.32-4.27-2.37-6.59-3.12l-43.15-14.59c-7.01-2.28-14.67,1.94-17.1,9.42h0c-2.43,7.48,1.28,15.39,8.3,17.67ZM95.28,223.45l4.12-13.48,3.01,2.07-3.19,11.34-3.94.07ZM105.52,224.62l2.3-8.06,10.9,5.82c2.18,1.17,3.57,3.43,3.61,5.9l.02,1.39-16.84-5.05ZM44.16,199.55c.97-2.98,3.58-5.06,6.36-5.06.57,0,1.13.09,1.67.27l40.07,13.02-4.35,13.39-40.07-13.02c-3.22-1.05-4.87-4.91-3.67-8.6Z"
                fill="#4fbbbe"
                variants={fillVariants}
                custom={9}
            />
            <motion.path
                d="M214.74,197.32h0c-2.43-7.48-10.09-11.7-17.1-9.42l-43.15,14.59c-2.32.75-4.53,1.8-6.59,3.12l-21.89,13.28v18.32l26.26-6.39,1.72-1.88c1.03-1.13,2.65-1.48,4.05-.87l1.61.84c1.09.57,2.36.67,3.52.29l43.26-14.19c7.01-2.28,10.73-10.19,8.3-17.67ZM152.83,223.38l-3.19-11.34,3.01-2.07,4.12,13.48-3.94-.07ZM129.7,229.67l.02-1.39c.04-2.48,1.42-4.74,3.61-5.9l10.9-5.82,2.3,8.06-16.84,5.05ZM204.22,208.14l-40.07,13.02-4.35-13.39,40.07-13.02c.54-.18,1.1-.27,1.67-.27,2.77,0,5.39,2.08,6.36,5.06,1.2,3.69-.45,7.55-3.67,8.6Z"
                fill="#4fbbbe"
                variants={fillVariants}
                custom={9}
            />
        </motion.svg>
    );
}

// Animated company name
function CompanyName() {
    const letters = "ZENITUDE".split("");

    return (
        <motion.div
            className="mt-8 flex items-center justify-center gap-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.5 }}
        >
            {letters.map((letter, i) => (
                <motion.span
                    key={i}
                    className="text-3xl md:text-4xl font-bold text-primary tracking-wider"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        delay: 2.1 + i * 0.08,
                        duration: 0.4,
                        ease: "easeOut" as const,
                    }}
                    style={{
                        textShadow: "0 0 20px rgba(78, 186, 189, 0.5)",
                    }}
                >
                    {letter}
                </motion.span>
            ))}
        </motion.div>
    );
}

// Tagline
function Tagline() {
    return (
        <motion.p
            className="mt-4 text-foreground-muted text-sm md:text-base tracking-widest uppercase"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.8, duration: 0.5 }}
        >
            AI-Powered Field & Estimation Intelligence
        </motion.p>
    );
}

// Loading progress bar
function LoadingProgress({ onComplete }: { onComplete: () => void }) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const duration = 3500;
        const interval = 50;
        const increment = 100 / (duration / interval);

        const timer = setInterval(() => {
            setProgress((prev) => {
                const next = prev + increment;
                if (next >= 100) {
                    clearInterval(timer);
                    setTimeout(onComplete, 500);
                    return 100;
                }
                return next;
            });
        }, interval);

        return () => clearInterval(timer);
    }, [onComplete]);

    return (
        <motion.div
            className="absolute bottom-20 left-1/2 -translate-x-1/2 w-64"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
        >
            <div className="h-0.5 bg-background-tertiary rounded-full overflow-hidden">
                <motion.div
                    className="h-full bg-gradient-to-r from-primary via-primary-light to-primary rounded-full"
                    style={{ width: `${progress}%` }}
                    transition={{ duration: 0.1 }}
                />
            </div>
            <motion.p
                className="text-xs text-foreground-muted text-center mt-2 tracking-wider"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
            >
                Initializing AI Systems...
            </motion.p>
        </motion.div>
    );
}

export function SplashScreen() {
    const [isVisible, setIsVisible] = useState(true);
    const [isAnimating, setIsAnimating] = useState(true);

    const handleComplete = () => {
        setIsAnimating(false);
    };

    useEffect(() => {
        if (!isAnimating) {
            const timer = setTimeout(() => {
                setIsVisible(false);
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [isAnimating]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
                    initial={{ opacity: 1 }}
                    exit={{
                        opacity: 0,
                        scale: 1.1,
                        filter: "blur(10px)",
                    }}
                    transition={{ duration: 0.8, ease: "easeInOut" as const }}
                >
                    {/* Background effects */}
                    <HexGrid />
                    <DataStreams />
                    <CentralGlow />
                    <PulseRings />
                    <OrbitingParticles />

                    {/* Main content */}
                    <div className="relative z-10 flex flex-col items-center">
                        <SplashLogo />
                        <CompanyName />
                        <Tagline />
                    </div>

                    {/* Loading bar */}
                    <LoadingProgress onComplete={handleComplete} />

                    {/* Corner decorations */}
                    <motion.div
                        className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-primary/30"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                    />
                    <motion.div
                        className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-primary/30"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                    />
                    <motion.div
                        className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-primary/30"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.7, duration: 0.5 }}
                    />
                    <motion.div
                        className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-primary/30"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                    />

                    {/* Version tag */}
                    <motion.div
                        className="absolute bottom-8 text-xs text-foreground-subtle tracking-wider"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 3 }}
                    >
                        v2.0 Enterprise
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

"use client";

import { useEffect, useRef, useState } from "react";
import heroProfile from "@/assets/images/hero_profile.jpg";

// ─── swap this with any import or URL ────────────────────────────────────────
const PROFILE_SRC: string = heroProfile.src;
const PROFILE_LABEL = "Ayush Prashant";
const PROFILE_SUBLABEL = "Full-Stack Developer";

// Tiny sparkle positions (percentage from top-left of card)
const SPARKLES = [
    { x: -8, y: 12, size: 6, delay: 0 },
    { x: 108, y: 20, size: 5, delay: 0.6 },
    { x: -6, y: 80, size: 8, delay: 1.2 },
    { x: 105, y: 72, size: 5, delay: 0.3 },
    { x: 50, y: -8, size: 6, delay: 0.9 },
    { x: 30, y: 108, size: 5, delay: 1.5 },
    { x: 80, y: 106, size: 7, delay: 0.5 },
];

export default function AboutProfileViewer() {
    const [visible, setVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    // Trigger slide-in once the element enters the viewport
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
            { threshold: 0.25 }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{
                position: "relative",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                // slide from right → natural position
                opacity: visible ? 1 : 0,
                transform: visible ? "translateX(0)" : "translateX(80px)",
                transition: "opacity 0.75s cubic-bezier(.22,1,.36,1), transform 0.75s cubic-bezier(.22,1,.36,1)",
            }}
        >
            {/* ── Sparkle particles ─────────────────────────────────────── */}
            {SPARKLES.map((s, i) => (
                <span
                    key={i}
                    style={{
                        position: "absolute",
                        left: `${s.x}%`,
                        top: `${s.y}%`,
                        width: s.size,
                        height: s.size,
                        borderRadius: "50%",
                        background:
                            i % 2 === 0
                                ? "radial-gradient(circle, #6366f1 0%, transparent 70%)"
                                : "radial-gradient(circle, #ec4899 0%, transparent 70%)",
                        animation: `sparkle-pulse 2.4s ${s.delay}s ease-in-out infinite`,
                        pointerEvents: "none",
                        zIndex: 0,
                    }}
                />
            ))}

            {/* ── Animated gradient border ring ─────────────────────────── */}
            <div
                style={{
                    position: "absolute",
                    inset: -3,
                    borderRadius: "1.75rem",
                    background:
                        "linear-gradient(135deg, #6366f1 0%, #a855f7 40%, #ec4899 80%, #6366f1 100%)",
                    backgroundSize: "300% 300%",
                    animation: "border-spin 4s linear infinite",
                    zIndex: 1,
                }}
            />

            {/* ── Glow blur behind card ──────────────────────────────────── */}
            <div
                style={{
                    position: "absolute",
                    inset: -12,
                    borderRadius: "2rem",
                    background:
                        "linear-gradient(135deg, rgba(99,102,241,0.35) 0%, rgba(236,72,153,0.35) 100%)",
                    filter: "blur(24px)",
                    animation: "device-glow 3s ease-in-out infinite",
                    zIndex: 0,
                    pointerEvents: "none",
                }}
            />

            {/* ── Card itself ────────────────────────────────────────────── */}
            <div
                style={{
                    position: "relative",
                    zIndex: 2,
                    borderRadius: "1.6rem",
                    overflow: "hidden",
                    background: "#0a0a0a",
                    // Lets the card grow / shrink with the image naturally
                    maxWidth: 340,
                    width: "100%",
                    aspectRatio: "3 / 4",      // portrait — feels like a phone photo
                }}
            >
                {/* Image */}
                <img
                    src={PROFILE_SRC}
                    alt={PROFILE_LABEL}
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "top center",
                        display: "block",
                    }}
                />

                {/* Shimmer sweep */}
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background:
                            "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.07) 55%, transparent 70%)",
                        backgroundSize: "200% 100%",
                        animation: "shimmer 3s linear infinite",
                        pointerEvents: "none",
                    }}
                />

                {/* Bottom label badge */}
                <div
                    style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        padding: "28px 20px 20px",
                        background:
                            "linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.7) 60%, transparent 100%)",
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                    }}
                >
                    <span
                        style={{
                            fontSize: "1.1rem",
                            fontWeight: 700,
                            background: "linear-gradient(to right, #6366f1, #ec4899)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}
                    >
                        {PROFILE_LABEL}
                    </span>
                    <span
                        style={{
                            fontSize: "0.78rem",
                            color: "rgba(255,255,255,0.55)",
                            letterSpacing: "0.05em",
                            textTransform: "uppercase",
                        }}
                    >
                        {PROFILE_SUBLABEL}
                    </span>

                    {/* Status dot */}
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
                        <span
                            style={{
                                width: 8,
                                height: 8,
                                borderRadius: "50%",
                                background: "#22c55e",
                                boxShadow: "0 0 6px #22c55e",
                                animation: "sparkle-pulse 2s 0s ease-in-out infinite",
                                flexShrink: 0,
                            }}
                        />
                        <span style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.45)" }}>
                            Available for work
                        </span>
                    </div>
                </div>
            </div>

            {/* ── Corner accent chips ────────────────────────────────────── */}
            <div
                style={{
                    position: "absolute",
                    top: -14,
                    right: -14,
                    background: "linear-gradient(135deg,#6366f1,#a855f7)",
                    borderRadius: 999,
                    padding: "5px 12px",
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    color: "#fff",
                    letterSpacing: "0.04em",
                    boxShadow: "0 4px 14px rgba(99,102,241,0.45)",
                    zIndex: 3,
                    animation: "float 5s ease-in-out infinite",
                }}
            >
                💻 Developer
            </div>
            <div
                style={{
                    position: "absolute",
                    bottom: -14,
                    left: -14,
                    background: "linear-gradient(135deg,#ec4899,#a855f7)",
                    borderRadius: 999,
                    padding: "5px 12px",
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    color: "#fff",
                    letterSpacing: "0.04em",
                    boxShadow: "0 4px 14px rgba(236,72,153,0.45)",
                    zIndex: 3,
                    animation: "float 6s ease-in-out 1s infinite reverse",
                }}
            >
                🎨 Designer
            </div>
        </div>
    );
}

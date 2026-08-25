"use client";

import { useState, useEffect } from "react";
import heroProfile from "@/assets/images/hero_profile.jpg";

// ─────────────────────────────────────────────────────────────────────────────
// Add more images to this array. Import each image at the top and put its .src
// (or a URL string) here. Example:
//   import photo2 from "@/assets/images/photo2.jpg";
//   { src: photo2.src, label: "Designer" },
// ─────────────────────────────────────────────────────────────────────────────
const IMAGES: { src: string; label: string }[] = [
    { src: heroProfile.src, label: "Developer" },
    { src: heroProfile.src, label: "Designer" },   // ← swap with different photos
    { src: heroProfile.src, label: "Creator" },
];

const INTERVAL = 3000; // ms per slide

// ─────────────────────── Shared screen carousel ────────────────────────────
function ScreenCarousel({ activeIndex }: { activeIndex: number }) {
    return (
        // Outer wrapper — fills the parent screen div completely
        <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
            {IMAGES.map((img, i) => (
                <img
                    key={i}
                    src={img.src}
                    alt={img.label}
                    style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "top center",
                        opacity: activeIndex === i ? 1 : 0,
                        transition: "opacity 0.8s ease",
                        borderRadius: "inherit",
                    }}
                />
            ))}
        </div>
    );
}

// ─────────────────────── Laptop Device ──────────────────────────────────────
function LaptopFrame({ activeIndex }: { activeIndex: number }) {
    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                filter: "drop-shadow(0 30px 60px rgba(99,102,241,0.35))",
            }}
        >
            {/* Lid — bezel */}
            <div
                style={{
                    width: 260,
                    background: "linear-gradient(145deg,#1a1a2e,#16213e)",
                    borderRadius: "14px 14px 0 0",
                    border: "3px solid rgba(255,255,255,0.14)",
                    padding: "10px 8px 6px",
                    boxSizing: "border-box",
                    animation: "device-glow 3s ease-in-out infinite",
                    position: "relative",
                }}
            >
                {/* Camera dot */}
                <div
                    style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: "#2a2a2a",
                        border: "1px solid rgba(255,255,255,0.15)",
                        margin: "0 auto 6px",
                    }}
                />

                {/* Screen area */}
                <div
                    style={{
                        width: "100%",
                        height: 140,
                        borderRadius: 6,
                        overflow: "hidden",
                        background: "#000",
                        position: "relative",
                    }}
                >
                    <ScreenCarousel activeIndex={activeIndex} />
                </div>
            </div>

            {/* Keyboard base */}
            <div
                style={{
                    width: 290,
                    height: 14,
                    background: "linear-gradient(to bottom,#1e1e3a,#111)",
                    borderRadius: "0 0 8px 8px",
                    border: "2px solid rgba(255,255,255,0.08)",
                    borderTop: "none",
                }}
            />
            {/* Hinge accent */}
            <div
                style={{
                    width: 260,
                    height: 2,
                    background:
                        "linear-gradient(to right, transparent, rgba(99,102,241,0.6), transparent)",
                    marginTop: -2,
                }}
            />
        </div>
    );
}

// ─────────────────────── Mobile Device ─────────────────────────────────────
function MobileFrame({ activeIndex }: { activeIndex: number }) {
    return (
        <div
            style={{
                width: 110,
                height: 215,
                background: "linear-gradient(145deg,#1a1a2e,#16213e)",
                borderRadius: 28,
                border: "3px solid rgba(255,255,255,0.14)",
                padding: "10px 7px 10px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                animation: "device-glow 3s ease-in-out 1.5s infinite",
                filter: "drop-shadow(0 20px 40px rgba(236,72,153,0.35))",
                gap: 6,
            }}
        >
            {/* Dynamic island / notch */}
            <div
                style={{
                    width: 38,
                    height: 8,
                    background: "#111",
                    borderRadius: 8,
                    flexShrink: 0,
                }}
            />

            {/* Screen */}
            <div
                style={{
                    flex: 1,
                    width: "100%",
                    borderRadius: 16,
                    overflow: "hidden",
                    background: "#000",
                    position: "relative",
                    minHeight: 0,   // ← allows flex child to shrink properly
                }}
            >
                <ScreenCarousel activeIndex={activeIndex} />
            </div>

            {/* Home indicator */}
            <div
                style={{
                    width: 36,
                    height: 4,
                    background: "rgba(255,255,255,0.2)",
                    borderRadius: 4,
                    flexShrink: 0,
                }}
            />
        </div>
    );
}

// ─────────────────────── Main Export ───────────────────────────────────────
export default function DeviceShowcase() {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % IMAGES.length);
        }, INTERVAL);
        return () => clearInterval(timer);
    }, []);

    return (
        <div
            className="device-showcase"
            style={{
                position: "relative",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                gap: 16,
                paddingBottom: 32,
                userSelect: "none",
            }}
        >
            {/* Ambient glow — indigo */}
            <div
                style={{
                    position: "absolute",
                    top: "5%",
                    left: "5%",
                    width: 130,
                    height: 130,
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(99,102,241,0.28) 0%, transparent 70%)",
                    filter: "blur(28px)",
                    animation: "float 6s ease-in-out infinite",
                    pointerEvents: "none",
                }}
            />
            {/* Ambient glow — pink */}
            <div
                style={{
                    position: "absolute",
                    bottom: "5%",
                    right: "5%",
                    width: 110,
                    height: 110,
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(236,72,153,0.28) 0%, transparent 70%)",
                    filter: "blur(22px)",
                    animation: "float 8s ease-in-out infinite reverse",
                    pointerEvents: "none",
                }}
            />

            {/* Laptop */}
            <div style={{ animation: "float 7s ease-in-out infinite", zIndex: 1 }}>
                <LaptopFrame activeIndex={activeIndex} />
            </div>

            {/* Mobile — overlaps laptop slightly */}
            <div
                style={{
                    animation: "float 5s ease-in-out 0.5s infinite reverse",
                    zIndex: 2,
                    marginBottom: 10,
                    marginLeft: -14,
                }}
            >
                <MobileFrame activeIndex={activeIndex} />
            </div>

            {/* Dot / pill indicators */}
            <div
                style={{
                    position: "absolute",
                    bottom: 6,
                    left: "50%",
                    transform: "translateX(-50%)",
                    display: "flex",
                    gap: 6,
                    alignItems: "center",
                }}
            >
                {IMAGES.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setActiveIndex(i)}
                        aria-label={`Go to slide ${i + 1}`}
                        style={{
                            width: activeIndex === i ? 22 : 6,
                            height: 6,
                            borderRadius: 4,
                            background:
                                activeIndex === i
                                    ? "linear-gradient(to right,#6366f1,#ec4899)"
                                    : "rgba(255,255,255,0.2)",
                            border: "none",
                            cursor: "pointer",
                            transition: "width 0.3s ease, background 0.3s ease",
                            padding: 0,
                        }}
                    />
                ))}
            </div>
        </div>
    );
}

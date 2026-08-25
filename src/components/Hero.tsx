"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import DeviceShowcase from "@/components/DeviceShowcase";

// ─────────────────────── Custom Cursor ─────────────────────────────────────
function HeroCursor({ sectionRef }: { sectionRef: React.RefObject<HTMLElement | null> }) {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const mouse = useRef({ x: 0, y: 0 });
    const ring = useRef({ x: 0, y: 0 });
    const rafId = useRef<number>(0);
    const visible = useRef(false);
    // track whether hovering a clickable element
    const clicking = useRef(false);

    const animate = useCallback(() => {
        // Lerp ring towards mouse
        ring.current.x += (mouse.current.x - ring.current.x) * 0.12;
        ring.current.y += (mouse.current.y - ring.current.y) * 0.12;

        if (dotRef.current) {
            dotRef.current.style.transform =
                `translate(${mouse.current.x}px, ${mouse.current.y}px) translate(-50%, -50%)`;
        }
        if (ringRef.current) {
            ringRef.current.style.transform =
                `translate(${ring.current.x}px, ${ring.current.y}px) translate(-50%, -50%)`;
        }
        rafId.current = requestAnimationFrame(animate);
    }, []);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const onMove = (e: MouseEvent) => {
            const rect = section.getBoundingClientRect();
            mouse.current.x = e.clientX - rect.left;
            mouse.current.y = e.clientY - rect.top;

            if (!visible.current) {
                visible.current = true;
                dotRef.current && (dotRef.current.style.opacity = "1");
                ringRef.current && (ringRef.current.style.opacity = "1");
            }
        };

        const onLeave = () => {
            visible.current = false;
            dotRef.current && (dotRef.current.style.opacity = "0");
            ringRef.current && (ringRef.current.style.opacity = "0");
        };

        // Expand ring on hover over interactive elements
        const onOver = (e: MouseEvent) => {
            const el = e.target as HTMLElement;
            const isClickable = el.closest("a,button,[role='button']");
            clicking.current = !!isClickable;
            if (ringRef.current) {
                ringRef.current.style.width = isClickable ? "56px" : "36px";
                ringRef.current.style.height = isClickable ? "56px" : "36px";
                ringRef.current.style.borderColor = isClickable
                    ? "rgba(236,72,153,0.8)"
                    : "rgba(99,102,241,0.7)";
                ringRef.current.style.background = isClickable
                    ? "rgba(236,72,153,0.08)"
                    : "transparent";
            }
        };

        section.addEventListener("mousemove", onMove);
        section.addEventListener("mouseleave", onLeave);
        section.addEventListener("mouseover", onOver);

        rafId.current = requestAnimationFrame(animate);

        return () => {
            section.removeEventListener("mousemove", onMove);
            section.removeEventListener("mouseleave", onLeave);
            section.removeEventListener("mouseover", onOver);
            cancelAnimationFrame(rafId.current);
        };
    }, [sectionRef, animate]);

    const base: React.CSSProperties = {
        position: "absolute",
        pointerEvents: "none",
        top: 0,
        left: 0,
        opacity: 0,
        zIndex: 50,
        transition: "opacity 0.3s ease",
        willChange: "transform",
    };

    return (
        <>
            {/* Outer trailing ring */}
            <div
                ref={ringRef}
                style={{
                    ...base,
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    border: "1.5px solid rgba(99,102,241,0.7)",
                    backdropFilter: "blur(2px)",
                    transition:
                        "opacity 0.3s ease, width 0.25s ease, height 0.25s ease, border-color 0.25s ease, background 0.25s ease",
                }}
            />
            {/* Inner precise dot */}
            <div
                ref={dotRef}
                style={{
                    ...base,
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #6366f1, #ec4899)",
                    boxShadow: "0 0 8px rgba(99,102,241,0.8), 0 0 16px rgba(236,72,153,0.4)",
                }}
            />
        </>
    );
}

// ─────────────────────── Hero ───────────────────────────────────────────────
export default function Hero() {
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(150);
    const sectionRef = useRef<HTMLElement>(null);

    const toRotate = ["Developer", "Designer", "Tester"];

    useEffect(() => {
        const handleTyper = () => {
            const i = loopNum % toRotate.length;
            const fullText = toRotate[i];

            setText(isDeleting
                ? fullText.substring(0, text.length - 1)
                : fullText.substring(0, text.length + 1)
            );

            setTypingSpeed(isDeleting ? 30 : 150);

            if (!isDeleting && text === fullText) {
                setTimeout(() => setIsDeleting(true), 1500);
            } else if (isDeleting && text === "") {
                setIsDeleting(false);
                setLoopNum(loopNum + 1);
            }
        };

        const timer = setTimeout(handleTyper, typingSpeed);
        return () => clearTimeout(timer);
    }, [text, isDeleting, loopNum, typingSpeed]);

    return (
        <section
            ref={sectionRef}
            className="relative min-h-[80vh] flex items-center justify-center overflow-hidden py-20"
            style={{ cursor: "none" }}
        >
            {/* Custom cursor (scoped to this section) */}
            <HeroCursor sectionRef={sectionRef} />

            {/* Background Gradients */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -z-10 animate-pulse" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] -z-10 animate-pulse delay-1000" />

            <div className="container mx-auto px-10 z-10">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <div className="text-center md:text-left order-2 md:order-1">
                        <h2 className="text-sm md:text-base font-semibold tracking-wider text-primary uppercase mb-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            Hello, I'm Ayush
                        </h2>

                        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                            Creative
                            <span className="block bg-gradient-to-r from-primary via-purple-500 to-secondary bg-clip-text text-transparent pb-4 min-h-[1.2em]">
                                {text}
                                <span className="animate-pulse ml-1 text-foreground">|</span>
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto md:mx-0 mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                            I build accessible, pixel-perfect, and performant web experiences that look great and work even better.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
                            <Link
                                href="/projects"
                                className="group relative px-8 py-3 rounded-full bg-primary text-primary-foreground font-medium transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(99,102,241,0.5)] flex items-center gap-2 overflow-hidden"
                            >
                                <span className="relative z-10">View My Work</span>
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 relative z-10" />
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            </Link>

                            <Link
                                href="/contact"
                                className="px-8 py-3 rounded-full border border-white/10 hover:bg-white/5 transition-all hover:scale-105 font-medium backdrop-blur-sm"
                            >
                                Contact Me
                            </Link>
                        </div>
                    </div>

                    {/* Animated Device Showcase */}
                    <div className="order-1 md:order-2 flex justify-center animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
                        <DeviceShowcase />
                    </div>
                </div>
            </div>
        </section>
    );
}

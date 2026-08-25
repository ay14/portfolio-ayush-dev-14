"use client";

import { useEffect, useRef } from "react";
// @ts-ignore
import TagCloud from "TagCloud";

export default function TechStack() {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInitialized = useRef(false);

    useEffect(() => {
        if (containerRef.current && !isInitialized.current) {

            const texts = [
                "React", "Next.js", "Laravel", "TypeScript",
                "Tailwind", "Node.js", "Framer Motion", "Git",
                "PostgreSQL", "Figma", "AWS",
                "JavaScript", "PHP", "HTML5", "CSS3",
                "VS Code", "Vercel", "Supabase", "MySQL"
            ];

            const options = {
                radius: 300,
                maxSpeed: "normal" as "normal",
                initSpeed: "normal" as "normal",
                direction: 135,
                keep: true,
                useContainerInlineStyles: true,
                useItemInlineStyles: true,
                containerClass: "tagcloud",
                itemClass: "tagcloud-item",
            };

            // Initialize TagCloud
            TagCloud([containerRef.current], texts, options);
            isInitialized.current = true;
        }

        // Cleanup not strictly necessary for TagCloud if component doesn't unmount often, 
        // but good practice would be to clear innerHTML if re-rendering, 
        // however TagCloud appends. We use isInitialized to prevent double key.

        return () => {
            // Optional: clear container on unmount to prevent dupes in strict mode locally
            if (containerRef.current) {
                containerRef.current.innerHTML = '';
                isInitialized.current = false;
            }
        }
    }, []);

    return (
        <div className="relative flex flex-col items-center justify-center overflow-hidden pt-20">
            {/* Title Section */}
            <div className="container mx-auto px-6 mb-10 text-center relative z-10">
                <h3 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent inline-block">
                    Technologies
                </h3>
                <p className="text-foreground/60 mt-4 max-w-2xl mx-auto text-lg">
                    My technical toolkit for building scalable applications.
                </p>
            </div>

            {/* 3D Cloud Container */}
            <div className="relative flex items-center justify-center min-h-[400px] w-full max-w-[800px]">
                <div
                    ref={containerRef}
                    className="text-foreground/80 font-bold text-lg md:text-xl tracking-wide cursor-pointer"
                />
            </div>


        </div>
    );
}

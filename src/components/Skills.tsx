"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";

interface Skill {
    name: string;
    percentage: number;
    iconText: string;
}

const skills: Skill[] = [
    { name: "Reactjs", percentage: 100, iconText: "Fjg" },
    { name: "Nextjs", percentage: 85, iconText: "Xd" },
    { name: "Laravel", percentage: 100, iconText: "Ps" },
    { name: "MySQL", percentage: 90, iconText: "Ai" },
    { name: "MongoDB", percentage: 80, iconText: "Pr" },
];

const CircularProgress = ({ skill, delay }: { skill: Skill; delay: number }) => {
    const circumference = 2 * Math.PI * 40; // radius = 40
    const strokeDashoffset = circumference - (skill.percentage / 100) * circumference;

    return (
        <div className="flex flex-col items-center gap-4">
            <div className="relative w-32 h-32 flex items-center justify-center">
                {/* Background Circle */}
                <svg className="w-full h-full transform -rotate-90">
                    <defs>
                        <linearGradient id="skillGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#6366f1" /> {/* Primary */}
                            <stop offset="100%" stopColor="#ec4899" /> {/* Secondary */}
                        </linearGradient>
                    </defs>
                    <circle
                        cx="64"
                        cy="64"
                        r="40"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        className="text-white/10"
                    />
                    {/* Progress Circle */}
                    <motion.circle
                        cx="64"
                        cy="64"
                        r="40"
                        stroke="url(#skillGradient)"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        whileInView={{ strokeDashoffset }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay, ease: "easeOut" }}
                        strokeLinecap="round"
                    />
                </svg>
                {/* Icon Text */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xl font-bold border-2 border-white/20 rounded-lg p-2 w-12 h-12 flex items-center justify-center text-foreground/80">
                        {skill.iconText}
                    </span>
                </div>
            </div>

            <div className="text-center">
                <div className="text-2xl font-bold mb-1">
                    <motion.span
                        className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: delay + 0.5, duration: 0.5 }}
                    >
                        {skill.percentage}%
                    </motion.span>
                </div>
                <div className="text-sm text-foreground/60 font-medium">{skill.name}</div>
            </div>
        </div>
    );
};

export default function Skills() {
    return (
        <section className="pb-20 relative overflow-hidden">
            {/* Background blobs for aesthetics */}
            <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -z-10" />

            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Ski<span className="text-primary">lls</span></h2>
                    <p className="text-foreground/60 max-w-2xl mx-auto">
                        Proficiency in various design and development tools.
                    </p>
                </motion.div>

                <div className="flex flex-wrap justify-center gap-10 md:gap-16 mb-20">
                    {skills.map((skill, index) => (
                        <CircularProgress key={skill.name} skill={skill} delay={index * 0.2} />
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex justify-center"
                >
                    <a
                        href="http://localhost:8000/resume"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative px-8 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-medium transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] flex items-center gap-2 overflow-hidden"
                    >
                        <span className="relative z-10">Download CV</span>
                        <Download className="w-4 h-4 transition-transform group-hover:translate-y-1 relative z-10" />
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}

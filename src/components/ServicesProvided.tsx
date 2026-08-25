"use client";

import { motion } from "framer-motion";
import {
    Code2,
    Smartphone,
    Palette,
    Server,
    ShoppingCart,
    Search,
} from "lucide-react";

interface Service {
    icon: React.ReactNode;
    title: string;
    description: string;
    tags: string[];
    gradient: string;
    glow: string;
}

const services: Service[] = [
    {
        icon: <Code2 className="w-7 h-7" />,
        title: "Web Development",
        description:
            "Building high-performance, responsive web apps with modern frameworks like Next.js and React — pixel-perfect and production-ready.",
        tags: ["Next.js", "React", "TypeScript"],
        gradient: "from-indigo-500 to-violet-600",
        glow: "rgba(99,102,241,0.4)",
    },
    {
        icon: <Smartphone className="w-7 h-7" />,
        title: "Mobile Apps",
        description:
            "Crafting smooth, native-feeling mobile experiences for iOS & Android using React Native and Flutter.",
        tags: ["React Native", "Flutter"],
        gradient: "from-pink-500 to-rose-600",
        glow: "rgba(236,72,153,0.4)",
    },
    {
        icon: <Palette className="w-7 h-7" />,
        title: "UI/UX Design",
        description:
            "Designing intuitive interfaces and seamless user journeys using Figma and Adobe XD — aesthetics meet function.",
        tags: ["Figma", "Adobe XD"],
        gradient: "from-amber-400 to-orange-500",
        glow: "rgba(251,146,60,0.4)",
    },
    {
        icon: <Server className="w-7 h-7" />,
        title: "Backend & APIs",
        description:
            "Architecting robust, scalable RESTful APIs and backend systems using Laravel, Node.js, and cloud databases.",
        tags: ["Laravel", "Node.js", "REST APIs"],
        gradient: "from-emerald-400 to-teal-600",
        glow: "rgba(52,211,153,0.4)",
    },
    {
        icon: <ShoppingCart className="w-7 h-7" />,
        title: "E-Commerce Solutions",
        description:
            "End-to-end e-commerce development — product catalogs, payment gateways, and admin dashboards built to convert.",
        tags: ["Stripe", "Shopify"],
        gradient: "from-sky-400 to-blue-600",
        glow: "rgba(56,189,248,0.4)",
    },
    // {
    //     icon: <Search className="w-7 h-7" />,
    //     title: "SEO & Performance",
    //     description:
    //         "Optimizing load times, Core Web Vitals, and search rankings so your site doesn't just look good — it gets found.",
    //     tags: ["Core Web Vitals", "Lighthouse", "Schema"],
    //     gradient: "from-purple-400 to-fuchsia-600",
    //     glow: "rgba(192,132,252,0.4)",
    // },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const cardVariants: any = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" as const },
    }),
};

export default function ServicesProvided() {
    return (
        <section className="relative py-24 overflow-hidden">
            {/* Background decorations */}
            <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[120px] -z-10" />

            <div className="container mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="text-sm font-semibold tracking-widest text-primary uppercase mb-3">
                        What I Offer
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Services{" "}
                        <span className="bg-gradient-to-r from-primary via-purple-500 to-secondary bg-clip-text text-transparent">
                            Provided
                        </span>
                    </h2>
                    <p className="text-foreground/60 max-w-2xl mx-auto text-lg leading-relaxed">
                        From design to deployment — I bring ideas to life with clean code,
                        thoughtful design, and a passion for quality.
                    </p>
                </motion.div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, i) => (
                        <motion.div
                            key={service.title}
                            custom={i}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={cardVariants}
                            whileHover={{ y: -6, transition: { duration: 0.2 } }}
                            className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 flex flex-col gap-5 cursor-default overflow-hidden"
                            style={
                                {
                                    "--glow": service.glow,
                                } as React.CSSProperties
                            }
                        >
                            {/* Hover glow overlay */}
                            <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                                style={{
                                    background: `radial-gradient(circle at 50% 0%, ${service.glow}, transparent 70%)`,
                                }}
                            />

                            {/* Icon */}
                            <div
                                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white shadow-lg`}
                            >
                                {service.icon}
                            </div>

                            {/* Content */}
                            <div className="flex flex-col gap-2 flex-1">
                                <h3 className="text-xl font-semibold text-foreground">
                                    {service.title}
                                </h3>
                                <p className="text-foreground/60 text-sm leading-relaxed">
                                    {service.description}
                                </p>
                            </div>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2">
                                {service.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs px-3 py-1 rounded-full border border-white/10 bg-white/5 text-foreground/70 font-medium"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Bottom gradient line */}
                            <div
                                className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

import ScrollReveal from "@/components/ScrollReveal";
import AboutProfileViewer from "@/components/AboutProfileViewer";

export default function About() {
    const skills = [
        { category: "Frontend", items: ["Flutter", "React.js", "TypeScript", "JavaScript", "HTML & CSS", "Tailwind", "Material-UI"] },
        { category: "Backend", items: ["Laravel", "Node.js", "Supabase"] },
        { category: "Libraries", items: ["Redux Toolkit", "Redux", "Axios"] },
        { category: "DevOps & Tools", items: ["GitHub Actions (CI/CD)", "AWS", "Git", "Google Developer Console", "Jira"] }
    ];

    const experience = [
        {
            role: "Full-Stack Developer (Freelance)",
            company: "Fantastic Solutions LLC, USA",
            period: "Nov 2025 – Present",
            achievements: [
                "Automated Deployment: Engineered automated iOS deployment pipelines via GitHub Actions for mobile applications.",
                "Flutter Development: Developed 'intrstn,' a frictionless networking app utilizing zero-barrier contact exchange systems.",
                "Project Integration: Built 'TARA-AI,' integrating real-time speech therapy tools with robust mobile architecture."
            ]
        },
        {
            role: "Software Development Executive",
            company: "Metadrob by Tech Mangal Ltd, Jaipur",
            period: "Oct 2024 – Sept 2025",
            achievements: [
                "Full-Stack Solutions: Developed 'HEDGEWISER,' a modern stock prediction tool using React.js, Node.js, and AWS for real-time market analysis.",
                "System Integration: Engineered advanced solutions featuring intelligent contextual conversation handling and CRM/IVR integration."
            ]
        },
        {
            role: "Junior Software Associate Developer",
            company: "Amplework Software, Jaipur",
            period: "Feb 2022 – June 2024",
            achievements: [
                "eCommerce & Logistics: Led the development of 'Mapl,' a 10-minute delivery wholesale platform featuring an integrated rider job portal.",
                "API Integration: Built 'Reggaefy,' a customizable merchandise platform utilizing the Printful API for global design and delivery.",
                "Backend Engineering: Developed scalable platforms leveraging Laravel and third-party service integrations."
            ]
        }
    ];

    return (
        <div className="container mx-auto px-6 py-20">
            <div className="max-w-4xl mx-auto space-y-20">

                {/* Intro */}
                <ScrollReveal>
                    <section className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 text-center md:text-left">
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent pb-2">
                                Ayush Prashant
                            </h1>
                            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
                                Versatile professional providing practical, scalable solutions with strong analytical skills and a commitment to continuous improvement.
                            </p>

                            <div className="flex flex-col gap-4 pt-4">
                                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                    <h3 className="font-bold text-primary mb-1">Problem-Solving</h3>
                                    <p className="text-sm text-foreground/70">Adept at diagnosing complex issues to enhance performance.</p>
                                </div>
                                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                    <h3 className="font-bold text-secondary mb-1">Agile Collaboration</h3>
                                    <p className="text-sm text-foreground/70">Proven track record of delivering key features within Agile sprint cycles.</p>
                                </div>
                            </div>
                        </div>


                        {/* Animated Profile Viewer */}
                        <AboutProfileViewer />
                    </section>
                </ScrollReveal>

                {/* Skills */}
                <ScrollReveal delay={0.2}>
                    <section className="space-y-6">
                        <h2 className="text-3xl font-bold text-foreground">Technical Proficiencies</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            {skills.map((skillGroup, index) => (
                                <div key={skillGroup.category}>
                                    <h3 className="text-lg font-semibold text-primary mb-4">{skillGroup.category}</h3>
                                    <div className="flex flex-wrap gap-3">
                                        {skillGroup.items.map((skill) => (
                                            <span
                                                key={skill}
                                                className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm hover:border-primary/50 transition-colors"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </ScrollReveal>

                {/* Experience */}
                <ScrollReveal delay={0.3}>
                    <section className="space-y-8">
                        <h2 className="text-3xl font-bold text-foreground">Professional Experience</h2>

                        <div className="space-y-12 border-l-2 border-white/10 pl-8 relative">
                            {experience.map((exp, index) => (
                                <div key={index} className="relative">
                                    <div className={`absolute -left-[41px] top-1 w-5 h-5 rounded-full border-4 border-[#0a0a0a] ${index % 2 === 0 ? 'bg-primary' : 'bg-secondary'}`} />
                                    <h3 className="text-xl font-bold">{exp.role}</h3>
                                    <p className={`${index % 2 === 0 ? 'text-primary' : 'text-secondary'} text-sm mb-1`}>{exp.company}</p>
                                    <p className="text-foreground/50 text-xs mb-4 uppercase tracking-wider">{exp.period}</p>
                                    <ul className="space-y-2">
                                        {exp.achievements.map((achievement, i) => (
                                            <li key={i} className="text-foreground/70 text-sm leading-relaxed flex items-start">
                                                <span className="mr-2 mt-1.5 w-1.5 h-1.5 rounded-full bg-white/20 flex-shrink-0" />
                                                {achievement}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                </ScrollReveal>

                {/* Education */}
                <ScrollReveal delay={0.4}>
                    <section className="space-y-6">
                        <h2 className="text-3xl font-bold text-foreground">Education & Certifications</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="glass p-6 rounded-xl">
                                <h3 className="font-bold text-lg mb-1">MBA</h3>
                                <p className="text-foreground/70">MIT-SDE, Shillong</p>
                                <p className="text-sm text-foreground/50 mt-2">Completed Jan 2025</p>
                            </div>
                            <div className="glass p-6 rounded-xl">
                                <h3 className="font-bold text-lg mb-1">B.Tech</h3>
                                <p className="text-foreground/70">Poornima University, Jaipur</p>
                                <p className="text-sm text-foreground/50 mt-2">Completed Jan 2020</p>
                            </div>
                            <div className="glass p-6 rounded-xl md:col-span-2">
                                <h3 className="font-bold text-lg mb-1">Certification</h3>
                                <p className="text-foreground/70">Database Management System - IIT, Kharagpur</p>
                            </div>
                            <div className="glass p-6 rounded-xl md:col-span-2">
                                <h3 className="font-bold text-lg mb-1">Certification</h3>
                                <p className="text-foreground/70">Rajasthan State Computer Information Technology - RS-CIT</p>
                                <p className="text-sm text-foreground/50 mt-2">Completed March 2017</p>
                            </div>
                        </div>
                    </section>
                </ScrollReveal>

            </div>
        </div>
    );
}

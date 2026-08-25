import ProjectCard from "@/components/ProjectCard";
import ScrollReveal from "@/components/ScrollReveal";

const projects = [
    // Current & Freelance Projects
    {
        title: "TARA-AI",
        description: "An AI assistant for children with special needs featuring real-time speech therapy via Eleven Labs AI and automated iOS deployment via GitHub Actions.",
        tags: ["AI", "Eleven Labs", "iOS", "GitHub Actions"],
        image: "",
        //link: "https://tara-ai.com/",
        featured: true,
    },
    {
        title: "intrstn",
        description: "A frictionless networking app designed to capture the context of in-person meetings automatically. Features a zero-barrier exchange system for non-app users.",
        tags: ["Flutter", "Mobile", "Networking"],
        image: "",
        link: "https://intrstn.me/app/",
        featured: true,
    },

    // Enterprise & Software Executive Projects
    {
        title: "Customer Support AI",
        description: "An advanced AI-driven solution providing 24/7 multilingual support with contextual conversation handling and CRM/IVR integration.",
        tags: ["AI", "NLP", "CRM Integration", "Multilingual"],
        image: "",
        //link: "https://example.com",
    },
    // {
    //     title: "HEDGEWISER",
    //     description: "A modern AI-powered stock prediction tool built with React.js, Node.js, and AWS for analyzing market trends and generating real-time forecasts.",
    //     tags: ["React.js", "Node.js", "AWS", "Fintech"],
    //     image: "",
    //     link: "https://example.com",
    // },

    // eCommerce & Logistics
    {
        title: "Mapl",
        description: "An online wholesale store offering 10-minute delivery services. Includes an integrated rider job portal for registration and delivery management.",
        tags: ["eCommerce", "Logistics", "Web"],
        image: "",
        // link: "https://example.com",
    },
    {
        title: "Reggaefy",
        description: "A scalable eCommerce platform for customizable merchandise that integrates the Printful API. Allows admin-approved users to manage their own custom stores.",
        tags: ["eCommerce", "Printful API", "Custom Merch"],
        image: "",
        link: "https://reggaefy.com/",
    },

    // Telecom Infrastructure
    {
        title: "Tower Operation Control",
        description: "Technical project work involved in fault analysis, error management, and site maintenance for network improvements at Indus Towers.",
        tags: ["Telecom", "Fault Analysis", "Infrastructure"],
        image: "",
        link: "https://www.industowers.com/",
    },
];

export default function Projects() {
    return (
        <div className="container mx-auto px-6 py-20 flex flex-col gap-12">
            <div className="text-center max-w-2xl mx-auto space-y-4">
                <ScrollReveal>
                    <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent pb-2">
                        Featured Projects
                    </h1>
                    <p className="text-foreground/70 text-lg mt-4">
                        A diverse portfolio ranging from AI-driven applications and networking tools to large-scale eCommerce platforms and telecom infrastructure.
                    </p>
                </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <ScrollReveal key={index} delay={index * 0.1}>
                        <ProjectCard {...project} />
                    </ScrollReveal>
                ))}
            </div>
        </div>
    );
}

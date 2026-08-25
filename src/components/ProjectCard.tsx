import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";

interface ProjectProps {
    title: string;
    description: string;
    tags: string[];
    image: string;
    link?: string;
    github?: string;
    featured?: boolean;
}

export default function ProjectCard({
    title,
    description,
    tags,
    image,
    link,
    github,
    featured = false,
}: ProjectProps) {
    return (
        <div className={`group relative rounded-2xl overflow-hidden glass transition-all hover:scale-[1.02] duration-300 ${featured ? 'md:col-span-2' : ''}`}>
            {/* Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-20 transition-opacity blur-lg" />

            <div className="relative h-full flex flex-col">
                {/* Placeholder Image Area */}
                <div className="h-48 md:h-64 bg-black/50 overflow-hidden relative group-hover:bg-black/40 transition-colors">
                    <div className="absolute inset-0 flex items-center justify-center text-white/20 font-bold text-4xl">
                        {/* If actual image exists, remove this placeholder logic */}
                        {image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={image} alt={title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                        ) : (
                            title[0]
                        )}
                    </div>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                </div>

                <div className="p-6 flex flex-col flex-grow">
                    <div className="mb-4">
                        {/* Title row — name left, Live Demo right */}
                        <div className="flex items-center justify-between gap-2 mb-2">
                            <h3 className="text-xl md:text-2xl font-bold group-hover:text-primary transition-colors">
                                {title}
                            </h3>
                            {link && (
                                <Link
                                    href={link}
                                    target="_blank"
                                    title="Live Demo"
                                    className="shrink-0 flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border border-primary/40 text-primary hover:bg-primary hover:text-white transition-all duration-200"
                                >
                                    <ExternalLink size={13} />
                                    Live Demo
                                </Link>
                            )}
                        </div>
                        <p className="text-foreground/70 text-sm md:text-base line-clamp-3">{description}</p>
                    </div>

                    <div className="mt-auto">
                        <div className="flex flex-wrap gap-2 mb-4">
                            {tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-foreground/80"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        {/* Keep GitHub link at bottom if present */}
                        {github && (
                            <div className="flex items-center gap-4">
                                <Link
                                    href={github}
                                    target="_blank"
                                    className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors"
                                >
                                    <Github size={16} /> Source Code
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

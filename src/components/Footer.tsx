import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black/20 backdrop-blur-sm">
            <div className="container mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-center md:text-left">
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                            Ayush.
                        </h3>
                        <p className="text-foreground/60 text-sm max-w-md">
                            Crafting digital experiences with passion and precision.
                            Let's build something amazing together.
                        </p>
                    </div>

                    <div className="flex gap-6">
                        <Link
                            href="https://github.com"
                            target="_blank"
                            className="text-foreground/60 hover:text-primary transition-colors hover:scale-110 transform duration-200"
                        >
                            <Github size={20} />
                        </Link>
                        <Link
                            href="https://linkedin.com"
                            target="_blank"
                            className="text-foreground/60 hover:text-primary transition-colors hover:scale-110 transform duration-200"
                        >
                            <Linkedin size={20} />
                        </Link>
                        <Link
                            href="https://twitter.com"
                            target="_blank"
                            className="text-foreground/60 hover:text-primary transition-colors hover:scale-110 transform duration-200"
                        >
                            <Twitter size={20} />
                        </Link>
                        <Link
                            href="mailto:contact@example.com"
                            className="text-foreground/60 hover:text-primary transition-colors hover:scale-110 transform duration-200"
                        >
                            <Mail size={20} />
                        </Link>
                    </div>
                </div>

                <div className="border-t border-white/5 mt-8 pt-8 text-center text-sm text-foreground/40 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p>© {new Date().getFullYear()} Ayush Prashant. All rights reserved.</p>
                    <p>Designed & Built by <span className="text-primary">Ayush Prashant</span></p>
                </div>
            </div>
        </footer>
    );
}

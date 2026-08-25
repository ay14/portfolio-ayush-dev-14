import { Mail, MapPin, Phone } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export default function Contact() {
    return (
        <div className="container mx-auto px-6 py-20">
            <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-20 items-start">

                {/* Contact Info */}
                <ScrollReveal>
                    <div className="space-y-8">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-6">
                                Get in Touch
                            </h1>
                            <p className="text-foreground/70 text-lg">
                                Have a project in mind or just want to say hi? I'd love to hear from you.
                                Fill out the form or reach out directly.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-foreground/80 hover:text-primary transition-colors">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-foreground/50">Email</p>
                                    <p className="font-medium">mailtoayushp@gmail.com</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 text-foreground/80 hover:text-secondary transition-colors">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-secondary">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-foreground/50">Phone</p>
                                    <p className="font-medium">+91 (978) 457 6500</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 text-foreground/80 hover:text-primary transition-colors">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-foreground/50">Location</p>
                                    <p className="font-medium">Jaipur, Rajasthan</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>

                {/* Contact Form */}
                <ScrollReveal delay={0.2}>
                    <div className="glass p-8 rounded-2xl">
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-foreground/80">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        placeholder="John Doe"
                                        className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-foreground/80">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        placeholder="john@example.com"
                                        className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-medium text-foreground/80">Subject</label>
                                <input
                                    type="text"
                                    id="subject"
                                    placeholder="Project Inquiry"
                                    className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-foreground/80">Message</label>
                                <textarea
                                    id="message"
                                    rows={5}
                                    placeholder="Tell me about your project..."
                                    className="w-full px-4 py-3 rounded-lg bg-black/50 border border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                                />
                            </div>

                            <button
                                type="button"
                                className="w-full py-4 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-bold hover:opacity-90 transition-opacity"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </ScrollReveal>

            </div>
        </div>
    );
}

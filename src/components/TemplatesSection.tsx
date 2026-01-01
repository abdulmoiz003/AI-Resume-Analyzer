"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileText, Sparkles } from "lucide-react";
import Link from "next/link";

const templates = [
    {
        id: "modern",
        name: "Modern Professional",
        description: "Clean and contemporary design perfect for tech and creative roles",
        color: "emerald",
        preview: "/templates/modern-preview.png",
        popular: true
    },
    {
        id: "classic",
        name: "Classic Executive",
        description: "Traditional format ideal for corporate and senior positions",
        color: "blue",
        preview: "/templates/classic-preview.png",
        popular: false
    },
    {
        id: "minimal",
        name: "Minimal Clean",
        description: "Simple and elegant layout that highlights your experience",
        color: "teal",
        preview: "/templates/minimal-preview.png",
        popular: true
    },
    {
        id: "creative",
        name: "Creative Bold",
        description: "Eye-catching design for designers and creative professionals",
        color: "purple",
        preview: "/templates/creative-preview.png",
        popular: false
    }
];

export function TemplatesSection() {
    return (
        <section id="templates" className="relative py-16 overflow-hidden scroll-mt-24">
            {/* Background Decoration */}
            <motion.div
                animate={{
                    opacity: [0.03, 0.06, 0.03],
                    scale: [1, 1.05, 1],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none"
            />

            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm font-bold mb-6"
                    >
                        <FileText className="w-4 h-4" />
                        Resume Templates
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Choose your perfect{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
                            template
                        </span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-zinc-400 max-w-2xl mx-auto text-lg"
                    >
                        Professional, ATS-friendly templates designed to help you stand out. Click any template to start building your resume.
                    </motion.p>
                </div>

                {/* Templates Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {templates.map((template, index) => (
                        <motion.div
                            key={template.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Link href={`/builder?template=${template.id}`}>
                                <div className="group relative rounded-3xl bg-white/[0.03] backdrop-blur-md border border-white/10 hover:border-emerald-500/30 transition-all duration-500 overflow-hidden cursor-pointer hover:shadow-[0_0_40px_rgba(16,185,129,0.15)]">
                                    {/* Popular Badge */}
                                    {template.popular && (
                                        <div className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-emerald-500 text-zinc-950 text-xs font-bold flex items-center gap-1">
                                            <Sparkles className="w-3 h-3" />
                                            Popular
                                        </div>
                                    )}

                                    {/* Template Preview */}
                                    <div className="relative aspect-[3/4] bg-gradient-to-br from-zinc-800/50 to-zinc-900/50 overflow-hidden">
                                        {/* Placeholder for template preview */}
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-full h-full p-6 space-y-3">
                                                {/* Simulated resume content */}
                                                <div className="h-3 bg-white/10 rounded w-3/4"></div>
                                                <div className="h-2 bg-white/5 rounded w-1/2"></div>
                                                <div className="h-2 bg-white/5 rounded w-2/3"></div>
                                                <div className="mt-4 space-y-2">
                                                    <div className="h-2 bg-emerald-500/20 rounded w-full"></div>
                                                    <div className="h-2 bg-emerald-500/20 rounded w-5/6"></div>
                                                    <div className="h-2 bg-emerald-500/20 rounded w-4/5"></div>
                                                </div>
                                                <div className="mt-4 space-y-2">
                                                    <div className="h-2 bg-white/5 rounded w-full"></div>
                                                    <div className="h-2 bg-white/5 rounded w-11/12"></div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Hover Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                        {/* Use Template Button */}
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <div className="px-6 py-3 bg-emerald-500 text-zinc-950 font-bold rounded-xl flex items-center gap-2 shadow-lg transform scale-95 group-hover:scale-100 transition-transform duration-300">
                                                Use Template
                                                <ArrowRight className="w-4 h-4" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Template Info */}
                                    <div className="p-6">
                                        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                                            {template.name}
                                        </h3>
                                        <p className="text-sm text-zinc-400 leading-relaxed">
                                            {template.description}
                                        </p>
                                    </div>

                                    {/* Gradient Border Effect */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="mt-12 text-center"
                >
                    <p className="text-zinc-400 text-sm">
                        Can't decide? Start with our{" "}
                        <Link href="/builder?template=modern" className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">
                            Modern Professional
                        </Link>
                        {" "}template - it's our most popular choice.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}

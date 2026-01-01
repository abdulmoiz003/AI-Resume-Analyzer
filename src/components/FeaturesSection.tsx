"use client";

import { motion } from "framer-motion";
import {
    Search,
    Zap,
    Edit3,
    Layout,
    Target,
    FileDown,
    Sparkles
} from "lucide-react";

const features = [
    {
        title: "AI Resume Analysis",
        description: "Get an instant ATS compatibility score and detailed feedback on how to improve your resume's performance.",
        icon: Search,
        color: "emerald"
    },
    {
        title: "ATS Optimization",
        description: "Automatically inject the right keywords and formatting to ensure your resume sails through recruiter systems.",
        icon: Zap,
        color: "teal"
    },
    {
        title: "AI Resume Rewriter",
        description: "Transform weak bullet points into high-impact, results-driven statements using our advanced AI engine.",
        icon: Edit3,
        color: "emerald"
    },
    {
        title: "Smart Templates",
        description: "Choose from a collection of modern, professional templates that are 100% ATS-friendly and recruiter-approved.",
        icon: Layout,
        color: "teal"
    },
    {
        title: "Job Matching",
        description: "Receive personalized job recommendations that perfectly align with your skills, experience, and career goals.",
        icon: Target,
        color: "emerald"
    },
    {
        title: "One-Click PDF Export",
        description: "Generate a perfectly formatted, professional PDF resume in seconds, ready to be sent to your next employer.",
        icon: FileDown,
        color: "teal"
    }
];

export function FeaturesSection() {
    return (
        <section id="features" className="relative py-16 overflow-hidden scroll-mt-24">
            <div className="container mx-auto px-6 max-w-6xl relative z-10">
                <div className="text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6"
                    >
                        <Sparkles className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-400 text-[10px] font-bold uppercase tracking-wider">Powerful Features</span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-4xl md:text-5xl font-semibold text-white mb-8 leading-tight"
                    >
                        Everything you need to <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">land your dream job</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-zinc-400 max-w-2xl mx-auto text-lg leading-relaxed"
                    >
                        Our AI-powered platform provides all the tools you need to optimize your resume,
                        beat the ATS, and stand out to recruiters.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative p-8 rounded-[2rem] bg-white/[0.03] backdrop-blur-md border border-white/10 hover:border-emerald-500/30 transition-all duration-500 hover:shadow-[0_0_40px_rgba(16,185,129,0.1)]"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2rem]" />

                            <div className="relative z-10">
                                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-8 border border-emerald-500/20 group-hover:scale-110 group-hover:bg-emerald-500/20 transition-all duration-500">
                                    <feature.icon className="w-7 h-7 text-emerald-400" />
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-emerald-400 transition-colors duration-300">
                                    {feature.title}
                                </h3>
                                <p className="text-zinc-400 leading-relaxed text-[15px]">
                                    {feature.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

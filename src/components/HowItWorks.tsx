"use client";

import { motion } from "framer-motion";
import { Upload, Cpu, Trophy, ArrowRight } from "lucide-react";

const steps = [
    {
        title: "Upload Your Resume",
        description: "Upload your existing resume in PDF or Word format. Our system supports all major file types.",
        icon: Upload,
        color: "emerald"
    },
    {
        title: "AI Analysis",
        description: "Our advanced AI scans your resume against industry-standard ATS algorithms and specific job descriptions.",
        icon: Cpu,
        color: "teal"
    },
    {
        title: "Get Optimized",
        description: "Receive a tailored, high-scoring resume with smart suggestions to help you land the interview.",
        icon: Trophy,
        color: "emerald"
    }
];

export function HowItWorks() {
    return (
        <section id="how-it-works" className="relative py-16 overflow-hidden scroll-mt-24">
            <div className="container mx-auto px-6 max-w-6xl relative z-10">
                <div className="text-center mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl md:text-5xl font-semibold text-white mb-6"
                    >
                        How it <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Works</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-zinc-400 max-w-2xl mx-auto text-lg"
                    >
                        Three simple steps to a resume that recruiters will love.
                    </motion.p>
                </div>

                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-emerald-500/0 via-emerald-500/10 to-emerald-500/0 -translate-y-1/2" />

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 relative z-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                className="relative flex flex-col items-center text-center group"
                            >
                                {/* Icon Container with Integrated Badge */}
                                <div className="relative mb-8">
                                    <div className="w-24 h-24 rounded-[2.5rem] bg-white/[0.03] backdrop-blur-xl border border-white/10 flex items-center justify-center group-hover:border-emerald-500/40 group-hover:shadow-[0_0_50px_rgba(16,185,129,0.15)] transition-all duration-500 relative overflow-hidden z-20">
                                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                        <step.icon className="w-10 h-10 text-emerald-400 relative z-10 group-hover:scale-110 transition-transform duration-500" />
                                    </div>

                                    {/* Integrated Step Badge */}
                                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-xl bg-emerald-500 text-zinc-950 flex items-center justify-center font-bold text-sm shadow-[0_0_20px_rgba(16,185,129,0.4)] z-30 group-hover:scale-110 transition-transform duration-500">
                                        {index + 1}
                                    </div>
                                </div>

                                <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-emerald-400 transition-colors relative z-20">
                                    {step.title}
                                </h3>
                                <p className="text-zinc-400 leading-relaxed max-w-sm relative z-20">
                                    {step.description}
                                </p>

                                {index < steps.length - 1 && (
                                    <div className="lg:hidden mt-8">
                                        <ArrowRight className="w-6 h-6 text-emerald-500/40 rotate-90" />
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

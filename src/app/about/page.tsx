"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { motion } from "framer-motion";
import { Users, Target, Zap, Heart } from "lucide-react";

export default function AboutPage() {
    return (
        <main className="min-h-screen text-white relative">
            <BackgroundEffects />
            <Header />

            <div className="pt-32 pb-20 relative z-10">
                <div className="container mx-auto px-6 max-w-4xl">
                    {/* Hero Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-center mb-16"
                    >
                        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-400">
                            About ATSense
                        </h1>
                        <p className="text-xl text-zinc-400 leading-relaxed">
                            Empowering job seekers with AI-powered resume optimization to land their dream careers.
                        </p>
                    </motion.div>

                    {/* Mission Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
                        <p className="text-zinc-400 leading-relaxed mb-4">
                            At ATSense, we believe that everyone deserves a fair shot at their dream job. However, over 75% of resumes never reach human eyes due to Applicant Tracking Systems (ATS) filtering them out.
                        </p>
                        <p className="text-zinc-400 leading-relaxed">
                            Our mission is to level the playing field by providing cutting-edge AI technology that helps job seekers optimize their resumes, beat ATS filters, and showcase their true potential to recruiters.
                        </p>
                    </motion.div>

                    {/* Values Grid */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl font-bold text-white mb-8">Our Values</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4">
                                    <Users className="w-6 h-6 text-emerald-400" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">User-Centric</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed">
                                    Every feature we build is designed with job seekers in mind, ensuring the best possible experience.
                                </p>
                            </div>
                            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                                <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center mb-4">
                                    <Zap className="w-6 h-6 text-teal-400" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">Innovation</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed">
                                    We leverage the latest AI technology to stay ahead of ATS trends and provide cutting-edge solutions.
                                </p>
                            </div>
                            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4">
                                    <Target className="w-6 h-6 text-emerald-400" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">Results-Driven</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed">
                                    Our users report 3x more interviews and higher job offers after using ATSense.
                                </p>
                            </div>
                            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                                <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center mb-4">
                                    <Heart className="w-6 h-6 text-teal-400" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">Privacy First</h3>
                                <p className="text-zinc-400 text-sm leading-relaxed">
                                    Your data is yours. We never share your information with third parties.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Story Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl font-bold text-white mb-6">Our Story</h2>
                        <p className="text-zinc-400 leading-relaxed mb-4">
                            ATSense was founded in 2024 by a team of software engineers and career coaches who experienced firsthand the frustration of qualified candidates being rejected by automated systems.
                        </p>
                        <p className="text-zinc-400 leading-relaxed">
                            After countless hours of research and development, we created an AI-powered platform that not only analyzes resumes like ATS systems do but also provides actionable insights to help job seekers succeed. Today, we're proud to have helped over 50,000 job seekers land their dream roles.
                        </p>
                    </motion.div>
                </div>
            </div>

            <Footer />
        </main>
    );
}

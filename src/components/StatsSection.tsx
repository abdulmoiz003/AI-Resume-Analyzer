"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock, ShieldCheck, Target, TrendingUp } from "lucide-react";

export function StatsSection() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        // Generate a base number based on the current date to simulate "today's" count
        const today = new Date();
        const baseCount = (today.getHours() * 1500) + (today.getMinutes() * 25) + today.getDate() * 100;
        setCount(baseCount);

        let timeoutId: NodeJS.Timeout;

        // Simulate realistic updates with longer, random intervals
        const scheduleNextUpdate = () => {
            const delay = Math.floor(Math.random() * 12000) + 8000; // Random delay between 8s and 20s
            timeoutId = setTimeout(() => {
                // 70% chance to increment by 1, 30% chance to stay the same (simulating bursts)
                if (Math.random() > 0.3) {
                    setCount(prev => prev + 1);
                }
                scheduleNextUpdate();
            }, delay);
        };

        scheduleNextUpdate();
        return () => clearTimeout(timeoutId);
    }, []);

    const stats = [
        {
            icon: Clock,
            title: "Lightning Fast",
            description: "Generate a full professional resume in seconds, not hours."
        },
        {
            icon: ShieldCheck,
            title: "Error-Free Guarantee",
            description: "AI proofreading ensures perfect grammar and zero typos."
        },
        {
            icon: Target,
            title: "Recruiter Ready",
            description: "Formats designed specifically to pass ATS and impress humans."
        },
        {
            icon: TrendingUp,
            title: "Salary Booster",
            description: "Users report getting 3x more interviews and higher offers."
        }
    ];

    return (
        <section className="py-10 relative overflow-hidden bg-transparent z-10">
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-semibold text-white mb-3"
                    >
                        Built for the <span className="text-emerald-400">Modern</span> Job Market
                    </motion.h2>
                    <p className="text-zinc-400 text-base max-w-2xl mx-auto">
                        Powerful features and real-time data to give you the competitive edge you need.
                    </p>
                </div>

                {/* Compact Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Live Counter Tile - Wide */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="md:col-span-2 lg:col-span-2 relative group overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/40 backdrop-blur-2xl p-6 flex flex-col justify-center min-h-[200px]"
                    >
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 w-fit mb-4">
                            <div className="relative flex h-1.5 w-1.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                            </div>
                            <span className="text-emerald-400 font-bold text-[9px] uppercase tracking-[0.2em]">Live Network Activity</span>
                        </div>

                        <div className="flex flex-col">
                            <span className="text-5xl md:text-6xl font-semibold text-white tracking-tighter tabular-nums leading-none">
                                {count.toLocaleString()}
                            </span>
                            <p className="text-zinc-400 font-medium text-base mt-1">resumes optimized today</p>
                        </div>

                        <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-emerald-500/5 blur-[60px] rounded-full group-hover:bg-emerald-500/10 transition-colors duration-500" />
                    </motion.div>

                    {/* Feature Tiles */}
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ y: -3 }}
                            className="relative group overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/40 backdrop-blur-xl p-5 flex flex-col justify-between transition-all duration-300 hover:border-emerald-500/30 min-h-[180px]"
                        >
                            <div className="w-10 h-10 bg-zinc-800/50 rounded-xl flex items-center justify-center mb-3 group-hover:bg-emerald-500/10 group-hover:scale-105 transition-all duration-500 border border-white/5 group-hover:border-emerald-500/20">
                                <stat.icon className="w-5 h-5 text-zinc-400 group-hover:text-emerald-400 transition-colors duration-500" />
                            </div>

                            <div>
                                <h3 className="text-lg font-semibold text-white mb-1.5 group-hover:text-emerald-500 transition-colors duration-300">
                                    {stat.title}
                                </h3>
                                <p className="text-zinc-400 text-xs leading-relaxed group-hover:text-zinc-300 transition-colors duration-300">
                                    {stat.description}
                                </p>
                            </div>

                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </motion.div>
                    ))}

                    {/* CTA Tile - Wide */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="md:col-span-2 lg:col-span-2 relative group overflow-hidden rounded-2xl border border-emerald-500/20 bg-emerald-500/5 backdrop-blur-xl p-6 flex items-center justify-between gap-6 hover:bg-emerald-500/10 transition-all duration-300 min-h-[120px]"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center shrink-0">
                                <Target className="w-6 h-6 text-emerald-400" />
                            </div>
                            <div className="text-left">
                                <h3 className="text-lg font-semibold text-white">Ready to land your dream job?</h3>
                                <p className="text-zinc-400 text-sm">Join thousands of successful candidates today.</p>
                            </div>
                        </div>
                        <button className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold rounded-xl text-xs transition-all duration-300 whitespace-nowrap cursor-pointer">
                            Get Started →
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

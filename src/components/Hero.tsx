"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Upload, Sparkles, CheckCircle2, Star, MapPin, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export function Hero() {
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [loopNum, setLoopNum] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(100);

    const phrases = ["Get the job.", "Land the interview."];

    useEffect(() => {
        const handleTyping = () => {
            const i = loopNum % phrases.length;
            const fullText = phrases[i];

            setText(isDeleting
                ? fullText.substring(0, text.length - 1)
                : fullText.substring(0, text.length + 1)
            );

            setTypingSpeed(isDeleting ? 30 : 100);

            if (!isDeleting && text === fullText) {
                setTimeout(() => setIsDeleting(true), 1500);
            } else if (isDeleting && text === "") {
                setIsDeleting(false);
                setLoopNum(loopNum + 1);
            }
        };

        const timer = setTimeout(handleTyping, typingSpeed);
        return () => clearTimeout(timer);
    }, [text, isDeleting, loopNum, typingSpeed]);

    return (
        <section className="relative pt-24 pb-16 overflow-hidden">
            <div className="container mx-auto px-6 max-w-6xl relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-12 text-center lg:text-left">
                    {/* Left Content */}
                    <div className="flex-[1.5] text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.05 }}
                            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8"
                        >
                            <div className="flex -space-x-3">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-zinc-950 overflow-hidden">
                                        <img
                                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${i}&backgroundColor=b6e3f4`}
                                            alt="User"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                ))}
                            </div>
                            <p className="text-sm font-medium text-zinc-300 pr-1">
                                Trusted by <span className="text-emerald-400 font-bold">50,000+</span> job seekers
                            </p>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-5xl md:text-7xl font-semibold text-white leading-[1.1] tracking-tight mb-8"
                        >
                            Beat the ATS. <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500 animate-shimmer bg-[length:200%_auto] relative">
                                {text}
                                <motion.span
                                    animate={{ opacity: [1, 0] }}
                                    transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                                    className="inline-block w-[3px] h-[0.9em] bg-emerald-400 ml-1 align-middle"
                                />
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-lg md:text-xl text-zinc-400 max-w-xl mb-10 leading-relaxed"
                        >
                            Our AI analyzes your resume against job descriptions, scores your ATS compatibility, and rewrites it to help you stand out.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="flex flex-wrap gap-4"
                        >
                            <Link href="/analyze">
                                <button className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold rounded-2xl transition-all duration-300 flex items-center gap-2 group shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] cursor-pointer">
                                    <Upload className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                                    Upload Resume
                                </button>
                            </Link>
                            <Link href="/builder">
                                <button className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-2xl border border-white/10 transition-all duration-300 flex items-center gap-2 group backdrop-blur-sm cursor-pointer">
                                    <Sparkles className="w-5 h-5 text-emerald-400 group-hover:rotate-12 transition-transform" />
                                    Create from Scratch
                                </button>
                            </Link>
                        </motion.div>

                        {/* Social Proof */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="mt-10 space-y-4"
                        >
                            <div className="flex items-center gap-2 text-zinc-400">
                                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                <span className="text-sm font-medium"><span className="text-white">35%</span> more likely to land the job</span>
                            </div>
                            <div className="flex items-center gap-2 text-zinc-400">
                                <div className="flex items-center gap-1">
                                    <Star className="w-5 h-5 text-emerald-500 fill-emerald-500" />
                                    <span className="text-sm font-bold text-white">Trustpilot</span>
                                </div>
                                <span className="text-sm font-medium">4.4 out of 5 | <span className="text-zinc-500">7,389 reviews</span></span>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Visual / Mockup */}
                    <motion.div
                        initial={{ opacity: 0, x: 40, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex-1 relative w-full lg:max-w-[520px]"
                    >
                        <div className="relative z-10 bg-zinc-900/40 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-8 shadow-2xl overflow-hidden group text-left">
                            {/* Profile Section */}
                            <div className="flex items-start gap-5 mb-8">
                                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-white/5 flex-shrink-0 ring-4 ring-white/5">
                                    <img
                                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Michael&backgroundColor=b6e3f4"
                                        alt="Profile"
                                        className="w-full h-full object-cover opacity-80"
                                    />
                                </div>
                                <div className="pt-1">
                                    <h3 className="text-2xl font-bold text-white mb-1">Michael Chen</h3>
                                    <p className="text-zinc-400 font-semibold text-base mb-1">Senior Software Engineer</p>
                                    <div className="flex items-center gap-1.5 text-zinc-400">
                                        <MapPin className="w-3.5 h-3.5" />
                                        <span className="text-xs font-medium tracking-wide">San Francisco, CA</span>
                                    </div>
                                </div>
                            </div>

                            {/* Divider */}
                            <div className="h-px w-full bg-white/5 mb-8" />

                            {/* Mockup Content */}
                            <div className="space-y-6 mb-10 text-left">
                                <div>
                                    <h4 className="text-[11px] font-bold text-emerald-400 uppercase tracking-[0.15em] mb-5">Experience</h4>
                                    <div className="space-y-6">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <div className="text-[15px] font-bold text-white tracking-tight">Software Engineer</div>
                                                <div className="text-sm text-zinc-500 mt-0.5 font-medium">Meta</div>
                                            </div>
                                            <div className="text-xs text-zinc-500 font-bold">2021 - Present</div>
                                        </div>
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <div className="text-[15px] font-bold text-white tracking-tight">Software Engineer</div>
                                                <div className="text-sm text-zinc-500 mt-0.5 font-medium">Google</div>
                                            </div>
                                            <div className="text-xs text-zinc-500 font-bold">2018 - 2021</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Skills Section */}
                            <div className="mb-10 text-left">
                                <h4 className="text-[11px] font-bold text-emerald-400 uppercase tracking-[0.15em] mb-5">Skills</h4>
                                <div className="flex flex-wrap gap-2.5">
                                    {['React', 'TypeScript', 'Node.js', 'AWS', 'Python'].map((skill) => (
                                        <div key={skill} className="px-4 py-2 rounded-full bg-white/5 text-zinc-300 text-[13px] font-bold border border-white/10 shadow-sm">
                                            {skill}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-5 rounded-3xl bg-white/[0.03] border border-white/10 text-left">
                                    <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5">Keywords Match</div>
                                    <div className="text-2xl font-black text-emerald-400">87%</div>
                                </div>
                                <div className="p-5 rounded-3xl bg-white/[0.03] border border-white/10 text-left">
                                    <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1.5">Formatting</div>
                                    <div className="text-2xl font-black text-emerald-400">Perfect</div>
                                </div>
                            </div>


                            {/* Decorative Glow */}
                            <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 blur-[80px] rounded-full" />
                            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-teal-500/10 blur-[80px] rounded-full" />
                        </div>

                    </motion.div>
                </div>
            </div >
        </section >
    );
}

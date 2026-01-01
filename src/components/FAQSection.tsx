"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
    {
        question: "How does the AI analyze my resume?",
        answer: "Our advanced AI uses Natural Language Processing (NLP) to scan your resume exactly like modern ATS systems do. It identifies key skills, experience gaps, and formatting issues, then provides actionable suggestions to improve your ranking."
    },
    {
        question: "Is my data secure and private?",
        answer: "Absolutely. We take privacy seriously. Your resumes are processed securely and are never shared with third parties. You have full control over your data and can delete any uploaded documents at any time."
    },
    {
        question: "Can I download my optimized resume as a PDF?",
        answer: "Yes! Once you've optimized your resume using our AI suggestions or built a new one from scratch, you can download a perfectly formatted, ATS-friendly PDF ready for your next job application."
    },
    {
        question: "Does this work for all industries?",
        answer: "ATSense is designed to be industry-agnostic. Whether you're in Tech, Healthcare, Finance, or Creative fields, our AI understands the fundamental formatting and keyword structures that ATS systems look for across all sectors."
    },
    {
        question: "What is an ATS, and why does it matter?",
        answer: "An Applicant Tracking System (ATS) is software used by employers to filter and rank resumes. Over 75% of resumes are rejected before a human even sees them. ATSense helps you 'beat' these systems by ensuring your resume is correctly parsed and highly ranked."
    }
];

export function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-16 relative overflow-hidden scroll-mt-24">
            {/* Background Decorations */}
            <motion.div
                animate={{
                    opacity: [0.03, 0.08, 0.03],
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none"
            />

            <div className="container mx-auto px-6 max-w-4xl relative z-10">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-bold mb-6"
                    >
                        <HelpCircle className="w-4 h-4" />
                        Common Questions
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Everything you need <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">to know</span>
                    </motion.h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className={`w-full text-left p-6 rounded-3xl border transition-all duration-300 cursor-pointer ${openIndex === index
                                    ? "bg-zinc-900/60 border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.05)]"
                                    : "bg-zinc-900/30 border-white/5 hover:border-white/10"
                                    }`}
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <h3 className={`text-lg font-bold transition-colors ${openIndex === index ? "text-emerald-400" : "text-white"
                                        }`}>
                                        {faq.question}
                                    </h3>
                                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${openIndex === index ? "bg-emerald-500 text-zinc-950 rotate-180" : "bg-white/5 text-zinc-400"
                                        }`}>
                                        <ChevronDown className="w-5 h-5" />
                                    </div>
                                </div>
                                <AnimatePresence>
                                    {openIndex === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0, marginTop: 0 }}
                                            animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                                            exit={{ height: 0, opacity: 0, marginTop: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                        >
                                            <p className="text-zinc-400 leading-relaxed">
                                                {faq.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

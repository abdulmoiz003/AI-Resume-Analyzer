"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { ResumeUploader } from "@/components/analysis/ResumeUploader";
import { AnalysisDashboard } from "@/components/analysis/AnalysisDashboard";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AnalyzePage() {
    const [analysisData, setAnalysisData] = useState<any>(null);

    const handleAnalysisComplete = (data: any) => {
        setAnalysisData(data);
        // Scroll to results
        setTimeout(() => {
            window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
        }, 100);
    };

    const handleReset = () => {
        setAnalysisData(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <main className="min-h-screen text-white relative">
            <BackgroundEffects />
            <Header />

            <div className="pt-32 pb-20 relative z-10">
                <div className="container mx-auto px-6">
                    {/* Back Button */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="mb-8"
                    >
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Home
                        </Link>
                    </motion.div>

                    {/* Header */}
                    {!analysisData && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center mb-12"
                        >
                            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-400">
                                Analyze Your Resume
                            </h1>
                            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
                                Upload your resume and get instant AI-powered feedback on ATS compatibility,
                                keyword optimization, and content quality.
                            </p>
                        </motion.div>
                    )}

                    {/* Upload Section */}
                    {!analysisData ? (
                        <ResumeUploader onAnalysisComplete={handleAnalysisComplete} />
                    ) : (
                        <>
                            {/* Analysis Results */}
                            <AnalysisDashboard
                                analysis={analysisData.analysis}
                                resumeText={analysisData.resumeText}
                                metadata={analysisData.metadata}
                            />

                            {/* Analyze Another Button */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.7 }}
                                className="text-center mt-12"
                            >
                                <button
                                    onClick={handleReset}
                                    className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-all duration-300 border border-white/10"
                                >
                                    Analyze Another Resume
                                </button>
                            </motion.div>
                        </>
                    )}
                </div>
            </div>

            <Footer />
        </main>
    );
}

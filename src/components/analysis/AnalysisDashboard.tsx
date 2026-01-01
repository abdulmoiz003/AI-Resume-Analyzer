"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, AlertTriangle, TrendingUp, Target, Zap, FileText } from "lucide-react";
import type { AnalysisResult } from "@/lib/ai/gemini";

import { RewriterPanel } from "@/components/rewriter/RewriterPanel";

interface AnalysisDashboardProps {
    analysis: AnalysisResult;
    resumeText: string;
    metadata?: {
        fileName: string;
        analyzedAt: string;
    };
}

export function AnalysisDashboard({ analysis, resumeText, metadata }: AnalysisDashboardProps) {
    const [isRewriterOpen, setIsRewriterOpen] = useState(false);
    const [textToRewrite, setTextToRewrite] = useState("");

    // Auto-update text in panel when opening
    const handleRewrite = (text: string) => {
        setTextToRewrite(text);
        setIsRewriterOpen(true);
    };

    const getScoreColor = (score: number) => {
        if (score >= 80) return "text-emerald-400";
        if (score >= 60) return "text-yellow-400";
        return "text-red-400";
    };

    const getScoreGradient = (score: number) => {
        if (score >= 80) return "from-emerald-500 to-teal-400";
        if (score >= 60) return "from-yellow-500 to-orange-400";
        return "from-red-500 to-orange-500";
    };

    return (
        <div className="w-full max-w-6xl mx-auto space-y-8">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
            >
                <h2 className="text-4xl font-bold text-white mb-4">
                    Analysis Complete!
                </h2>
                {metadata && (
                    <p className="text-zinc-400">
                        {metadata.fileName} • Analyzed {new Date(metadata.analyzedAt).toLocaleString()}
                    </p>
                )}
            </motion.div>

            {/* ATS Score - Hero Section */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="relative rounded-3xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] border border-white/10 p-12 overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent" />
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex-1 text-center md:text-left">
                        <h3 className="text-2xl font-bold text-white mb-2">ATS Compatibility Score</h3>
                        <p className="text-zinc-400 mb-6">{analysis.overallFeedback}</p>
                        <div className="flex flex-wrap gap-3">
                            <span className="px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold">
                                {analysis.strengths.length} Strengths
                            </span>
                            <span className="px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-semibold">
                                {analysis.weaknesses.length} Areas to Improve
                            </span>
                        </div>
                    </div>
                    <div className="relative">
                        <svg className="w-48 h-48 transform -rotate-90">
                            <circle
                                cx="96"
                                cy="96"
                                r="88"
                                stroke="currentColor"
                                strokeWidth="12"
                                fill="transparent"
                                className="text-white/10"
                            />
                            <motion.circle
                                cx="96"
                                cy="96"
                                r="88"
                                stroke="url(#scoreGradient)"
                                strokeWidth="12"
                                fill="transparent"
                                strokeDasharray={553}
                                strokeDashoffset={553 - (553 * analysis.atsScore) / 100}
                                strokeLinecap="round"
                                initial={{ strokeDashoffset: 553 }}
                                animate={{ strokeDashoffset: 553 - (553 * analysis.atsScore) / 100 }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                            />
                            <defs>
                                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" className={analysis.atsScore >= 80 ? "stop-emerald-500" : analysis.atsScore >= 60 ? "stop-yellow-500" : "stop-red-500"} />
                                    <stop offset="100%" className={analysis.atsScore >= 80 ? "stop-teal-400" : analysis.atsScore >= 60 ? "stop-orange-400" : "stop-orange-500"} />
                                </linearGradient>
                            </defs>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className={`text-5xl font-bold ${getScoreColor(analysis.atsScore)}`}>
                                {analysis.atsScore}
                            </span>
                            <span className="text-sm text-zinc-400 mt-1">out of 100</span>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Strengths & Weaknesses */}
            <div className="grid md:grid-cols-2 gap-6">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="rounded-2xl bg-white/[0.03] border border-white/10 p-6"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white">Strengths</h3>
                    </div>
                    <ul className="space-y-3">
                        {analysis.strengths.map((strength, i) => (
                            <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                                {strength}
                            </li>
                        ))}
                    </ul>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="rounded-2xl bg-white/[0.03] border border-white/10 p-6"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                            <XCircle className="w-5 h-5 text-red-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white">Areas to Improve</h3>
                    </div>
                    <ul className="space-y-3">
                        {analysis.weaknesses.map((weakness, i) => (
                            <li key={i} className="flex items-start gap-3 text-sm text-zinc-300 group">
                                <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                                <span className="flex-1">{weakness}</span>
                                <button
                                    onClick={() => handleRewrite(weakness)}
                                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-all text-xs font-semibold whitespace-nowrap"
                                    title="Rewrite with AI"
                                >
                                    <Zap className="w-3.5 h-3.5" />
                                    Rewrite
                                </button>
                            </li>
                        ))}
                    </ul>
                </motion.div>
            </div>

            {/* Section Scores */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="rounded-2xl bg-white/[0.03] border border-white/10 p-6"
            >
                <h3 className="text-xl font-bold text-white mb-6">Section Analysis</h3>
                <div className="grid md:grid-cols-2 gap-6">
                    {Object.entries(analysis.sections).map(([section, data], i) => (
                        <div key={section} className="space-y-3">
                            <div className="flex items-center justify-between">
                                <h4 className="text-sm font-semibold text-white capitalize">{section}</h4>
                                <span className={`text-sm font-bold ${getScoreColor(data.score)}`}>
                                    {data.score}/100
                                </span>
                            </div>
                            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                                <motion.div
                                    className={`h-full bg-gradient-to-r ${getScoreGradient(data.score)}`}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${data.score}%` }}
                                    transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                                />
                            </div>
                            <p className="text-xs text-zinc-400">{data.feedback}</p>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* Keywords */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="rounded-2xl bg-white/[0.03] border border-white/10 p-6"
            >
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-teal-500/10 flex items-center justify-center">
                        <Target className="w-5 h-5 text-teal-400" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white">Keyword Analysis</h3>
                        <p className="text-sm text-zinc-400">Density: {analysis.keywords.density}%</p>
                    </div>
                </div>
                <div className="space-y-4">
                    <div>
                        <h4 className="text-sm font-semibold text-emerald-400 mb-3">Found Keywords</h4>
                        <div className="flex flex-wrap gap-2">
                            {analysis.keywords.found.map((kw, i) => (
                                <span
                                    key={i}
                                    className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs rounded-full border border-emerald-500/20"
                                >
                                    {kw}
                                </span>
                            ))}
                        </div>
                    </div>
                    {analysis.keywords.missing.length > 0 && (
                        <div>
                            <h4 className="text-sm font-semibold text-red-400 mb-3">Missing Keywords</h4>
                            <div className="flex flex-wrap gap-2">
                                {analysis.keywords.missing.map((kw, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1 bg-red-500/10 text-red-400 text-xs rounded-full border border-red-500/20"
                                    >
                                        {kw}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </motion.div>

            {/* Suggestions */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="rounded-2xl bg-white/[0.03] border border-white/10 p-6"
            >
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                        <Zap className="w-5 h-5 text-yellow-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white">Improvement Suggestions</h3>
                </div>
                <div className="space-y-4">
                    {analysis.suggestions.map((suggestion, i) => (
                        <div
                            key={i}
                            className={`p-4 rounded-xl border ${suggestion.priority === "high"
                                ? "bg-red-500/5 border-red-500/20"
                                : suggestion.priority === "medium"
                                    ? "bg-yellow-500/5 border-yellow-500/20"
                                    : "bg-blue-500/5 border-blue-500/20"
                                }`}
                        >
                            <div className="flex items-start gap-3">
                                <AlertTriangle
                                    className={`w-5 h-5 flex-shrink-0 mt-0.5 ${suggestion.priority === "high"
                                        ? "text-red-400"
                                        : suggestion.priority === "medium"
                                            ? "text-yellow-400"
                                            : "text-blue-400"
                                        }`}
                                />
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xs font-semibold text-white uppercase">
                                            {suggestion.category}
                                        </span>
                                        <span
                                            className={`text-xs px-2 py-0.5 rounded-full ${suggestion.priority === "high"
                                                ? "bg-red-500/20 text-red-300"
                                                : suggestion.priority === "medium"
                                                    ? "bg-yellow-500/20 text-yellow-300"
                                                    : "bg-blue-500/20 text-blue-300"
                                                }`}
                                        >
                                            {suggestion.priority} priority
                                        </span>
                                    </div>
                                    <p className="text-sm text-zinc-300 mb-2">{suggestion.description}</p>
                                    {suggestion.example && (
                                        <div className="mt-2 p-3 rounded-lg bg-white/5 border border-white/10">
                                            <p className="text-xs text-zinc-400 mb-1">Example:</p>
                                            <p className="text-sm text-zinc-300 italic">{suggestion.example}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-4 justify-center"
            >
                <button
                    onClick={() => handleRewrite(resumeText)}
                    className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold rounded-xl transition-all duration-300 flex items-center gap-2 shadow-lg shadow-emerald-500/20"
                >
                    <FileText className="w-5 h-5" />
                    Rewrite Resume with AI
                </button>
                <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-all duration-300 flex items-center gap-2 border border-white/10">
                    <TrendingUp className="w-5 h-5" />
                    View Detailed Report
                </button>
            </motion.div>

            {/* Rewriter Panel */}
            <RewriterPanel
                isOpen={isRewriterOpen}
                onClose={() => setIsRewriterOpen(false)}
                initialText={textToRewrite}
            />
        </div>
    );
}

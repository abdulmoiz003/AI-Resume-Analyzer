"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Wand2, Copy, Check, ChevronRight, RefreshCw, Loader2 } from "lucide-react";

interface RewriterPanelProps {
    isOpen: boolean;
    onClose: () => void;
    initialText: string;
    context?: string;
}

export function RewriterPanel({ isOpen, onClose, initialText, context }: RewriterPanelProps) {
    const [originalText, setOriginalText] = useState(initialText);
    const [tone, setTone] = useState<"professional" | "creative" | "executive" | "concise">("professional");
    const [rewrites, setRewrites] = useState<string[]>([]);
    const [isRewriting, setIsRewriting] = useState(false);
    const [selectedRewrite, setSelectedRewrite] = useState<number | null>(null);
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

    const handleRewrite = async () => {
        setIsRewriting(true);
        setRewrites([]);
        setSelectedRewrite(null);

        try {
            const response = await fetch("/api/rewrite", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    text: originalText,
                    type: tone,
                    context
                }),
            });

            const data = await response.json();
            if (data.success) {
                setRewrites(data.rewrites);
            }
        } catch (error) {
            console.error("Rewrite failed:", error);
        } finally {
            setIsRewriting(false);
        }
    };

    const handleCopy = (text: string, index: number) => {
        navigator.clipboard.writeText(text);
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    {/* Sliding Panel */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 30, stiffness: 300 }}
                        className="fixed right-0 top-0 h-full w-full max-w-lg bg-zinc-900 border-l border-white/10 shadow-2xl z-50 flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-white/10">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                                    <Wand2 className="w-5 h-5 text-emerald-400" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-white">AI Rewriter</h2>
                                    <p className="text-sm text-zinc-400">Optimize your content instantly</p>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-white/5 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5 text-zinc-400 hover:text-white" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {/* Input */}
                            <div className="space-y-3">
                                <label className="text-sm font-medium text-zinc-300">Original Text</label>
                                <textarea
                                    value={originalText}
                                    onChange={(e) => setOriginalText(e.target.value)}
                                    className="w-full h-32 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 resize-none transition-colors"
                                    placeholder="Paste text to rewrite..."
                                />
                            </div>

                            {/* Options */}
                            <div className="space-y-3">
                                <label className="text-sm font-medium text-zinc-300">Select Tone</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {(["professional", "creative", "executive", "concise"] as const).map((t) => (
                                        <button
                                            key={t}
                                            onClick={() => setTone(t)}
                                            className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${tone === t
                                                ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
                                                : "bg-white/5 border-white/10 text-zinc-400 hover:bg-white/10 hover:text-zinc-200"
                                                }`}
                                        >
                                            {t.charAt(0).toUpperCase() + t.slice(1)}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Action */}
                            <button
                                onClick={handleRewrite}
                                disabled={isRewriting || !originalText.trim()}
                                className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-600/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                            >
                                {isRewriting ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Rewriting...
                                    </>
                                ) : (
                                    <>
                                        <Wand2 className="w-5 h-5" />
                                        Rewrite with AI
                                    </>
                                )}
                            </button>

                            {/* Results */}
                            {rewrites.length > 0 && (
                                <div className="space-y-4 pt-6 border-t border-white/10">
                                    <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-wider">
                                        Generated Options
                                    </h3>
                                    <div className="space-y-4">
                                        {rewrites.map((rewrite, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: i * 0.1 }}
                                                className={`group relative p-4 rounded-xl border transition-all ${selectedRewrite === i
                                                    ? "bg-emerald-500/10 border-emerald-500/30"
                                                    : "bg-white/[0.02] border-white/10 hover:bg-white/[0.05]"
                                                    }`}
                                                onClick={() => setSelectedRewrite(i)}
                                            >
                                                <p className="text-zinc-300 text-sm leading-relaxed pr-8">
                                                    {rewrite}
                                                </p>

                                                <div className="absolute top-4 right-4 flex gap-2">
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleCopy(rewrite, i);
                                                        }}
                                                        className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                                                        title="Copy text"
                                                    >
                                                        {copiedIndex === i ? (
                                                            <Check className="w-4 h-4 text-emerald-400" />
                                                        ) : (
                                                            <Copy className="w-4 h-4" />
                                                        )}
                                                    </button>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

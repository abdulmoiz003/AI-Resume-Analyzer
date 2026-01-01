"use client";

import { useState, useCallback } from "react";
import { Upload, FileText, AlertCircle, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ResumeUploaderProps {
    onAnalysisComplete: (analysis: any) => void;
}

export function ResumeUploader({ onAnalysisComplete }: ResumeUploaderProps) {
    const [file, setFile] = useState<File | null>(null);
    const [jobDescription, setJobDescription] = useState("");
    const [isDragging, setIsDragging] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [progress, setProgress] = useState(0);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile) {
            validateAndSetFile(droppedFile);
        }
    }, []);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            validateAndSetFile(selectedFile);
        }
    };

    const validateAndSetFile = (selectedFile: File) => {
        setError(null);

        // Validate file type
        const validTypes = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
        if (!validTypes.includes(selectedFile.type)) {
            setError("Please upload a PDF or DOCX file");
            return;
        }

        // Validate file size (10MB)
        if (selectedFile.size > 10 * 1024 * 1024) {
            setError("File size must be less than 10MB");
            return;
        }

        setFile(selectedFile);
    };

    const handleAnalyze = async () => {
        if (!file) return;

        setIsAnalyzing(true);
        setError(null);
        setProgress(0);

        const formData = new FormData();
        formData.append("file", file);
        if (jobDescription.trim()) {
            formData.append("jobDescription", jobDescription);
        }

        try {
            // Simulate progress
            const progressInterval = setInterval(() => {
                setProgress(prev => Math.min(prev + 10, 90));
            }, 500);

            const response = await fetch("/api/analyze", {
                method: "POST",
                body: formData,
            });

            clearInterval(progressInterval);
            setProgress(100);

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.details || errorData.error || "Analysis failed");
            }

            const data = await response.json();
            onAnalysisComplete(data);

        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to analyze resume");
            setProgress(0);
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto space-y-6">
            {/* File Upload Area */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={`relative border-2 border-dashed rounded-3xl p-12 transition-all duration-300 ${isDragging
                    ? "border-emerald-500 bg-emerald-500/10"
                    : file
                        ? "border-emerald-500/50 bg-emerald-500/5"
                        : "border-white/20 bg-white/[0.02] hover:border-white/30"
                    }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    id="resume-upload"
                    accept=".pdf,.docx"
                    onChange={handleFileSelect}
                    className="hidden"
                />

                <label
                    htmlFor="resume-upload"
                    className="flex flex-col items-center justify-center cursor-pointer"
                >
                    {file ? (
                        <div className="text-center">
                            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
                                <FileText className="w-8 h-8 text-emerald-400" />
                            </div>
                            <p className="text-lg font-semibold text-white mb-2">{file.name}</p>
                            <p className="text-sm text-zinc-400">
                                {(file.size / 1024 / 1024).toFixed(2)} MB • {file.type.includes("pdf") ? "PDF" : "DOCX"}
                            </p>
                            <button
                                onClick={(e) => {
                                    e.preventDefault();
                                    setFile(null);
                                }}
                                className="mt-4 text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
                            >
                                Choose different file
                            </button>
                        </div>
                    ) : (
                        <div className="text-center">
                            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 flex items-center justify-center">
                                <Upload className="w-8 h-8 text-zinc-400" />
                            </div>
                            <p className="text-lg font-semibold text-white mb-2">
                                Drop your resume here or click to browse
                            </p>
                            <p className="text-sm text-zinc-400">
                                Supports PDF and DOCX files up to 10MB
                            </p>
                        </div>
                    )}
                </label>
            </motion.div>

            {/* Job Description (Optional) */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="space-y-3"
            >
                <label htmlFor="job-description" className="block text-sm font-medium text-zinc-300">
                    Job Description (Optional)
                </label>
                <textarea
                    id="job-description"
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Paste the job description here to get tailored analysis and keyword matching..."
                    rows={6}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500/50 transition-colors resize-none"
                />
            </motion.div>

            {/* Error Message */}
            <AnimatePresence>
                {error && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20"
                    >
                        <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-red-300">{error}</p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Analyze Button */}
            <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                onClick={handleAnalyze}
                disabled={!file || isAnalyzing}
                className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 ${!file || isAnalyzing
                    ? "bg-white/10 text-zinc-500 cursor-not-allowed"
                    : "bg-emerald-500 hover:bg-emerald-400 text-zinc-950 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40"
                    }`}
            >
                {isAnalyzing ? (
                    <>
                        <div className="w-5 h-5 border-2 border-zinc-950/20 border-t-zinc-950 rounded-full animate-spin" />
                        Analyzing... {progress}%
                    </>
                ) : (
                    <>
                        <CheckCircle2 className="w-5 h-5" />
                        Analyze Resume
                    </>
                )}
            </motion.button>

            {/* Progress Bar */}
            {isAnalyzing && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="w-full h-2 bg-white/10 rounded-full overflow-hidden"
                >
                    <motion.div
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-400"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </motion.div>
            )}
        </div>
    );
}

"use client";

import { BuilderForm } from "@/components/builder/BuilderForm";
import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function BuilderContent() {
    const searchParams = useSearchParams();
    const templateId = searchParams.get('template');

    const templateNames: Record<string, string> = {
        modern: "Modern Professional",
        classic: "Classic Executive",
        minimal: "Minimal Clean",
        creative: "Creative Bold"
    };

    return (
        <main className="min-h-screen bg-[#09090b] text-white pt-24 pb-20">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-3xl mx-auto text-center mb-12"
                >
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        Build Your Resume
                    </h1>
                    <p className="text-xl text-gray-400">
                        {templateId && templateNames[templateId]
                            ? `Using ${templateNames[templateId]} template`
                            : "Let AI craft the perfect resume for your dream job."}
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    <BuilderForm />
                </div>
            </div>
        </main>
    );
}

export default function BuilderPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#09090b] flex items-center justify-center"><div className="text-white">Loading...</div></div>}>
            <BuilderContent />
        </Suspense>
    );
}

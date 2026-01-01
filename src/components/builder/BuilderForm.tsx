"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ChevronRight, ChevronLeft, Sparkles, CheckCircle2 } from "lucide-react";

type Step = 1 | 2 | 3;

export function BuilderForm() {
    const [step, setStep] = useState<Step>(1);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        experience: "",
        targetRole: "",
        targetCompany: "",
        jobDescription: ""
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleNext = () => setStep(prev => (prev < 3 ? prev + 1 as Step : prev));
    const handleBack = () => setStep(prev => (prev > 1 ? prev - 1 as Step : prev));

    const handleSubmit = async () => {
        setIsLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 3000));
        setIsLoading(false);
        // Handle success (e.g., redirect or show result)
        alert("Resume Generated! (Mock)");
    };

    return (
        <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm relative overflow-hidden">
            {/* Progress Bar */}
            <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
                <motion.div
                    className="h-full bg-emerald-500"
                    initial={{ width: "33%" }}
                    animate={{ width: `${(step / 3) * 100}%` }}
                    transition={{ duration: 0.3 }}
                />
            </div>

            <div className="mb-8 flex justify-between items-center text-sm text-gray-400">
                <span className={step >= 1 ? "text-emerald-400 font-medium" : ""}>1. Personal Details</span>
                <span className={step >= 2 ? "text-emerald-400 font-medium" : ""}>2. Target Job</span>
                <span className={step >= 3 ? "text-emerald-400 font-medium" : ""}>3. Generate</span>
            </div>

            <AnimatePresence mode="wait">
                {step === 1 && (
                    <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <h2 className="text-2xl font-semibold text-white mb-6">Tell us about yourself</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="fullName" className="text-gray-300">Full Name</Label>
                                <Input
                                    id="fullName"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleInputChange}
                                    className="bg-zinc-950/50 border-white/10 text-white focus:border-emerald-500/50"
                                    placeholder="Alice Hart"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-gray-300">Email</Label>
                                <Input
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="bg-zinc-950/50 border-white/10 text-white focus:border-emerald-500/50"
                                    placeholder="alice@example.com"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone" className="text-gray-300">Phone</Label>
                                <Input
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    className="bg-zinc-950/50 border-white/10 text-white focus:border-emerald-500/50"
                                    placeholder="+1 (555) 000-0000"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="experience" className="text-gray-300">Experience Summary</Label>
                            <Textarea
                                id="experience"
                                name="experience"
                                value={formData.experience}
                                onChange={handleInputChange}
                                className="bg-zinc-950/50 border-white/10 text-white focus:border-emerald-500/50 min-h-[150px]"
                                placeholder="Briefly describe your key experience, skills, and achievements..."
                            />
                        </div>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <h2 className="text-2xl font-semibold text-white mb-6">Target Job Details</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="targetRole" className="text-gray-300">Target Role</Label>
                                <Input
                                    id="targetRole"
                                    name="targetRole"
                                    value={formData.targetRole}
                                    onChange={handleInputChange}
                                    className="bg-zinc-950/50 border-white/10 text-white focus:border-emerald-500/50"
                                    placeholder="Senior Frontend Developer"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="targetCompany" className="text-gray-300">Target Company (Optional)</Label>
                                <Input
                                    id="targetCompany"
                                    name="targetCompany"
                                    value={formData.targetCompany}
                                    onChange={handleInputChange}
                                    className="bg-zinc-950/50 border-white/10 text-white focus:border-emerald-500/50"
                                    placeholder="Google, Amazon, etc."
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="jobDescription" className="text-gray-300">Job Description</Label>
                            <Textarea
                                id="jobDescription"
                                name="jobDescription"
                                value={formData.jobDescription}
                                onChange={handleInputChange}
                                className="bg-zinc-950/50 border-white/10 text-white focus:border-emerald-500/50 min-h-[200px]"
                                placeholder="Paste the job description here..."
                            />
                        </div>
                    </motion.div>
                )}

                {step === 3 && (
                    <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="text-center py-12"
                    >
                        <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Sparkles className="w-10 h-10 text-emerald-500" />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-4">Ready to Generate?</h2>
                        <p className="text-gray-400 max-w-md mx-auto mb-8">
                            Our AI will analyze your details and the job description to craft a perfectly tailored resume.
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="flex justify-between mt-12 pt-6 border-t border-white/10">
                {step > 1 ? (
                    <Button
                        variant="ghost"
                        onClick={handleBack}
                        className="text-gray-400 hover:text-white hover:bg-white/5"
                    >
                        <ChevronLeft className="w-4 h-4 mr-2" />
                        Back
                    </Button>
                ) : (
                    <div />
                )}

                {step < 3 ? (
                    <Button
                        onClick={handleNext}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white"
                    >
                        Next Step
                        <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                ) : (
                    <Button
                        onClick={handleSubmit}
                        disabled={isLoading}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white min-w-[160px]"
                    >
                        {isLoading ? (
                            <>
                                <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                                Generating...
                            </>
                        ) : (
                            <>
                                Generate Resume
                                <Sparkles className="w-4 h-4 ml-2" />
                            </>
                        )}
                    </Button>
                )}
            </div>
        </div>
    );
}

"use client";

import Link from "next/link";
import { Twitter, Linkedin, Github, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="relative border-t border-white/10 bg-black/20 backdrop-blur-xl">
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Section */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 bg-emerald-500/10 rounded-xl overflow-hidden flex items-center justify-center border border-emerald-500/20">
                                <img src="/atsense-logo.png" alt="ATSense Logo" className="w-8 h-8 object-contain" />
                            </div>
                            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-400 tracking-tight">
                                ATSense
                            </span>
                        </div>
                        <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                            AI-powered resume analysis to help you land your dream job.
                        </p>
                        <div className="flex items-center gap-4">
                            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-500/30 flex items-center justify-center transition-all duration-300 group">
                                <Twitter className="w-4 h-4 text-zinc-400 group-hover:text-emerald-400 transition-colors" />
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-500/30 flex items-center justify-center transition-all duration-300 group">
                                <Linkedin className="w-4 h-4 text-zinc-400 group-hover:text-emerald-400 transition-colors" />
                            </a>
                            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-500/30 flex items-center justify-center transition-all duration-300 group">
                                <Github className="w-4 h-4 text-zinc-400 group-hover:text-emerald-400 transition-colors" />
                            </a>
                        </div>
                    </div>

                    {/* Product Section */}
                    <div>
                        <h3 className="text-white font-bold text-sm mb-4">Product</h3>
                        <ul className="space-y-3">
                            <li>
                                <Link href="#features" className="text-zinc-400 hover:text-emerald-400 text-sm transition-colors">
                                    Resume Analyzer
                                </Link>
                            </li>
                            <li>
                                <Link href="#features" className="text-zinc-400 hover:text-emerald-400 text-sm transition-colors">
                                    ATS Checker
                                </Link>
                            </li>
                            <li>
                                <Link href="#features" className="text-zinc-400 hover:text-emerald-400 text-sm transition-colors">
                                    Keyword Optimizer
                                </Link>
                            </li>
                            <li>
                                <Link href="#templates" className="text-zinc-400 hover:text-emerald-400 text-sm transition-colors">
                                    Resume Templates
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Company Section */}
                    <div>
                        <h3 className="text-white font-bold text-sm mb-4">Company</h3>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/about" className="text-zinc-400 hover:text-emerald-400 text-sm transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-zinc-400 hover:text-emerald-400 text-sm transition-colors">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Legal Section */}
                    <div>
                        <h3 className="text-white font-bold text-sm mb-4">Legal</h3>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/privacy" className="text-zinc-400 hover:text-emerald-400 text-sm transition-colors">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/terms" className="text-zinc-400 hover:text-emerald-400 text-sm transition-colors">
                                    Terms of Service
                                </Link>
                            </li>
                            <li>
                                <Link href="/cookies" className="text-zinc-400 hover:text-emerald-400 text-sm transition-colors">
                                    Cookie Policy
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-zinc-500 text-sm">
                        © {new Date().getFullYear()} ATSense. All rights reserved.
                    </p>
                    <a href="mailto:hello@atsense.com" className="flex items-center gap-2 text-zinc-400 hover:text-emerald-400 text-sm transition-colors group">
                        <Mail className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        hello@atsense.com
                    </a>
                </div>
            </div>
        </footer>
    );
}

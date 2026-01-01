"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { motion } from "framer-motion";

export default function PrivacyPage() {
    return (
        <main className="min-h-screen text-white relative">
            <BackgroundEffects />
            <Header />

            <div className="pt-32 pb-20 relative z-10">
                <div className="container mx-auto px-6 max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-400">
                            Privacy Policy
                        </h1>
                        <p className="text-zinc-400 mb-8">Last updated: December 27, 2025</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="space-y-8 text-zinc-300 leading-relaxed"
                    >
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
                            <p>
                                At ATSense, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our resume analysis and optimization platform.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">2. Information We Collect</h2>
                            <h3 className="text-xl font-semibold text-emerald-400 mb-3">Personal Information</h3>
                            <p className="mb-4">
                                We collect information that you provide directly to us, including:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Name and contact information (email address, phone number)</li>
                                <li>Resume content and career information</li>
                                <li>Account credentials</li>
                                <li>Payment information (processed securely through third-party providers)</li>
                            </ul>

                            <h3 className="text-xl font-semibold text-emerald-400 mb-3 mt-6">Automatically Collected Information</h3>
                            <p className="mb-4">
                                When you use our services, we automatically collect:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Device information and IP address</li>
                                <li>Browser type and version</li>
                                <li>Usage data and analytics</li>
                                <li>Cookies and similar tracking technologies</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">3. How We Use Your Information</h2>
                            <p className="mb-4">We use your information to:</p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Provide, maintain, and improve our AI-powered resume analysis services</li>
                                <li>Process your transactions and send related information</li>
                                <li>Send you technical notices, updates, and support messages</li>
                                <li>Respond to your comments and questions</li>
                                <li>Analyze usage patterns to improve user experience</li>
                                <li>Detect, prevent, and address technical issues and fraudulent activity</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">4. Data Sharing and Disclosure</h2>
                            <p className="mb-4">
                                We do not sell your personal information. We may share your information only in the following circumstances:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li><strong>With your consent:</strong> When you explicitly agree to share your information</li>
                                <li><strong>Service providers:</strong> With third-party vendors who perform services on our behalf</li>
                                <li><strong>Legal requirements:</strong> When required by law or to protect our rights</li>
                                <li><strong>Business transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">5. Data Security</h2>
                            <p>
                                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">6. Your Rights</h2>
                            <p className="mb-4">You have the right to:</p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Access, update, or delete your personal information</li>
                                <li>Object to processing of your personal information</li>
                                <li>Request restriction of processing your personal information</li>
                                <li>Data portability</li>
                                <li>Withdraw consent at any time</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">7. Data Retention</h2>
                            <p>
                                We retain your personal information for as long as necessary to provide our services and fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required by law.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">8. Contact Us</h2>
                            <p>
                                If you have questions about this Privacy Policy, please contact us at:{" "}
                                <a href="mailto:privacy@atsense.com" className="text-emerald-400 hover:text-emerald-300">
                                    privacy@atsense.com
                                </a>
                            </p>
                        </section>
                    </motion.div>
                </div>
            </div>

            <Footer />
        </main>
    );
}

"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { motion } from "framer-motion";

export default function TermsPage() {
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
                            Terms of Service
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
                            <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
                            <p>
                                By accessing and using ATSense ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these Terms of Service, please do not use the Service.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">2. Description of Service</h2>
                            <p>
                                ATSense provides AI-powered resume analysis, optimization, and creation tools designed to help job seekers improve their resumes for Applicant Tracking Systems (ATS) and recruiters. The Service includes resume scoring, keyword optimization, template selection, and AI-powered content suggestions.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">3. User Accounts</h2>
                            <h3 className="text-xl font-semibold text-emerald-400 mb-3">Account Creation</h3>
                            <p className="mb-4">
                                To access certain features, you must create an account. You agree to:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Provide accurate, current, and complete information</li>
                                <li>Maintain and update your information to keep it accurate</li>
                                <li>Maintain the security of your password</li>
                                <li>Accept responsibility for all activities under your account</li>
                                <li>Notify us immediately of any unauthorized use</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">4. Acceptable Use</h2>
                            <p className="mb-4">You agree not to:</p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Use the Service for any illegal purpose or in violation of any laws</li>
                                <li>Violate or infringe upon the rights of others</li>
                                <li>Transmit any harmful code, viruses, or malicious software</li>
                                <li>Attempt to gain unauthorized access to our systems</li>
                                <li>Interfere with or disrupt the Service or servers</li>
                                <li>Use automated systems to access the Service without permission</li>
                                <li>Resell or redistribute the Service without authorization</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">5. Intellectual Property</h2>
                            <h3 className="text-xl font-semibold text-emerald-400 mb-3">Our Content</h3>
                            <p className="mb-4">
                                The Service and its original content, features, and functionality are owned by ATSense and are protected by international copyright, trademark, and other intellectual property laws.
                            </p>
                            <h3 className="text-xl font-semibold text-emerald-400 mb-3">Your Content</h3>
                            <p>
                                You retain all rights to the content you upload to the Service (including your resume). By uploading content, you grant us a license to use, store, and process your content solely for the purpose of providing the Service.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">6. Payment Terms</h2>
                            <p className="mb-4">
                                Certain features of the Service may require payment. By purchasing a subscription or service:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>You agree to pay all fees associated with your selected plan</li>
                                <li>Subscriptions automatically renew unless cancelled</li>
                                <li>Refunds are provided according to our refund policy</li>
                                <li>We reserve the right to change pricing with notice</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">7. Disclaimers</h2>
                            <p className="mb-4">
                                THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND. We do not guarantee:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>That the Service will be uninterrupted or error-free</li>
                                <li>The accuracy or completeness of AI-generated content</li>
                                <li>That using our Service will result in job offers or interviews</li>
                                <li>That your resume will pass all ATS systems</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">8. Limitation of Liability</h2>
                            <p>
                                To the maximum extent permitted by law, ATSense shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the Service.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">9. Termination</h2>
                            <p>
                                We reserve the right to terminate or suspend your account and access to the Service immediately, without prior notice, for any reason, including breach of these Terms.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">10. Changes to Terms</h2>
                            <p>
                                We reserve the right to modify these Terms at any time. We will notify users of any material changes. Your continued use of the Service after changes constitutes acceptance of the new Terms.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">11. Contact Information</h2>
                            <p>
                                For questions about these Terms, please contact us at:{" "}
                                <a href="mailto:legal@atsense.com" className="text-emerald-400 hover:text-emerald-300">
                                    legal@atsense.com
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

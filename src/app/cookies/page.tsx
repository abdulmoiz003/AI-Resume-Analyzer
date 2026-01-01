"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { motion } from "framer-motion";

export default function CookiesPage() {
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
                            Cookie Policy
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
                            <h2 className="text-2xl font-bold text-white mb-4">1. What Are Cookies</h2>
                            <p>
                                Cookies are small text files that are placed on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our Service.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">2. How We Use Cookies</h2>
                            <p className="mb-4">We use cookies for several purposes:</p>

                            <h3 className="text-xl font-semibold text-emerald-400 mb-3">Essential Cookies</h3>
                            <p className="mb-4">
                                These cookies are necessary for the website to function properly. They enable core functionality such as:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4 mb-6">
                                <li>User authentication and account access</li>
                                <li>Security and fraud prevention</li>
                                <li>Session management</li>
                                <li>Load balancing</li>
                            </ul>

                            <h3 className="text-xl font-semibold text-emerald-400 mb-3">Analytics Cookies</h3>
                            <p className="mb-4">
                                These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4 mb-6">
                                <li>Pages visited and time spent on each page</li>
                                <li>Traffic sources and user navigation paths</li>
                                <li>Device and browser information</li>
                                <li>Error tracking and performance monitoring</li>
                            </ul>

                            <h3 className="text-xl font-semibold text-emerald-400 mb-3">Functionality Cookies</h3>
                            <p className="mb-4">
                                These cookies enable enhanced functionality and personalization:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4 mb-6">
                                <li>Remembering your preferences and settings</li>
                                <li>Language and region selection</li>
                                <li>Customized content and recommendations</li>
                                <li>Resume templates and saved progress</li>
                            </ul>

                            <h3 className="text-xl font-semibold text-emerald-400 mb-3">Marketing Cookies</h3>
                            <p className="mb-4">
                                These cookies track your online activity to help us deliver more relevant advertising:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Targeted advertising based on your interests</li>
                                <li>Measuring the effectiveness of marketing campaigns</li>
                                <li>Retargeting and remarketing</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">3. Third-Party Cookies</h2>
                            <p className="mb-4">
                                We may use third-party services that also set cookies on your device. These include:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li><strong>Google Analytics:</strong> For website analytics and performance tracking</li>
                                <li><strong>Payment Processors:</strong> For secure payment processing</li>
                                <li><strong>Social Media Platforms:</strong> For social sharing and authentication</li>
                                <li><strong>CDN Providers:</strong> For content delivery and performance optimization</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">4. Managing Cookies</h2>
                            <p className="mb-4">
                                You have the right to decide whether to accept or reject cookies. You can exercise your cookie preferences by:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
                                <li>Using our cookie consent tool when you first visit our website</li>
                                <li>Modifying your browser settings to block or delete cookies</li>
                                <li>Using browser plugins or extensions for cookie management</li>
                            </ul>
                            <p className="mb-4">
                                Please note that blocking certain cookies may impact your experience and limit the functionality of our Service.
                            </p>
                            <h3 className="text-xl font-semibold text-emerald-400 mb-3">Browser-Specific Instructions</h3>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li><strong>Chrome:</strong> Settings → Privacy and Security → Cookies and other site data</li>
                                <li><strong>Firefox:</strong> Settings → Privacy & Security → Cookies and Site Data</li>
                                <li><strong>Safari:</strong> Preferences → Privacy → Manage Website Data</li>
                                <li><strong>Edge:</strong> Settings → Cookies and site permissions → Manage and delete cookies</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">5. Cookie Duration</h2>
                            <p className="mb-4">Cookies may be either:</p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li><strong>Session Cookies:</strong> Temporary cookies that expire when you close your browser</li>
                                <li><strong>Persistent Cookies:</strong> Remain on your device for a set period or until manually deleted</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">6. Updates to This Policy</h2>
                            <p>
                                We may update this Cookie Policy from time to time to reflect changes in our practices or for legal, operational, or regulatory reasons. We encourage you to review this policy periodically.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">7. Contact Us</h2>
                            <p>
                                If you have questions about our use of cookies, please contact us at:{" "}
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

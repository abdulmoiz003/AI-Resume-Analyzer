"use client";

import { motion } from "framer-motion";

const companies = [
    { name: "Google", color: "hover:text-blue-400" },
    { name: "Microsoft", color: "hover:text-blue-500" },
    { name: "Amazon", color: "hover:text-orange-400" },
    { name: "Meta", color: "hover:text-blue-600" },
    { name: "Apple", color: "hover:text-gray-200" },
    { name: "KPMG", color: "hover:text-red-600" },
    { name: "Airbnb", color: "hover:text-rose-500" },
];

export function TrustedBy() {
    return (
        <section className="py-6 border-b border-white/5 bg-transparent relative z-10">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
                    <span className="text-zinc-500 font-medium text-sm uppercase tracking-[0.2em] whitespace-nowrap">
                        Our candidates have been hired at:
                    </span>

                    <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16">
                        {companies.map((company) => (
                            <motion.span
                                key={company.name}
                                whileHover={{ scale: 1.05, opacity: 1 }}
                                className="text-xl md:text-2xl font-bold text-zinc-400/60 hover:text-zinc-100 cursor-default transition-all duration-500"
                            >
                                {company.name}
                            </motion.span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

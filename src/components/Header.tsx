import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

export function Header() {
    return (
        <header className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/20 backdrop-blur-xl sticky top-0 z-50">
            <a href="/" className="flex items-center gap-3 group transition-all duration-300">
                <div className="w-10 h-10 bg-emerald-500/10 rounded-xl overflow-hidden flex items-center justify-center border border-emerald-500/20 group-hover:scale-105 group-hover:border-emerald-500/40 transition-all duration-300">
                    <img src="/atsense-logo.png" alt="ATSense Logo" className="w-8 h-8 object-contain" />
                </div>
                <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-teal-400 tracking-tight group-hover:opacity-80 transition-opacity">
                    ATSense
                </span>
            </a>
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
                <Link href="#templates" className="hover:text-emerald-400 transition-colors">Resume Templates</Link>
                <Link href="#features" className="hover:text-emerald-400 transition-colors">Features</Link>
                <Link href="#how-it-works" className="hover:text-emerald-400 transition-colors">How it Works</Link>
                <Link href="#faq" className="hover:text-emerald-400 transition-colors">FAQ</Link>
            </nav>
            <div className="flex items-center gap-4">
                <Button variant="ghost" className="hidden sm:flex hover:text-emerald-400 hover:bg-emerald-500/10 cursor-pointer">Sign In</Button>
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-500/20 cursor-pointer">Get Started</Button>
            </div>
        </header>
    );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                scrolled ? "bg-[#1e1d1d]/90 backdrop-blur-md py-4" : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* Logo matches site assets */}
                <Link href="/" className="relative w-[150px] h-[50px] z-50">
                    <Image
                        src="/assets/header_logo-BsmhYoJm.png"
                        alt="WLC Logo"
                        fill
                        className="object-contain"
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    {["Home", "About", "Events", "Gallery", "Contact"].map((item) => (
                        <Link
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-white font-sans font-bold text-sm tracking-widest hover:text-[#e9c971] transition-colors uppercase"
                        >
                            {item}
                        </Link>
                    ))}
                    <button className="px-6 py-2 border border-[#e9c971] text-[#e9c971] font-bold tracking-widest rounded-full hover:bg-[#e9c971] hover:text-[#1e1d1d] transition-all uppercase text-xs">
                        Join Us
                    </button>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white z-50 relative"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                        </svg>
                    )}
                </button>

                {/* Mobile Menu Overlay */}
                <div className={cn(
                    "fixed inset-0 bg-[#1e1d1d] z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-500 ease-in-out md:hidden",
                    mobileMenuOpen ? "translate-x-0" : "translate-x-full"
                )}>
                    {/* Background Asset */}
                    <div className="absolute inset-0 z-[-1] opacity-20">
                        <Image
                            src="/assets/headerArrowBgMob-BNIrPA5a.png"
                            alt="Mobile Nav Background"
                            fill
                            className="object-cover"
                        />
                    </div>

                    {["Home", "About", "Events", "Gallery", "Contact"].map((item) => (
                        <Link
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-white font-serif text-3xl hover:text-[#e9c971] transition-colors"
                        >
                            {item}
                        </Link>
                    ))}

                    <button className="mt-8 px-10 py-3 bg-[#a20d28] text-white font-bold tracking-widest rounded-full uppercase text-sm">
                        Join Us
                    </button>
                </div>
            </div>
        </header>
    );
}

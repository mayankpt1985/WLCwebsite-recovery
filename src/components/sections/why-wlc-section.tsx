"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

export function WhyWLCSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        // Text Reveal
        gsap.from(textRef.current, {
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 70%",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

        // Image Parallax
        gsap.from(imageRef.current, {
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            },
            y: 50,
            ease: "none"
        });

    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="relative py-[5em] bg-[#1e1d1d] text-white overflow-hidden">
            {/* Background Texture/Gradient if needed */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-black/20 to-transparent pointer-events-none" />

            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">

                {/* Image Left */}
                <div className="flex-1 relative w-full h-[500px] md:h-[600px]">
                    <div ref={imageRef} className="relative w-full h-full">
                        <Image
                            src="/assets/threeSixty-CRWvjaGK.png" // Using the 360/Vision image as placeholder for "Why WLC" context
                            alt="Why Women Leadership Circle?"
                            fill
                            className="object-contain" // Contain to show full context, or Cover for impact
                        />
                    </div>
                </div>

                {/* Text Right */}
                <div ref={textRef} className="flex-1 space-y-8 z-10">
                    <h2 className="text-[2.5em] md:text-[3.5em] font-serif font-bold leading-tight">
                        Why <span className="text-[#a20d28] italic">Women Leadership Circle?</span>
                    </h2>

                    <div className="space-y-6 text-lg font-sans font-light text-gray-300">
                        <p>
                            We are more than a network; we are a movement.
                            Designed for women who are ready to break barriers, redefine success, and lead with authenticity.
                        </p>

                        <ul className="space-y-4 pt-4">
                            {[
                                "Holistic Growth & 360° Leadership",
                                "Strategic Networking & Mentorship",
                                "Global Reach & Local Impact",
                                "Empowering the Next Generation"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <span className="w-2 h-2 rounded-full bg-[#e9c971]" />
                                    <span className="text-white">{item}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="pt-8">
                            <button className="px-8 py-3 border border-[#e9c971] text-[#e9c971] hover:bg-[#e9c971] hover:text-[#1e1d1d] transition-colors rounded-full font-serif italic">
                                Discover Our Impact
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

export function CircleEpisodeSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        gsap.from(contentRef.current, {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 70%",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} className="py-[7.5em] bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">

                {/* Text Content */}
                <div ref={contentRef} className="flex-1 text-center md:text-left z-10">
                    <h2 className="text-[2.5em] font-serif font-bold text-[#1e1d1d] mb-6">
                        The Circle <span className="text-[#a20d28] italic">Episode</span>
                    </h2>
                    <p className="font-sans text-lg text-gray-600 mb-8 leading-relaxed">
                        Tune in to our exclusive series where we unravel the stories of resilience, leadership, and success from women across the globe.
                    </p>
                    <button className="px-8 py-4 bg-[#a20d28] text-white font-bold tracking-widest uppercase text-sm rounded-xl hover:bg-[#8a0b22] transition-colors relative overflow-hidden group">
                        <span className="relative z-10">Listen Now</span>
                    </button>
                </div>

                {/* The Image Asset */}
                <div className="flex-1 relative w-full h-[400px] md:h-[500px]">
                    <div className="relative w-full h-full rounded-[20px] overflow-hidden shadow-2xl">
                        <Image
                            src="/assets/CircleEpisode-Yi2zHW7d.png"
                            alt="The Circle Episode"
                            fill
                            className="object-contain"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
}

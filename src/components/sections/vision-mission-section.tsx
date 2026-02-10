"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function VisionMissionSection() {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.from(".vm-card", {
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.3
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="w-full grid grid-cols-1 md:grid-cols-2">

            {/* Mission Card */}
            <div className="vm-card relative h-[500px] flex items-center justify-center bg-[#f4f4f4] overflow-hidden group">
                <div className="absolute inset-0 bg-[url('/assets/mission-bg.jpg')] bg-cover bg-center opacity-10 group-hover:opacity-20 transition-opacity duration-700" />
                <div className="relative z-10 text-center p-12 max-w-lg">
                    <h3 className="text-4xl font-serif font-bold text-[#1e1d1d] mb-6">
                        Our <span className="text-[#a20d28]">Mission</span>
                    </h3>
                    <p className="text-lg font-sans text-gray-600 leading-relaxed">
                        To create a global ecosystem where women influence, inspire, and ignite change. We envision a world where leadership is defined by impact, not gender.
                    </p>
                </div>
            </div>

            {/* Vision Card */}
            <div className="vm-card relative h-[500px] flex items-center justify-center bg-[#1e1d1d] overflow-hidden group">
                {/* Restored 'Shaping the Future' Squiggle Background */}
                <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-700">
                    <img src="/assets/restored_GA.svg" alt="Background Pattern" className="w-full h-full object-cover" />
                </div>

                <div className="relative z-10 text-center p-12 max-w-lg">
                    <h3 className="text-4xl font-serif font-bold text-white mb-6">
                        Our <span className="text-[#e9c971]">Vision</span>
                    </h3>
                    <p className="text-lg font-sans text-gray-300 leading-relaxed">
                        To empower 1 million women by 2030 through education, mentorship, and opportunity. Building a legacy of leadership for generations to come.
                    </p>
                </div>
            </div>

        </section>
    );
}

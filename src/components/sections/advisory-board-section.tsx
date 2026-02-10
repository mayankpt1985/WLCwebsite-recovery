"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const advisors = [
    {
        name: "Advisory Member",
        role: "Board Member",
        initials: "AM"
    },
    {
        name: "Mr. Vivek",
        role: "Board Member",
        initials: "VK"
    },
    {
        name: "Advisory Member",
        role: "Board Member",
        initials: "AM"
    }
];

export function AdvisoryBoardSection() {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.from(".advisor-card", {
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-[7.5em] bg-[#f9f9f9]">
            <div className="container mx-auto px-4">
                <h2 className="text-[2.5em] font-serif font-bold text-[#1e1d1d] mb-12 text-center">
                    Advisory <span className="text-[#a20d28] italic">Board</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {advisors.map((advisor, index) => (
                        <div
                            key={index}
                            className="advisor-card bg-white p-8 rounded-[15px] shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center"
                        >
                            <div className="w-32 h-32 rounded-full bg-gray-100 mb-6 flex items-center justify-center text-2xl font-serif font-bold text-[#a20d28] border border-[#e9c971]/30">
                                {advisor.initials}
                            </div>
                            <h3 className="text-xl font-bold font-serif text-[#a20d28] mb-2">{advisor.name}</h3>
                            <p className="text-sm font-bold text-[#1e1d1d] mb-2">{advisor.role}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

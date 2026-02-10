"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { User2 } from "lucide-react"; // Fallback icon

const teamMembers = [
    {
        name: "Rupa Vora",
        role: "Founder",
        initials: "RV"
    },
    {
        name: "Founding Member",
        role: "Core Team",
        initials: "FM"
    },
    {
        name: "Founding Member",
        role: "Core Team",
        initials: "FM"
    }
];

export function FoundingTeamSection() {
    const sectionRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        gsap.from(".team-card", {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 80%",
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2
        });
    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} className="py-[7.5em] bg-white">
            <div className="container mx-auto px-4 text-center">
                <div className="mb-16">
                    <h2 className="text-[2.5em] font-serif font-bold text-[#1e1d1d]">
                        WLC <span className="text-[#a20d28] italic">Founding Team</span>
                    </h2>
                    <div className="w-24 h-1 bg-[#e9c971] mx-auto mt-4" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {teamMembers.map((member, index) => (
                        <div
                            key={index}
                            className="team-card flex flex-col items-center group cursor-pointer"
                        >
                            {/* Avatar Placeholder */}
                            <div className="relative w-full h-[450px] mb-6 overflow-hidden bg-gray-200 flex items-center justify-center group-hover:bg-[#a20d28]/10 transition-colors duration-500">
                                <div className="text-6xl font-serif font-bold text-gray-400 group-hover:text-[#a20d28] transition-colors duration-500">
                                    {member.initials}
                                </div>
                            </div>

                            <h3 className="text-2xl font-serif font-bold text-[#a20d28] group-hover:text-[#1e1d1d] transition-colors">
                                {member.name}
                            </h3>
                            <p className="text-sm font-sans font-bold tracking-widest text-gray-500 uppercase mt-2">
                                {member.role}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

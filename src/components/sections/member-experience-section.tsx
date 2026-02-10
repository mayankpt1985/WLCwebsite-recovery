"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const EVENTS = [
    "/assets/Event1-qF1yRBvX.png",
    "/assets/Event2-ZeamMr97.png",
    "/assets/Event3-qmLdjFaN.png",
    "/assets/Event4-d2Eh_R7X.png",
    "/assets/Event5-CfXtumqG.png",
];

export function MemberExperienceSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const sliderRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        // Text Scale/Fade In
        gsap.from(textRef.current, {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 70%",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

        // Horizontal Scroll for Events
        const slider = sliderRef.current;
        if (slider) {
            gsap.to(slider, {
                xPercent: -100 * (EVENTS.length - 1) / EVENTS.length, // Scroll based on number of items
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "center center",
                    end: "+=3000", // Long scroll area
                    pin: true,
                    scrub: 1,
                    snap: 1 / (EVENTS.length - 1),
                }
            });
        }
    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} className="py-[5em] bg-[#1e1d1d] text-white overflow-hidden relative">
            <div className="container mx-auto px-4 text-center mb-12">
                <div ref={textRef}>
                    <h2 className="text-[2.5em] font-serif font-bold mb-4">
                        Where Women Leaders Turn <br />
                        <span className="italic text-[#a20d28]">Influence</span> Into Impact
                    </h2>
                    <p className="font-sans text-lg text-gray-300 max-w-2xl mx-auto">
                        Workshops, Networking, and Curated Experiences designed for the modern woman leader.
                    </p>
                </div>
            </div>

            {/* Horizontal Slider */}
            <div className="w-full overflow-hidden">
                <div ref={sliderRef} className="flex gap-4 px-4 w-fit">
                    {EVENTS.map((src, i) => (
                        <div key={i} className="relative w-[80vw] md:w-[60vw] h-[50vh] md:h-[60vh] flex-shrink-0 rounded-[20px] overflow-hidden border border-[#e9c971]/30">
                            <Image
                                src={src}
                                alt={`WLC Event ${i + 1}`}
                                fill
                                className="object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

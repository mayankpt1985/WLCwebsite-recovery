"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function MeetFounderSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        gsap.from(textRef.current, {
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 70%",
            },
            x: -50,
            opacity: 0,
            duration: 1
        });

        gsap.from(imageRef.current, {
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 70%",
            },
            x: 50,
            opacity: 0,
            duration: 1,
            delay: 0.2
        });

    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-[7.5em] bg-white overflow-hidden">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">

                {/* Left: Text Content */}
                <div ref={textRef} className="flex-1 space-y-6">
                    <h2 className="text-[2.5em] font-serif font-bold text-[#1e1d1d]">
                        Meet the <span className="text-[#a20d28] italic">Founder</span>
                    </h2>
                    <h3 className="text-xl font-bold text-[#e9c971] tracking-wide uppercase">
                        Rupa Vora
                    </h3>

                    <div className="space-y-4 text-gray-600 font-sans leading-relaxed text-lg">
                        <p>
                            With more than <strong>30 years of experience</strong> in the finance, global banking, and investment sectors,
                            Rupa is known for driving transformative growth and empowering women to take their place at the table.
                        </p>
                        <p>
                            A visionary leader, a mentor to many, and the driving force behind the Women Leadership Circle.
                        </p>
                    </div>

                    <button className="mt-8 px-8 py-3 border-2 border-[#1e1d1d] text-[#1e1d1d] font-bold rounded-full hover:bg-[#1e1d1d] hover:text-white transition-colors">
                        READ MORE
                    </button>
                </div>

                {/* Right: Image (Using the Grid Asset) */}
                <div ref={imageRef} className="flex-1 relative h-[600px] w-full">
                    {/* The FemaleFaces asset appears to be a collage/grid */}
                    <Image
                        src="/assets/FemaleFaces_mv-KZqjCUmp.png"
                        alt="Rupa Vora and WLC Members"
                        fill
                        className="object-contain" // Contain to show the full grid properly
                    />
                </div>
            </div>
        </section>
    );
}

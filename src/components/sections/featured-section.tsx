"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Recovered assets from the dump
const features = [
    "/assets/featured_1-DgjhgYO_.png",
    "/assets/featured_2-C11m-uq-.png",
    "/assets/featured_3-99rvBmyy.png",
    "/assets/featured_4-D1NEyEJI.png",
    "/assets/featured_7-C3eof-ZN.png",
    "/assets/featured_8-DptyO6AL.png",
    "/assets/featured_9-CX9x5fLg.png",
    "/assets/featured_10-CFIgZHSj.png",
    "/assets/featured_12-0wTdwz6E.png",
    "/assets/featured_13-CO2s_ydE.png",
];

export function FeaturedSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const sliderRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        // Section Reveal
        gsap.from(sectionRef.current, {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 80%",
            },
            opacity: 0,
            y: 50,
            duration: 1
        });

        // Marquee Effect
        const slider = sliderRef.current;
        if (slider) {
            // Clone content for seamless loop
            const content = slider.innerHTML;
            slider.innerHTML = content + content;

            gsap.to(slider, {
                xPercent: -50,
                ease: "none",
                duration: 20,
                repeat: -1,
            });
        }

    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} className="py-[5em] bg-[#1e1d1d] text-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-[2.5em] font-serif font-bold mb-4">
                        Featured <span className="text-[#e9c971] italic">In</span>
                    </h2>
                    <p className="text-gray-400">
                        Synthesizing global perspectives and local insights.
                    </p>
                </div>

                {/* Marquee Wrapper */}
                <div className="w-full overflow-hidden mask-linear-fade relative">
                    <div ref={sliderRef} className="flex gap-16 w-fit items-center whitespace-nowrap will-change-transform">
                        {features.map((src, index) => (
                            <div key={index} className="relative w-40 h-24 grayscale hover:grayscale-0 transition-all duration-500 shrink-0">
                                <Image
                                    src={src}
                                    alt={`Featured in ${index + 1}`}
                                    fill
                                    className="object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

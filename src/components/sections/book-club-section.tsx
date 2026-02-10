"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function BookClubSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        // Text from left
        gsap.from(textRef.current, {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 70%",
            },
            x: -50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

        // Image from right
        gsap.from(imageRef.current, {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 70%",
            },
            x: 50,
            opacity: 0,
            duration: 1,
            delay: 0.2,
            ease: "power3.out"
        });

    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} className="py-[7.5em] relative bg-white overflow-hidden">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
                {/* Text Content */}
                <div ref={textRef} className="flex-1">
                    <h2 className="text-[2.5em] font-serif font-bold text-[#1e1d1d] mb-6">
                        The Circle Book Club
                    </h2>
                    <p className="text-[1.125em] font-sans text-[#1e1d1d] leading-relaxed mb-8">
                        Dive into curated reads that inspire, challenge, and elevate your leadership journey.
                        Join our monthly discussions and connect with fellow leaders over the pages that shape our thinking.
                    </p>
                    <button className="px-8 py-4 bg-[#a20d28] text-white font-bold tracking-widest rounded-[15px] hover:scale-105 transition-transform">
                        JOIN THE CLUB
                    </button>
                </div>

                {/* Context Image */}
                <div ref={imageRef} className="flex-1 relative h-[500px] w-full">
                    <Image
                        src="/assets/BookClub-DCGRSh-j.png"
                        alt="WLC Book Club"
                        fill
                        className="object-contain" // Contain to ensure book cover/graphic is fully visible
                    />
                </div>
            </div>
        </section>
    );
}

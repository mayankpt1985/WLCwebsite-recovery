"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline();

        // Initial Reveal
        tl.from(textRef.current, {
            y: 100,
            opacity: 0,
            duration: 1.5,
            ease: "power4.out",
            delay: 0.5
        });

        // Parallax Effect
        gsap.to(videoRef.current, {
            yPercent: 30,
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="relative h-screen w-full overflow-hidden">
            {/* Background Video with Parallax */}
            <div className="absolute inset-0 z-0">
                <div className="relative h-[120%] w-full -top-[10%]">
                    <video
                        ref={videoRef}
                        autoPlay
                        loop
                        muted
                        playsInline
                        poster="/assets/headerposter-_wTypW0X.jpg"
                        className="h-full w-full object-cover"
                    >
                        {/* Desktop Source: Use the restored mobile video as the primary source since desktop video is missing */}
                        <source src="/assets/homeVideoMob-CQBgYQ7c.mp4" type="video/mp4" />

                        {/* Fallback */}
                        <div className="absolute inset-0 bg-[url('/assets/headerposter-_wTypW0X.jpg')] bg-cover bg-center" />
                    </video>
                    {/* Overlay - Darker to match screenshot aesthetics */}
                    <div className="absolute inset-0 bg-black/50" />
                </div>
            </div>

            {/* Content */}
            <div className="container relative z-10 flex h-full flex-col items-start justify-center px-4 text-white">
                <div ref={textRef} className="max-w-4xl space-y-6">
                    <h1 className="font-serif text-5xl font-bold leading-tight md:text-7xl lg:text-8xl">
                        We Ignite <br />
                        <span className="italic text-[#e9c971]">Leadership</span>
                    </h1>
                    <p className="max-w-xl font-sans text-lg md:text-xl font-light text-gray-200">
                        Empowering women to lead with purpose, impact, and authenticity across the globe.
                    </p>

                    <div className="pt-8">
                        <Link
                            href="/join"
                            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#e9c971]/30 bg-[#e9c971]/10 px-8 py-4 backdrop-blur-sm transition-all hover:bg-[#e9c971]/20"
                        >
                            <span className="font-serif text-lg tracking-wider text-white">JOIN THE CIRCLE</span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
                <div className="h-10 w-[1px] bg-gradient-to-b from-white to-transparent" />
            </div>
        </section>
    );
}

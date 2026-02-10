"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./three-sixty-section.module.css";
import { cn } from "@/lib/utils";

export function ThreeSixtySection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger); // Register ScrollTrigger within the scope

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top center", // Start when section hits center
                end: "bottom center",
                scrub: true,
                pin: contentRef.current, // Pin the text content
            }
        });

        // Image animation linked to scroll
        tl.from(imageRef.current, {
            scale: 0.8,
            opacity: 0,
            rotation: -10,
            duration: 1
        });

    }, { scope: containerRef });

    return (
        <section ref={containerRef} className={cn(styles.wrapper, "min-h-[150vh] relative")}>
            <div className={styles.container}>
                {/* Text Content - PINNED */}
                <div ref={contentRef} className="max-w-3xl text-center mb-12 z-10 relative bg-white/80 backdrop-blur-sm p-8 rounded-2xl">
                    <h2 className="text-[2.5em] font-serif font-bold text-[#1e1d1d] mb-4">
                        360° Leadership
                    </h2>
                    <p className="text-[1.125em] font-sans text-[#1e1d1d] leading-relaxed">
                        Holistic growth demanded by the modern age. Our 360° program covers personal branding, financial literacy, mental wellness, and strategic negotiation.
                    </p>
                </div>

                {/* Context Image - Animates behind/around */}
                <div
                    ref={imageRef}
                    className="relative w-full max-w-[900px] h-[500px] mt-12"
                >
                    <Image
                        src="/assets/threeSixty-CRWvjaGK.png"
                        alt="360 Leadership"
                        fill
                        className="object-contain"
                    />
                </div>
            </div>
        </section>
    );
}

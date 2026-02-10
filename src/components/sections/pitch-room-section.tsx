"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./pitch-room-section.module.css";
import { cn } from "@/lib/utils";

export function PitchRoomSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const curtainRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        // Text Reveal
        gsap.from(contentRef.current, {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 70%",
            },
            x: -50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });

        // Curtain Reveal Effect
        // Start with scaleX: 1 (covering), animate to 0 (reveal)
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 60%",
            }
        });

        tl.to(curtainRef.current, {
            scaleX: 0,
            transformOrigin: "right", // Reveal from left to right? Or right to left? Screenshot check. Let's do right origin (wipes left to right visually if div is on right)
            duration: 1.2,
            ease: "expo.inOut"
        });

    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} className={cn(styles.infoSection, "container mx-auto px-4 py-[7.5em]")}>
            {/* Left Content */}
            <div className={styles.left}>
                <div ref={contentRef} className={styles.section_desc}>
                    <h2 className="text-[2.5em] font-serif font-bold text-[#1e1d1d] mb-6">
                        The Pitch Room
                    </h2>
                    <p className="mb-8 font-sans text-lg">
                        Have a groundbreaking idea? The Pitch Room is your stage.
                        Present your vision to a panel of industry experts and investors, receiving feedback that could launch your next big venture.
                    </p>
                    <div className={styles.btn_wrapper}>
                        <button className="px-8 py-4 bg-[#1e1d1d] text-white font-bold tracking-widest rounded-[15px] hover:scale-105 transition-transform">
                            APPLY TO PITCH
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Image with Curtain Reveal */}
            <div className={styles.right}>
                <div className={styles.img_wrapper}>
                    <Image
                        src="/assets/PitchRoom-D2_62fOc.png"
                        alt="The Pitch Room"
                        width={600}
                        height={400}
                        className="object-cover"
                    />

                    {/* Curtain Element - Managed by GSAP now */}
                    <div
                        ref={curtainRef}
                        className={cn(styles.curtain, styles.rightTransform)}
                        style={{ transform: "scaleX(1)" }} // Initial state
                    />
                </div>

                {/* Arrow Decoration */}
                <div className={styles.arrow}>
                    {/* Use local asset if valid, or fallback */}
                    <Image
                        src="/assets/headerArrowBgMob-BNIrPA5a.png"
                        alt="Arrow Decoration"
                        width={200}
                        height={200}
                    />
                </div>
            </div>
        </section>
    );
}

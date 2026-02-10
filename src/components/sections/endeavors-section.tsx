"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const endeavors = [
    {
        title: "The Book Club",
        desc: "Curated wisdom for the modern leader.",
        img: "/assets/BookClub-DCGRSh-j.png"
    },
    {
        title: "The Pitch Room",
        desc: "Where visionary ideas meet capital.",
        img: "/assets/PitchRoom-D2_62fOc.png"
    },
    {
        title: "360° Leadership",
        desc: "Holistic growth for the complete leader.",
        img: "/assets/threeSixty-CRWvjaGK.png"
    }
];

export function EndeavorsSection() {
    const sectionRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        gsap.from(".endeavor-card", {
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
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-[2.5em] font-serif font-bold text-[#1e1d1d] mb-4">
                        Our <span className="text-[#a20d28] italic">Endeavors</span>
                    </h2>
                    <p className="max-w-2xl mx-auto text-gray-600 font-sans">
                        Pillars of excellence designed to elevate every aspect of your professional journey.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {endeavors.map((item, index) => (
                        <div
                            key={index}
                            className="endeavor-card group flex flex-col items-center text-center p-8 rounded-[20px] hover:bg-gray-50 transition-colors"
                        >
                            {/* Icon/Image Container */}
                            <div className="relative w-full h-[250px] mb-6 overflow-hidden rounded-[15px] shadow-sm group-hover:shadow-md transition-shadow">
                                <Image
                                    src={item.img}
                                    alt={item.title}
                                    fill
                                    className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                                />
                            </div>

                            <h3 className="text-2xl font-serif font-bold text-[#1e1d1d] mb-3 group-hover:text-[#a20d28] transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-gray-600 font-sans leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

"use client";

import Image from "next/image";
import { Typography } from "@/components/ui/typography-motion";
import { cn } from "@/lib/utils";

// Data extracted from extracting nE in legacy JS
const enterpriseStats = [
    {
        title: "Large Enterprises",
        count: "10000+",
        suffix: "employees",
        desc: "CXO, SVP, VP, 3-5 levels from CEO, senior VPs, Managing Partners",
        // Mapping to available assets as placeholders
        image: "/assets/featured_1-DgjhgYO_.png"
    },
    {
        title: "Mid-Sized Enterprises",
        count: "5000-9999",
        suffix: "employees",
        desc: "2-4 levels from CEO, CXOs, CSuite Directors",
        image: "/assets/featured_2-C11m-uq-.png"
    },
    {
        title: "Small Enterprises",
        count: "250-5000",
        suffix: "employees",
        desc: "CXOs, CEOs, C-Suites, Business Heads, 2 downs to CEO",
        image: "/assets/featured_3-99rvBmyy.png"
    },
    {
        title: "Pre Enterprises",
        count: "50-250",
        suffix: "employees",
        desc: "CEO, CXO, Founders and Co Founders",
        image: "/assets/featured_4-D1NEyEJI.png"
    },
    {
        title: "Micro Enterprises",
        count: "0-50",
        suffix: "employees",
        desc: "Founders, Co Founders, Owners",
        image: "/assets/featured_7-C3eof-ZN.png"
    }
];

export function EnterpriseStats() {
    return (
        <section className="py-24 bg-wlc-radial text-white overflow-hidden">
            <div className="container px-4 md:px-6">
                <div className="space-y-4 mb-16 text-center">
                    <Typography
                        animation="slideUp"
                        as="h2"
                        className="gold-line-header text-3xl sm:text-5xl font-serif text-white mb-8"
                    >
                        Enterprise Solutions
                    </Typography>
                    <Typography
                        animation="fade"
                        delay={0.2}
                        as="p"
                        className="max-w-[800px] mx-auto text-white/80 text-xl"
                    >
                        We partner with enterprises to co-create programs that nurture women leaders.
                    </Typography>
                </div>

                <div className="grid gap-16">
                    {enterpriseStats.map((stat, index) => (
                        <div key={index} className="flex flex-col md:flex-row items-baseline gap-8 border-b border-[#e9c971]/30 pb-12 last:border-0">
                            {/* Left: Huge Stat */}
                            <div className="flex-1 w-full md:w-auto">
                                <Typography
                                    animation="slideUp"
                                    delay={0.1 * index}
                                    as="div"
                                    className="flex flex-col"
                                >
                                    <span className="text-[10vw] md:text-[8rem] lg:text-[9.375em] leading-[0.8] font-serif text-[#a20d28] font-normal drop-shadow-2xl brightness-125">
                                        {stat.count}
                                    </span>
                                    <span className="text-xl md:text-2xl text-white/60 mt-2 pl-2 tracking-widest uppercase">
                                        {stat.suffix}
                                    </span>
                                </Typography>
                            </div>

                            {/* Right: Description & Title */}
                            <div className="flex-1 w-full md:w-auto relative pl-0 md:pl-8 md:border-l border-[#e9c971]/30">
                                <Typography
                                    animation="fade"
                                    delay={0.3 + (0.1 * index)}
                                    as="h3"
                                    className="text-2xl md:text-4xl font-serif mb-4 text-white lowercase"
                                >
                                    <span className="text-[#e9c971] italic font-serif">
                                        {stat.title.split(' ')[0]}
                                    </span>
                                    {' ' + stat.title.split(' ').slice(1).join(' ')}
                                </Typography>
                                <Typography
                                    animation="fade"
                                    delay={0.4 + (0.1 * index)}
                                    as="p"
                                    className="text-lg text-white/70 max-w-md"
                                >
                                    {stat.desc}
                                </Typography>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

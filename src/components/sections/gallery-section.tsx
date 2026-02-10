"use client";

import Image from "next/image";
import styles from "./gallery-section.module.css";
import { Typography } from "@/components/ui/typography-motion";

const galleryItems = [
    { title: "Networking", image: "/assets/Event1-qF1yRBvX.png" },
    { title: "Mentorship", image: "/assets/Event2-ZeamMr97.png" },
    { title: "Workshops", image: "/assets/Event3-qmLdjFaN.png" },
    { title: "Summits", image: "/assets/Event4-d2Eh_R7X.png" },
];

export function GallerySection() {
    return (
        <section className={styles.section}>
            {/* Background Decor matched to #home_sec8 .bg_arrow_gray */}
            <Image
                src="/assets/headerArrowBgMob-BNIrPA5a.png" // Best guess for arrow bg
                alt="Decor"
                width={500}
                height={500}
                className={styles.bgArrowGray}
            />

            <div className="container mx-auto px-4 relative z-10">
                <Typography as="h2" animation="slideUp" className="gold-line-header text-3xl font-normal tracking-tight font-serif text-white">
                    Exclusive Gallery
                </Typography>

                <p className={styles.sectionDesc}>
                    Explore moments from our exclusive events and gatherings.
                    Where connections are made and inspiration flows.
                </p>

                <div className={styles.gallery}>
                    {galleryItems.map((item, idx) => (
                        <div key={idx} className={styles.card}>
                            <div className={styles.imgWrapper}>
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className={styles.img}
                                />
                                <div className={styles.text}>
                                    <p>{item.title}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

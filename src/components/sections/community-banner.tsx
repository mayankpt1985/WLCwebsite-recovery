"use client";

import Image from "next/image";
import styles from "./community-banner.module.css";
import { Typography } from "@/components/ui/typography-motion";

import { motion } from "framer-motion";

export function CommunityBanner() {
    return (
        <section className={styles.section}>
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={styles.contentWrapper}
                >
                    {/* Placeholder image for #home_sec6 */}
                    <Image
                        src="/assets/headerposter-_wTypW0X.jpg" // Using poster as placeholder if specific one unknown
                        alt="Community Banner"
                        width={810} // 50.625em approx
                        height={500}
                        className={styles.bannerImage}
                    />
                    <div className={styles.textOverlay}>
                        <Typography as="h2" animation="slideUp" className={styles.bannerTitle}>
                            Join The Movement
                        </Typography>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

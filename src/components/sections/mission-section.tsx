"use client";

import Image from "next/image";
import styles from "./mission-section.module.css";
import { cn } from "@/lib/utils";

import { motion } from "framer-motion";

export function MissionSection() {
    return (
        <section className={styles.section}>
            {/* Background Image Wrapper */}
            <div className={styles.bgImageWrapper}>
                {/* Placeholder image found in styles: likely related to 'bg_image' class */}
                <Image
                    src="/assets/headerposter-_wTypW0X.jpg" // Reusing hero poster or similar dark bg if specific one not found
                    alt="Background"
                    fill
                    className={styles.bgImage}
                />
            </div>

            <div className={styles.container}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className={styles.contentWrapper}
                >
                    <h2 className={styles.sectionTitle}>
                        Our Mission
                    </h2>
                    <p className={styles.sectionDesc}>
                        We strive to create an ecosystem where women support women.
                        Through mentorship, education, and networking, we are breaking barriers and building bridges for the next generation of female leaders.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}

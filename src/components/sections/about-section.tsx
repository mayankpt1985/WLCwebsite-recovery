"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./about-section.module.css";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function AboutSection() {
    return (
        <section className={styles.section} id="about-circle">
            <div className="container mx-auto px-4">
                {/* Top Row: Heading Left, Description Right */}
                <div className={styles.wrapper}>
                    <div className={styles.leftHeading}>
                        <h2 className={styles.headingText}>
                            About The Circle
                        </h2>
                    </div>

                    <div className={styles.rightDesc}>
                        <p className={styles.descText}>
                            The Women Leadership Circle is more than just a network; it&apos;s a movement.
                            We are redefining what leadership looks like by empowering women to take their place at the table.
                            We provide the platform, resources, and connection needed to elevate your journey.
                        </p>
                    </div>
                </div>

                {/* Stats Section Match #home_sec2 stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className={styles.statsWrapper}
                >
                    <div className={styles.statsRow}>
                        {/* Stat 1 */}
                        <div className={styles.statItem}>
                            <div className={styles.statNumberWrapper}>
                                <span className={styles.statNumber}>500</span>
                                <span className={styles.statNumberSmall}>+</span>
                            </div>
                            <div className={styles.statDesc}>
                                <p>Active Members in<br />our community</p>
                            </div>
                        </div>

                        {/* Stat 2 */}
                        <div className={styles.statItem}>
                            <div className={styles.statNumberWrapper}>
                                <span className={styles.statNumber}>50</span>
                                <span className={styles.statNumberSmall}>+</span>
                            </div>
                            <div className={styles.statDesc}>
                                <p>Corporate Partners<br />globally</p>
                            </div>
                        </div>

                        {/* Stat 3 */}
                        <div className={styles.statItem}>
                            <div className={styles.statNumberWrapper}>
                                <span className={styles.statNumber}>12</span>
                                <span className={styles.statNumberSmall}>+</span>
                            </div>
                            <div className={styles.statDesc}>
                                <p>Annual Events<br />hosted</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

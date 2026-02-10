"use client";

import { motion, HTMLMotionProps, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

type TypographyVariant = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div" | "li";
type AnimationType = "slideUp" | "fade" | "typewriter" | "stagger" | "none";

interface TypographyProps extends HTMLMotionProps<any> {
    as?: TypographyVariant;
    variant?: TypographyVariant; // For styling mapping if needed, distinct from element
    animation?: AnimationType;
    delay?: number;
    duration?: number;
    staggerDelay?: number; // For stagger animation child delay
    text?: string; // For typewriter effect, or simple text rendering
    className?: string;
    children?: React.ReactNode;
}

const variantsMap = {
    slideUp: {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    },
    fade: {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
    },
    stagger: {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    },
};

const childVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
};

export function Typography({
    as = "p",
    animation = "slideUp",
    delay = 0,
    duration = 0.5,
    staggerDelay = 0.05,
    className,
    children,
    text,
    ...props
}: TypographyProps) {
    const Component = motion[as as keyof typeof motion] as any;
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

    const transition = { duration, delay, ease: "easeOut" };

    if (animation === "typewriter" && text) {
        const letters = Array.from(text);
        return (
            <motion.div
                ref={ref}
                className={cn("inline-block", className)}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={{
                    visible: { transition: { staggerChildren: staggerDelay } },
                    hidden: {},
                }}
                {...props}
            >
                {letters.map((letter, index) => (
                    <motion.span
                        key={index}
                        variants={{
                            hidden: { opacity: 0, y: 5 },
                            visible: { opacity: 1, y: 0 },
                        }}
                    >
                        {letter}
                    </motion.span>
                ))}
                {children}
            </motion.div>
        );
    }

    if (animation === "stagger") {
        return (
            <Component
                ref={ref}
                className={cn(className)}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={variantsMap.stagger}
                transition={transition}
                {...props}
            >
                {children}
            </Component>
        )
    }

    if (animation === "none") {
        // @ts-ignore - Dynamic tag handling for simpler non-animated
        const StaticComponent = as as any;
        return <StaticComponent className={className} {...props}>{children || text}</StaticComponent>;
    }

    return (
        <Component
            ref={ref}
            className={cn(className)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={variantsMap[animation as keyof typeof variantsMap]}
            transition={transition}
            {...props as any}
        >
            {children || text}
        </Component>
    );
}

// Sub-component for Stagger Items
export function TypographyItem({ className, children, as = "div", ...props }: TypographyProps) {
    const Component = motion[as as keyof typeof motion] as any;
    return (
        <Component variants={childVariants} className={className} {...props}>
            {children}
        </Component>
    )
}

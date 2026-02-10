"use client";

import Image from "next/image";
import { Typography, TypographyItem } from "@/components/ui/typography-motion";
import { Calendar, MapPin } from "lucide-react";

const events = [
    {
        title: "Leadership Summit 2026",
        date: "March 15, 2026",
        location: "New York, NY",
        image: "/assets/Event1-qF1yRBvX.png",
        description: "Join us for our annual flagship event featuring keynote speakers from top industries.",
    },
    {
        title: "Women in Tech Conference",
        date: "April 22, 2026",
        location: "San Francisco, CA",
        image: "/assets/Event2-ZeamMr97.png",
        description: "Exploring the future of technology and the role of women in shaping it.",
    },
    {
        title: "Global Networking Gala",
        date: "May 10, 2026",
        location: "London, UK",
        image: "/assets/Event3-qmLdjFaN.png",
        description: "An evening of connection, inspiration, and celebration of global achievements.",
    },
    {
        title: "Future Founders Workshop",
        date: "June 05, 2026",
        location: "Berlin, DE",
        image: "/assets/Event4-d2Eh_R7X.png",
        description: "A workshop dedicated to empowering the next generation of female entrepreneurs.",
    },
];

export function EventsSection() {
    return (
        <section className="py-24 bg-background">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <Typography
                        animation="slideUp"
                        as="h2"
                        className="text-3xl font-normal tracking-tight sm:text-5xl font-serif"
                    >
                        Upcoming Events
                    </Typography>
                    <Typography
                        animation="fade"
                        delay={0.2}
                        as="p"
                        className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed"
                    >
                        Discover our curated events designed to inspire, educate, and connect.
                    </Typography>
                </div>

                <Typography
                    as="div"
                    animation="stagger"
                    className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
                >
                    {events.map((event, index) => (
                        <TypographyItem key={index} className="group relative overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm transition-all hover:shadow-md">
                            <div className="aspect-[4/3] w-full overflow-hidden">
                                <Image
                                    src={event.image}
                                    alt={event.title}
                                    width={600}
                                    height={400}
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-4 space-y-2">
                                <h3 className="text-lg font-bold font-serif leading-tight">{event.title}</h3>
                                <div className="flex items-center text-xs text-muted-foreground gap-4">
                                    <div className="flex items-center gap-1">
                                        <Calendar className="h-3 w-3" />
                                        <span>{event.date}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <MapPin className="h-3 w-3" />
                                        <span>{event.location}</span>
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground line-clamp-2">
                                    {event.description}
                                </p>
                            </div>
                        </TypographyItem>
                    ))}
                </Typography>
            </div>
        </section>
    );
}

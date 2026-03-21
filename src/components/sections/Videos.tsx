"use client";

import { useRef } from "react";
import SectionLabel from "../ui/SectionLabel";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const VIDEOS = [
    {
        id: 'OcDnrJUykpg',
        title: '2026? 👺'
    },
    {
        id: 'tlSic-33ubc',
        title: 'Day 3 of Kulir Kaala Savaal 🥶 (winter arc)'
    },
    {
        id: 'fcV9HQxBWQw',
        title: 'Day 1 of Gramathil Kadina Savaal (விவசாயம்) 🧑‍🌾'
    },
    {
        id: 'zpeM-yOCHbk',
        title: 'Day 6 of Kulir Kaala Savaal 🥶 (winter arc)'
    },
];

const getThumbnail = (id: string) => `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
const getFallbackThumbnail = (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

export default function Videos() {
    const container = useRef<HTMLDivElement>(null);
    const sectionRef = useRef<HTMLElement>(null);

    useGSAP(() => {
        gsap.from(".video-cell", {
            opacity: 0,
            y: 50,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 70%'
            }
        });

        gsap.from(".video-headline", {
            opacity: 0,
            x: -30,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 80%",
            }
        });
    }, { scope: container });

    return (
        <section id="videos" ref={sectionRef} className="bg-cream py-32 px-12 md:px-24">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
                <div ref={container}>
                    <SectionLabel number="04" text="THE WORK" />
                    <h2 className="video-headline bebas text-[80px] md:text-[100px] leading-none text-ink">
                        THE <span className="text-outline-thick">WORK</span>
                    </h2>
                </div>
                <a href="https://youtube.com/@kisthenics" target="_blank" className="dmsans text-[11px] tracking-[0.2em] font-medium text-muted hover:text-terra transition-colors mb-4 uppercase">
                    VIEW ALL VIDEOS →
                </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {VIDEOS.map((video, i) => (
                    <a
                        key={video.id}
                        href={`https://youtube.com/watch?v=${video.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="video-cell group relative overflow-hidden rounded-sm cursor-pointer bg-[#141210] aspect-video block"
                    >
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 z-20 bg-terra/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out flex flex-col justify-end p-8 pointer-events-none">
                            <h3 className="bebas text-3xl md:text-4xl text-cream transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out delay-75">
                                {video.title}
                            </h3>
                            <p className="dmsans text-xs text-cream/60 tracking-[0.2em] font-medium mt-2 uppercase transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out delay-150">
                                Watch on YouTube →
                            </p>
                        </div>

                        <div className="w-full h-full relative z-10">
                            <img
                                src={getThumbnail(video.id)}
                                alt={video.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                onError={(e) => {
                                    const target = e.currentTarget as HTMLImageElement;
                                    if (target.src !== getFallbackThumbnail(video.id)) {
                                        target.src = getFallbackThumbnail(video.id);
                                    }
                                }}
                            />
                            {/* Subtle Dark Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/60 to-transparent" />
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
}

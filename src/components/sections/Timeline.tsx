"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import SectionLabel from "../ui/SectionLabel";

const MILESTONES = [
    {
        date: "FEB 2022",
        title: "FIRST VIDEO UPLOADED",
        desc: "A pull-up bar, a phone, and one decision. Kadima Irunga."
    },
    {
        date: "AUG 2022",
        title: "10,000 SUBSCRIBERS",
        desc: "The community started showing up. The work continued."
    },
    {
        date: "MAR 2023",
        title: "100K MILESTONE",
        desc: "Silver play button. Still just reps and consistency."
    },
    {
        date: "NOV 2023",
        title: "500K SUBSCRIBERS",
        desc: "Half a million people watching one person with a pull-up bar."
    },
    {
        date: "2024",
        title: "919K — AND COUNTING",
        desc: "Progressive calisthenics. Progressive growth. Never stopped."
    }
];

export default function Timeline() {
    const container = useRef<HTMLDivElement>(null);
    const svgLineRef = useRef<SVGLineElement>(null);
    const milestoneRefs = useRef<(HTMLDivElement | null)[]>([]);

    useGSAP(() => {
        // SVG line draw animation
        const line = svgLineRef.current;
        if (line) {
            const length = line.getTotalLength();
            gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
            gsap.to(line, {
                strokeDashoffset: 0,
                ease: 'none',
                scrollTrigger: {
                    trigger: container.current,
                    start: 'top 60%',
                    end: 'bottom 80%',
                    scrub: 1,
                }
            });
        }

        // Milestone stagger animation
        milestoneRefs.current.forEach((el) => {
            if (!el) return;
            gsap.from(el, {
                opacity: 0,
                x: -50,
                duration: 0.7,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 80%',
                }
            });
        });
    }, { scope: container });

    return (
        <section id="journey" ref={container} className="relative bg-terra py-24 md:py-40 px-6 md:px-24 text-cream overflow-hidden">
            {/* Watermark */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 opacity-[0.08] pointer-events-none select-none">
                <h2 className="bebas text-[160px] md:text-[320px] leading-none uppercase rotate-90 origin-right">
                    JOURNEY
                </h2>
            </div>

            <div className="relative z-10 max-w-6xl mx-auto">
                <SectionLabel number="06" text="THE JOURNEY" light />

                <h2 className="bebas text-[50px] md:text-[100px] leading-none mb-20 md:mb-32">
                    EVERY REP<br />COUNTED.
                </h2>

                <div className="relative pl-8 md:pl-12">
                    {/* Vertical Line SVG */}
                    <svg className="absolute left-0 top-0 bottom-0 w-1 h-full overflow-visible">
                        <line
                            ref={svgLineRef}
                            x1="2" y1="0" x2="2" y2="100%"
                            className="stroke-cream/20 stroke-[1px]"
                            strokeLinecap="round"
                        />
                    </svg>

                    <div className="space-y-20 md:space-y-32">
                        {MILESTONES.map((item, i) => (
                            <div
                                key={i}
                                ref={el => { milestoneRefs.current[i] = el }}
                                className="relative group"
                            >
                                {/* Dot */}
                                <div className="absolute -left-[42px] md:-left-[50px] top-1 w-2.5 md:w-3 h-2.5 md:h-3 bg-terra-light border-2 border-terra rounded-full z-10" />

                                <div className="inline-block bg-white/15 backdrop-blur-sm rounded-full px-3 md:px-4 py-1.5 border border-white/20 text-[10px] md:text-[11px] tracking-[0.2em] font-medium mb-4 md:mb-6 uppercase">
                                    {item.date}
                                </div>

                                <h3 className="bebas text-3xl md:text-5xl mb-3 md:mb-4 tracking-wide">
                                    {item.title}
                                </h3>

                                <p className="dmsans text-lg md:text-xl text-cream/70 max-w-lg leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-24 md:mt-32 pt-12 md:pt-16 border-t border-cream/10">
                    <p className="dmsans italic text-cream/80 text-xl md:text-2xl tracking-[0.05em]">
                        "ஒவ்வொரு நாளும் கடிம இருங்க" — <span className="text-terra-light not-italic text-[10px] md:text-sm tracking-[0.3em] uppercase ml-0 md:ml-4 block md:inline mt-2 md:mt-0">Keep going, every single day</span>
                    </p>
                </div>
            </div>
        </section>
    );
}

"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import SectionLabel from "../ui/SectionLabel";

export default function Stats() {
    const container = useRef<HTMLDivElement>(null);
    const progressBarRef = useRef<HTMLDivElement>(null);
    const statsRowRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const stats = container.current?.querySelectorAll(".stat-num");

        if (stats) {
            stats.forEach((stat) => {
                const target = parseFloat(stat.getAttribute("data-target") || "0");
                const suffix = stat.getAttribute("data-suffix") || "";

                const obj = { val: 0 };
                gsap.fromTo(obj, { val: 0 }, {
                    val: target,
                    duration: 2.5,
                    ease: "expo.out",
                    scrollTrigger: {
                        trigger: stat,
                        start: "top 85%",
                    },
                    onUpdate: () => {
                        stat.textContent = Math.floor(obj.val).toLocaleString() + suffix;
                    },
                });
            });
        }

        // Stats block fades up as a group
        gsap.from(statsRowRef.current, {
            opacity: 0,
            y: 40,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: container.current, start: 'top 75%' }
        });

        // Progress bar fills from 0% to 91.9% on scroll
        gsap.fromTo(progressBarRef.current,
            { width: '0%' },
            {
                width: '91.9%',
                duration: 2,
                ease: 'power2.out',
                scrollTrigger: { trigger: progressBarRef.current, start: 'top 80%' }
            }
        );
    }, { scope: container });

    return (
        <section ref={container} className="bg-cream py-24 md:py-40 px-6 md:px-24 text-center border-t border-[#D0C8BC]">
            <div className="flex flex-col items-center mb-16 md:mb-24">
                <SectionLabel number="05" text="THE NUMBERS" />
                <p className="dmsans text-base md:text-lg text-muted max-w-md">
                    Built with consistency. No shortcuts. Just reps.
                </p>
            </div>

            <div ref={statsRowRef} className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-0 max-w-6xl mx-auto mb-24 md:mb-32">
                {[
                    { label: "SUBSCRIBERS", value: "919", suffix: "K+" },
                    { label: "TOTAL VIEWS", value: "361", suffix: "M+" },
                    { label: "VIDEOS PUBLISHED", value: "631", suffix: "+" }
                ].map((stat, i) => (
                    <div key={i} className="flex flex-1 items-center justify-center w-full">
                        <div className="flex flex-col items-center px-4 md:px-12">
                            <span className="bebas text-6xl md:text-9xl text-ink stat-num" data-target={stat.value.replace(/\D/g, '')} data-suffix={stat.suffix}>
                                {stat.value}{stat.suffix}
                            </span>
                            <span className="text-[10px] md:text-[11px] text-muted tracking-[0.3em] font-medium mt-3 md:mt-4 uppercase">{stat.label}</span>
                        </div>
                        {i < 2 && <div className="hidden md:block h-16 w-px bg-[#C0B8AA]" />}
                    </div>
                ))}
            </div>

            <div className="max-w-2xl mx-auto border-t border-ink/5 pt-16 md:pt-20">
                <div className="flex justify-between items-end mb-4">
                    <span className="text-xs md:text-sm text-muted tracking-widest uppercase">the goal —</span>
                    <span className="bebas text-4xl md:text-5xl text-terra">1,000,000</span>
                </div>

                <div className="w-full h-[3px] bg-[#EAE4D6] overflow-hidden">
                    <div ref={progressBarRef} className="h-full bg-terra transition-all" />
                </div>

                <div className="flex flex-col md:flex-row justify-between mt-4 gap-2">
                    <span className="text-[10px] md:text-[11px] text-muted tracking-widest uppercase">919K of 1M — almost.</span>
                    <span className="text-sm text-terra font-medium italic">கடிம இருங்கடா</span>
                </div>
            </div>
        </section>
    );
}

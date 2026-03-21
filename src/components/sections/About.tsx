"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import SectionLabel from "../ui/SectionLabel";

export default function About() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const leftColRef = useRef<HTMLDivElement>(null);
    const rightColRef = useRef<HTMLDivElement>(null);
    const labelRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        // Correct GSAP counter implementation
        const counters = [
            { id: 'stat-subs', target: 919000, display: (v: number) => `${Math.round(v / 1000)}K` },
            { id: 'stat-videos', target: 631, display: (v: number) => `${Math.round(v)}` },
            { id: 'stat-views', target: 361, display: (v: number) => `${Math.round(v)}M` },
        ];

        counters.forEach(({ id, target, display }) => {
            const el = document.getElementById(id);
            if (!el) return;
            const obj = { val: 0 };
            gsap.fromTo(
                obj,
                { val: 0 },
                {
                    val: target,
                    duration: 2,
                    ease: 'power2.out',
                    scrollTrigger: { trigger: el, start: 'top 80%' },
                    onUpdate: () => { el.textContent = display(obj.val) }
                }
            );
        });

        // On scroll enter — stagger both columns
        gsap.from(leftColRef.current, {
            opacity: 0,
            x: -40,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
        });

        gsap.from(rightColRef.current, {
            opacity: 0,
            x: 40,
            duration: 0.9,
            delay: 0.15,
            ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
        });

        // Section label fades in first
        gsap.from(labelRef.current, {
            opacity: 0,
            y: 20,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
        });
    }, { scope: sectionRef });

    return (
        <section id="about" ref={sectionRef} className="relative bg-cream py-24 md:py-32 px-6 md:px-24 overflow-hidden">
            {/* Watermark */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none">
                <h2 className="bebas text-[180px] md:text-[500px] text-ink opacity-[0.05] leading-none">
                    919K
                </h2>
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
                {/* Left Column */}
                <div ref={leftColRef}>
                    <div ref={labelRef}>
                        <SectionLabel number="01" text="THE STORY" />
                    </div>

                    <h2 className="bebas text-[60px] md:text-[100px] leading-[0.9] text-ink mb-8 md:mb-10">
                        FROM ZERO<br />TO 919K
                    </h2>
                    <p className="sr-only">Detailed journey of kisthenics (Kadima Irunga) from beginnerBodyweight training to reaching elite calisthenics status with 919,000 subscribers.</p>

                    <p className="dmsans text-base md:text-xl text-muted leading-relaxed mb-10 md:mb-12 max-w-xl">
                        "Started with nothing but a pull-up bar and a phone. No gym. No trainer. No shortcuts.
                        Just consistency, sweat, and one rule — <span className="text-terra italic font-medium">Kadima Irunga</span>.
                        Keep going, no matter what."
                    </p>

                    <div className="grid grid-cols-2 md:flex md:gap-16 gap-x-8 gap-y-10 border-t border-ink/10 pt-10">
                        <div className="flex flex-col">
                            <span id="stat-subs" className="bebas text-4xl md:text-5xl text-ink">919K</span>
                            <span className="text-[10px] md:text-[11px] text-muted tracking-widest font-medium uppercase">SUBSCRIBERS</span>
                        </div>
                        <div className="flex flex-col">
                            <span id="stat-videos" className="bebas text-4xl md:text-5xl text-ink">631</span>
                            <span className="text-[10px] md:text-[11px] text-muted tracking-widest font-medium uppercase">VIDEOS</span>
                        </div>
                        <div className="flex flex-col">
                            <span id="stat-views" className="bebas text-4xl md:text-5xl text-ink">361M</span>
                            <span className="text-[10px] md:text-[11px] text-muted tracking-widest font-medium uppercase">VIEWS</span>
                        </div>
                    </div>
                </div>

                {/* Right Column (Asset Container) */}
                <div ref={rightColRef} className="relative aspect-[4/5] bg-[#1a1a1a] border border-[#2a2a2a] overflow-hidden rotate-1 transform transition-transform hover:rotate-0 duration-700 shadow-xl">
                    <img
                        src="/images/about.png"
                        alt="kisthenics in action"
                        className="w-full h-full object-cover grayscale-[0.5] contrast-[1.1] hover:grayscale-0 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-ink/40 to-transparent pointer-events-none" />
                </div>
            </div>
        </section>
    );
}

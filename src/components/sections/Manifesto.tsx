"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import SectionLabel from "../ui/SectionLabel";

export default function Manifesto() {
    const container = useRef<HTMLDivElement>(null);
    const bodyRef = useRef<HTMLParagraphElement>(null);
    const tamilRef = useRef<HTMLDivElement>(null);
    const linesRef = useRef<(HTMLSpanElement | null)[]>([]);

    useGSAP(() => {
        linesRef.current.forEach((line, i) => {
            if (!line) return;
            gsap.from(line, {
                y: '100%',
                opacity: 0,
                duration: 0.8,
                delay: i * 0.18,
                ease: 'power4.out',
                scrollTrigger: {
                    trigger: container.current,
                    start: 'top 70%',
                }
            });
        });

        gsap.from(bodyRef.current, {
            opacity: 0,
            y: 30,
            duration: 0.7,
            delay: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: container.current,
                start: 'top 70%'
            }
        });

        gsap.from(tamilRef.current, {
            opacity: 0,
            y: 20,
            duration: 0.6,
            delay: 0.85,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: container.current,
                start: 'top 70%'
            }
        });
    }, { scope: container });

    return (
        <section id="philosophy" ref={container} className="bg-ink py-24 md:py-40 px-6 md:px-24 text-cream overflow-hidden">
            <SectionLabel number="02" text="THE PHILOSOPHY" light />

            <div className="space-y-4 mb-16 md:mb-24 max-w-6xl">
                {[
                    "NO GYM NEEDED.",
                    "NO EXCUSES ALLOWED.",
                    "JUST YOUR BODY AND THE GROUND."
                ].map((line, i) => (
                    <div key={i} className="overflow-hidden border-b border-[#2a2a2a] pb-4">
                        <h2 className="bebas text-[clamp(32px,10vw,140px)] leading-none tracking-tight">
                            <span
                                ref={el => { linesRef.current[i] = el }}
                                className="inline-block"
                            >
                                {line}
                            </span>
                        </h2>
                    </div>
                ))}
            </div>

            <div className="max-w-4xl border-t border-cream/10 pt-12 md:pt-16 flex flex-col md:flex-row justify-between items-start gap-10 md:gap-12">
                <p ref={bodyRef} className="dmsans text-lg md:text-xl text-cream/60 leading-relaxed max-w-xl">
                    "Calisthenics is not a workout. It's a philosophy. You own your body. You own your progress. Nobody can take that from you."
                </p>

                <div ref={tamilRef} className="text-left md:text-right">
                    <h3 className="text-2xl md:text-3xl font-medium text-terra italic mb-2 tracking-[0.05em]">
                        "உடம்பே கோவில்"
                    </h3>
                    <p className="text-[10px] md:text-[12px] tracking-[0.2em] text-cream/40 uppercase">
                        Your body is the temple
                    </p>
                </div>
            </div>
        </section>
    );
}

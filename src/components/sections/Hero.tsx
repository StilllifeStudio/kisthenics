"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Hero() {
    const container = useRef<HTMLDivElement>(null);
    const kadimaRef = useRef<HTMLHeadingElement>(null);
    const irungaRef = useRef<HTMLHeadingElement>(null);
    const navRef = useRef<HTMLElement>(null);
    const socialLeftRef = useRef<HTMLDivElement>(null);
    const socialRightRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const tl = gsap.timeline();

        tl.from(kadimaRef.current, {
            y: 100,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
        })
            .from(irungaRef.current, {
                y: 100,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out",
            }, "-=1")
            .from(socialLeftRef.current, {
                opacity: 0,
                duration: 1,
            }, "-=0.5");
    }, { scope: container });

    return (
        <section ref={container} className="relative h-screen w-full overflow-hidden bg-ink">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: 'url("/images/image.png")',
                    filter: "brightness(0.8)"
                }}
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-linear-to-b from-black/10 to-black/60" />


            {/* Social Links Left */}
            <div ref={socialLeftRef} className="absolute bottom-12 left-12 flex flex-col gap-2 z-30">
                {[
                    { label: "YOUTUBE", href: "https://www.youtube.com/@kisthenics" },
                    { label: "INSTAGRAM", href: "https://www.instagram.com/kisthenics2024?igsh=MWs4a200bjV2enI2MA==" }
                ].map((link) => (
                    <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-cream/60 tracking-[0.2em] font-medium hover:text-cream transition-colors cursor-pointer relative"
                    >
                        {link.label}
                    </a>
                ))}
            </div>

            {/* Identity Text */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full text-center z-10 pointer-events-none">
                <div className="flex flex-col items-center gap-1 mb-4">
                    <span className="text-[11px] text-cream tracking-[0.3em] font-medium">PROGRESSIVE CALISTHENICS</span>
                    <span className="text-sm text-terra font-medium tracking-wide">கடிம இருங்க</span>
                </div>

                <h1 className="sr-only">Kisthenics — Progressive Calisthenics & Discipline Mindset</h1>

                <div className="flex flex-col -space-y-4 md:-space-y-8" aria-hidden="true">
                    <div ref={kadimaRef} className="bebas text-[120px] md:text-[180px] lg:text-[220px] leading-none text-cream">
                        KADIMA
                    </div>
                    <div ref={irungaRef} className="bebas text-[120px] md:text-[180px] lg:text-[220px] leading-none text-cream/30">
                        IRUNGA
                    </div>
                </div>
            </div>
        </section>
    );
}

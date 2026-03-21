"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Footer() {
    const footerRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);

    useGSAP(() => {
        gsap.from(textRef.current, {
            opacity: 0,
            y: 60,
            duration: 1,
            ease: 'expo.out',
            scrollTrigger: {
                trigger: footerRef.current,
                start: 'top 85%'
            }
        });
    }, { scope: footerRef });

    return (
        <footer ref={footerRef} className="bg-ink py-20 md:py-32 px-6 md:px-24 text-cream text-center border-t border-[#1f1f1f]">
            <div className="max-w-6xl mx-auto">
                <h2
                    ref={textRef}
                    className="bebas text-[clamp(50px,12vw,140px)] leading-none mb-12 md:mb-16 tracking-tighter transition-colors group cursor-default"
                >
                    {["KADIMA", "IRUNGA", "DA."].map((word, i) => (
                        <span key={i} className="inline-block hover:text-terra transition-colors duration-200 mr-3 md:mr-4 last:mr-0">
                            {word}
                        </span>
                    ))}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-10 md:gap-12 pt-10 md:pt-12 border-t border-cream/10">
                    <div className="text-center md:text-left order-3 md:order-1">
                        <p className="dmsans text-[11px] md:text-[13px] text-muted tracking-wide">
                            kisthenics © 2024 — Progressive Calisthenics
                        </p>
                    </div>

                    <div className="order-1 md:order-2">
                        <div className="flex justify-center gap-8 md:gap-12">
                            {[
                                { label: "YouTube", href: "https://www.youtube.com/@kisthenics" },
                                { label: "Instagram", href: "https://www.instagram.com/kisthenics2024?igsh=MWs4a200bjV2enI2MA==" },
                            ].map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="dmsans text-[11px] md:text-[13px] text-muted hover:text-terra transition-colors duration-200 tracking-[0.2em] uppercase font-medium"
                                >
                                    {social.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="text-center md:text-right order-2 md:order-3">
                        <p className="dmsans italic text-terra text-sm tracking-[0.08em]">
                            கடிம இருங்க — keep going, always.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

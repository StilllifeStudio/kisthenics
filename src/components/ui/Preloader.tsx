"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface PreloaderProps {
    onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const counterRef = useRef<HTMLDivElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);
    const [percentage, setPercentage] = useState(0);

    useGSAP(() => {
        const tl = gsap.timeline({
            onComplete: () => {
                // Final reveal animation
                gsap.to(containerRef.current, {
                    clipPath: "inset(0 0 100% 0)",
                    duration: 1.2,
                    ease: "power4.inOut",
                    onComplete: onComplete
                });
            }
        });

        // 1. Counting logic
        const countObj = { val: 0 };
        tl.to(countObj, {
            val: 100,
            duration: 2.2,
            ease: "power3.inOut",
            onUpdate: () => {
                setPercentage(Math.floor(countObj.val));
            }
        });

        // 2. Progress bar sync
        tl.to(progressRef.current, {
            width: "100%",
            duration: 2.2,
            ease: "power3.inOut"
        }, 0);

        // 3. Text entrance/exit
        tl.from(textRef.current, {
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        }, 0.2);

        tl.to(textRef.current, {
            scale: 1.05,
            duration: 2.2,
            ease: "none"
        }, 0);

    }, { scope: containerRef });

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-[150] bg-ink flex flex-col items-center justify-center overflow-hidden"
            style={{ clipPath: "inset(0 0 0% 0)" }}
        >
            <div className="relative z-10 flex flex-col items-center">
                <h1
                    ref={textRef}
                    className="bebas text-[80px] md:text-[160px] text-cream leading-none tracking-tighter mb-4"
                >
                    KISTHENICS
                </h1>

                <div className="flex flex-col items-center w-[300px] md:w-[600px]">
                    <div className="flex justify-between w-full mb-2">
                        <span className="text-[10px] tracking-[0.3em] font-medium text-cream/40 uppercase">LOADING REPS</span>
                        <span className="bebas text-2xl text-terra">{percentage}%</span>
                    </div>

                    <div className="w-full h-[2px] bg-white/10 overflow-hidden">
                        <div
                            ref={progressRef}
                            className="h-full bg-terra w-0"
                        />
                    </div>
                </div>
            </div>

            {/* Decorative Grid / Watermark */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none flex items-center justify-center">
                <div className="bebas text-[40vw] leading-none text-cream">
                    919K
                </div>
            </div>
        </div>
    );
}

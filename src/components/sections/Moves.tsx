"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const MOVES = [
    {
        number: '01',
        name: 'PLANCHE',
        level: 5,
        description: 'The ultimate test of push strength. Full body suspended on hands alone.',
        image: '/images/planche.png',
    },
    {
        number: '02',
        name: 'HANDSTAND',
        level: 3,
        description: 'Balance meets control. The foundation of every elite calisthenics journey.',
        image: '/images/handstand.png',
    },
    {
        number: '03',
        name: ['L', 'SIT'],
        level: 2,
        description: 'Core of steel. Hold it anywhere — parallel bars, floor, rings.',
        image: '/images/lsit.png',
    },
    {
        number: '04',
        name: ['MUSCLE', 'UP'],
        level: 3,
        description: 'The gateway move. From pull to push in one explosive transition.',
        image: '/images/muscleup.png',
    },
    {
        number: '05',
        name: ['FRONT', 'LEVER'],
        level: 4,
        description: 'Pulling power unleashed. Horizontal. Parallel. Weightless.',
        image: '/images/frontlever.png',
    },
];

export default function Moves() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);
    const panelsRef = useRef<(HTMLDivElement | null)[]>([]);
    const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
    const nameRefs = useRef<(HTMLDivElement | null)[]>([]);
    const descRefs = useRef<(HTMLParagraphElement | null)[]>([]);
    const dotsRefs = useRef<(HTMLDivElement | null)[]>([]);

    useGSAP(() => {
        const track = trackRef.current;
        if (!track) return;

        const horizontalTween = gsap.to(track, {
            x: () => -(track.scrollWidth - window.innerWidth),
            ease: "none",
            scrollTrigger: {
                trigger: sectionRef.current,
                pin: true,
                scrub: 1,
                start: "top top",
                end: () => `+=${track.scrollWidth - window.innerWidth}`,
                invalidateOnRefresh: true,
            },
        });

        // Scroll progress bar
        gsap.to(progressRef.current, {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: () => `+=${track.scrollWidth - window.innerWidth}`,
                scrub: true,
            }
        });

        // Individual panel animations
        panelsRef.current.forEach((panel, i) => {
            if (!panel) return;

            // Name entrance
            if (nameRefs.current[i]) {
                gsap.from(nameRefs.current[i], {
                    opacity: 0,
                    x: 60,
                    duration: 0.9,
                    ease: 'power4.out',
                    scrollTrigger: {
                        trigger: panel,
                        containerAnimation: horizontalTween,
                        start: 'left 85%',
                    }
                });
            }

            // Description entrance
            if (descRefs.current[i]) {
                gsap.from(descRefs.current[i], {
                    opacity: 0,
                    y: 20,
                    duration: 0.7,
                    delay: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: panel,
                        containerAnimation: horizontalTween,
                        start: 'left 70%',
                    }
                });
            }

            // Difficulty dots entrance
            if (dotsRefs.current[i]) {
                gsap.from(dotsRefs.current[i], {
                    opacity: 0,
                    x: 20,
                    duration: 0.6,
                    delay: 0.1,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: panel,
                        containerAnimation: horizontalTween,
                        start: 'left 80%',
                    }
                });
            }

            // Separator line drawing
            if (lineRefs.current[i]) {
                gsap.from(lineRefs.current[i], {
                    scaleX: 0,
                    transformOrigin: 'left center',
                    duration: 0.6,
                    delay: 0.35,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: panel,
                        containerAnimation: horizontalTween,
                        start: 'left 70%',
                    }
                });
            }
        });

    }, { scope: sectionRef });

    return (
        <section id="moves" ref={sectionRef} className="relative h-screen bg-[#141210] overflow-hidden">
            {/* Scroll Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2a2520] z-50">
                <div
                    ref={progressRef}
                    className="h-full bg-terra origin-left scale-x-0"
                />
            </div>

            <div ref={trackRef} className="flex h-full will-change-transform">
                {MOVES.map((move, i) => (
                    <div
                        key={i}
                        ref={el => { panelsRef.current[i] = el }}
                        className="relative flex-shrink-0 w-screen h-full overflow-hidden"
                    >
                        {/* Background Radial Glow */}
                        <div className="absolute inset-0 pointer-events-none opacity-50"
                            style={{ background: 'radial-gradient(ellipse at 30% 50%, rgba(196,92,58,0.08) 0%, transparent 60%)' }} />

                        {/* Section Header (Inner First Panel) */}
                        {i === 0 && (
                            <div className="absolute top-10 left-12 z-40">
                                <h2 className="dmsans text-[11px] tracking-[0.2em] text-cream/40 uppercase">
                                    — 03 PROGRESSIVE CALISTHENICS SKILLS
                                </h2>
                                <div className="w-8 h-[1px] bg-cream/20 mt-2" />
                            </div>
                        )}

                        {/* Watermark Number */}
                        <div className="absolute top-10 left-12 select-none pointer-events-none">
                            <span className="bebas text-[120px] text-cream opacity-[0.04] leading-none">
                                {move.number}
                            </span>
                        </div>

                        {/* Difficulty Indicator (Top Right) */}
                        <div ref={el => { dotsRefs.current[i] = el }} className="absolute top-10 right-12 text-right z-30">
                            <span className="dmsans text-[11px] tracking-[0.2em] text-terra font-medium uppercase block mb-3">
                                LEVEL {move.number}
                            </span>
                            <div className="flex gap-2 justify-end">
                                {[1, 2, 3, 4, 5].map((dot) => (
                                    <div
                                        key={dot}
                                        className={`w-2.5 h-2.5 rounded-full ${dot <= move.level ? 'bg-terra' : 'bg-[#3a3530]'}`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Image Container (Center Right) */}
                        <div className="absolute right-0 top-0 bottom-0 w-[45%] bg-[#1e1a16] z-10 overflow-hidden group">
                            {/* Blending Gradient */}
                            <div className="absolute inset-y-0 left-0 w-32 bg-linear-to-r from-[#141210] to-transparent z-20" />

                            {move.image ? (
                                <img
                                    src={move.image}
                                    alt={Array.isArray(move.name) ? move.name.join(' ') : move.name}
                                    className="w-full h-full object-cover opacity-50 sepia-[0.3] brightness-75 transition-all duration-700 group-hover:opacity-70 group-hover:sepia-0 group-hover:brightness-100 mix-blend-luminosity"
                                />
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center opacity-20 transition-opacity group-hover:opacity-40">
                                    <span className="dmsans text-xs tracking-[0.3em] font-medium text-cream uppercase">
                                        [ {(move as any).placeholder || "MOVE"} ]
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Bottom Left Content Block */}
                        <div className="absolute bottom-16 left-12 md:left-16 z-30 max-w-2xl">
                            <span className="dmsans text-[11px] tracking-[0.25em] text-cream/50 uppercase block mb-2">
                                — {move.number}
                            </span>

                            <div ref={el => { nameRefs.current[i] = el }}>
                                <h2 className="bebas text-[clamp(80px,12vw,180px)] leading-[0.85] text-cream mb-4">
                                    {Array.isArray(move.name) ? (
                                        move.name.map((word, idx) => (
                                            <span key={idx} className="block">{word}</span>
                                        ))
                                    ) : (
                                        move.name
                                    )}
                                </h2>
                            </div>

                            <div ref={el => { lineRefs.current[i] = el }} className="w-16 h-[1px] bg-terra mb-6" />

                            <p ref={el => { descRefs.current[i] = el }} className="dmsans text-lg text-cream/55 italic leading-relaxed max-w-[360px]">
                                "{move.description}"
                            </p>
                        </div>

                        {/* Next Move Teaser Peek */}
                        {i < MOVES.length - 1 && (
                            <div className="absolute right-[-20px] top-1/2 -translate-y-1/2 opacity-[0.15] pointer-events-none select-none">
                                <span className="bebas text-[120px] text-cream whitespace-nowrap hidden lg:block">
                                    {Array.isArray(MOVES[i + 1].name) ? MOVES[i + 1].name[0] : MOVES[i + 1].name}
                                </span>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}

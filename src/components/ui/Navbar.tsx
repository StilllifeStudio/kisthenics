"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useLenis } from "lenis/react";

const NAV_ITEMS = [
    { label: "ABOUT", id: "about" },
    { label: "PHILOSOPHY", id: "philosophy" },
    { label: "MOVES", id: "moves" },
    { label: "VIDEOS", id: "videos" },
    { label: "JOURNEY", id: "journey" }
];

export default function Navbar() {
    const [activeId, setActiveId] = useState("about");
    const [theme, setTheme] = useState<"light" | "dark">("dark");
    const navRef = useRef<HTMLElement>(null);
    const bubbleRef = useRef<HTMLDivElement>(null);
    const itemsRef = useRef<(HTMLAnchorElement | null)[]>([]);
    const lenis = useLenis();

    useGSAP(() => {
        // 1. Active Section Tracking
        NAV_ITEMS.forEach((item) => {
            ScrollTrigger.create({
                trigger: `#${item.id}`,
                start: "top 40%", // More sensitive
                end: "bottom 40%",
                onToggle: (self) => {
                    if (self.isActive) setActiveId(item.id);
                },
                onEnter: () => setActiveId(item.id),
                onEnterBack: () => setActiveId(item.id),
            });
        });

        // 2. Theme Switching
        const themeSections = document.querySelectorAll("section[data-theme]");
        themeSections.forEach((section) => {
            ScrollTrigger.create({
                trigger: section,
                start: "top 45px",
                end: "bottom 45px",
                onToggle: (self) => {
                    if (self.isActive) setTheme(section.getAttribute("data-theme") as "light" | "dark");
                },
                onEnter: () => setTheme(section.getAttribute("data-theme") as "light" | "dark"),
                onEnterBack: () => setTheme(section.getAttribute("data-theme") as "light" | "dark"),
            });
        });

        // Refresh ScrollTrigger after a slight delay to ensure all layouts are settled
        setTimeout(() => ScrollTrigger.refresh(), 500);

    }, { scope: navRef });

    // 3. Animate Bubble Pill (including theme transitions)
    useEffect(() => {
        const activeIndex = NAV_ITEMS.findIndex(item => item.id === activeId);
        const activeEl = itemsRef.current[activeIndex];

        if (activeEl && bubbleRef.current) {
            const { offsetLeft, offsetWidth } = activeEl;
            gsap.to(bubbleRef.current, {
                x: offsetLeft,
                width: offsetWidth,
                duration: 0.6,
                ease: "elastic.out(1, 0.8)",
            });
        }
    }, [activeId, theme]);

    const isLight = theme === "light";

    const handleNavClick = (id: string) => {
        setActiveId(id); // Immediate visual feedback
        if (lenis) {
            lenis.scrollTo(`#${id}`, {
                offset: 0,
                duration: 1.2, // Slightly faster for responsiveness
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) // Power4 out equivalent
            });
        } else {
            document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <header
            ref={navRef}
            className={`fixed top-4 md:top-8 left-1/2 -translate-x-1/2 z-[100] transition-colors duration-500 w-[95%] md:w-auto`}
        >
            <nav className={`
                relative flex items-center p-1 rounded-full border transition-all duration-500 backdrop-blur-md
                overflow-x-auto no-scrollbar max-w-full
                ${isLight ? "bg-black/5 border-black/10" : "bg-white/10 border-white/20"}
            `}>
                {/* Active Bubble Pill */}
                <div
                    ref={bubbleRef}
                    className={`
                        absolute top-1 bottom-1 left-0 rounded-full transition-colors duration-500
                        ${isLight ? "bg-ink" : "bg-cream"}
                    `}
                />

                {NAV_ITEMS.map((item, i) => (
                    <a
                        key={item.id}
                        href={`#${item.id}`}
                        ref={el => { itemsRef.current[i] = el }}
                        onClick={(e) => {
                            e.preventDefault();
                            handleNavClick(item.id);
                        }}
                        className={`
                            relative z-10 px-3 md:px-5 py-1.5 rounded-full text-[11px] md:text-[13px] font-medium tracking-[0.15em] md:tracking-widest transition-colors duration-500 whitespace-nowrap
                            ${activeId === item.id
                                ? (isLight ? "text-cream" : "text-ink")
                                : (isLight ? "text-ink/60 hover:text-ink" : "text-cream/60 hover:text-cream")}
                        `}
                    >
                        {item.label}
                    </a>
                ))}
            </nav>
        </header>
    );
}

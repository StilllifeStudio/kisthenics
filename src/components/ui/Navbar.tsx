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
    const [isOpen, setIsOpen] = useState(false);

    const navRef = useRef<HTMLElement>(null);
    const bubbleRef = useRef<HTMLDivElement>(null);
    const itemsRef = useRef<(HTMLAnchorElement | null)[]>([]);
    const menuRef = useRef<HTMLDivElement>(null);
    const menuLinksRef = useRef<(HTMLAnchorElement | null)[]>([]);

    const lenis = useLenis();

    useGSAP(() => {
        // 1. Active Section Tracking
        NAV_ITEMS.forEach((item) => {
            ScrollTrigger.create({
                trigger: `#${item.id}`,
                start: "top 40%",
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

        // Refresh ScrollTrigger
        setTimeout(() => ScrollTrigger.refresh(), 500);
    }, { scope: navRef });

    // 3. Animate Bubble Pill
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

    // 4. Mobile Menu Animation
    useGSAP(() => {
        if (isOpen) {
            gsap.to(menuRef.current, {
                clipPath: "circle(150% at 100% 0%)",
                duration: 0.8,
                ease: "power4.inOut",
            });
            gsap.fromTo(menuLinksRef.current,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out", delay: 0.3 }
            );
        } else {
            gsap.to(menuRef.current, {
                clipPath: "circle(0% at 100% 0%)",
                duration: 0.6,
                ease: "power4.inOut",
            });
        }
    }, [isOpen]);

    const handleNavClick = (id: string) => {
        setIsOpen(false);
        setActiveId(id);
        if (lenis) {
            lenis.scrollTo(`#${id}`, {
                offset: 0,
                duration: 1.2,
                easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
            });
        } else {
            document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const isLight = theme === "light";

    return (
        <header
            ref={navRef}
            className={`fixed top-0 left-0 right-0 z-[100] transition-colors duration-500`}
        >
            <div className="flex items-center justify-between px-6 py-6 md:px-12 md:py-8">
                {/* Branding / Logo Placeholder */}
                <div className={`bebas text-xl tracking-widest ${isLight && !isOpen ? "text-ink" : "text-cream"} transition-colors duration-500`}>
                    KISTHENICS
                </div>

                {/* Desktop Pill Nav (Hidden on Mobile) */}
                <nav className={`
                    absolute left-1/2 -translate-x-1/2 hidden md:flex items-center p-1 rounded-full border transition-all duration-500 backdrop-blur-md
                    ${isLight ? "bg-black/5 border-black/10" : "bg-white/10 border-white/20"}
                `}>
                    <div
                        ref={bubbleRef}
                        className={`absolute top-1 bottom-1 left-0 rounded-full transition-colors duration-500 ${isLight ? "bg-ink" : "bg-cream"}`}
                    />
                    {NAV_ITEMS.map((item, i) => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            ref={el => { itemsRef.current[i] = el }}
                            onClick={(e) => { e.preventDefault(); handleNavClick(item.id); }}
                            className={`
                                relative z-10 px-5 py-1.5 rounded-full text-[13px] font-medium tracking-widest transition-colors duration-500 whitespace-nowrap
                                ${activeId === item.id
                                    ? (isLight ? "text-cream" : "text-ink")
                                    : (isLight ? "text-ink/60 hover:text-ink" : "text-cream/60 hover:text-cream")}
                            `}
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                {/* Mobile Toggle Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`relative z-110 flex flex-col gap-1.5 p-2 md:hidden`}
                    aria-label="Toggle Menu"
                >
                    <div className={`w-6 h-[2px] transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2 bg-cream" : (isLight ? "bg-ink" : "bg-cream")}`} />
                    <div className={`w-6 h-[2px] transition-all duration-300 ${isOpen ? "opacity-0" : (isLight ? "bg-ink" : "bg-cream")}`} />
                    <div className={`w-6 h-[2px] transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2 bg-cream" : (isLight ? "bg-ink" : "bg-cream")}`} />
                </button>
            </div>

            {/* Mobile Full-Screen Overlay */}
            <div
                ref={menuRef}
                className="fixed inset-0 bg-ink z-100 flex flex-col items-center justify-center pointer-events-none data-[open=true]:pointer-events-auto"
                style={{ clipPath: "circle(0% at 100% 0%)" }}
                data-open={isOpen}
            >
                <div className="flex flex-col items-center gap-8">
                    {NAV_ITEMS.map((item, i) => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            ref={el => { menuLinksRef.current[i] = el }}
                            onClick={(e) => { e.preventDefault(); handleNavClick(item.id); }}
                            className={`bebas text-5xl tracking-tighter transition-colors hover:text-terra ${activeId === item.id ? "text-terra" : "text-cream"}`}
                        >
                            {item.label}
                        </a>
                    ))}
                </div>

                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-8">
                    <a href="https://youtube.com/@kisthenics" className="text-[10px] tracking-[0.3em] font-medium text-cream/40 uppercase hover:text-cream transition-colors">Youtube</a>
                    <a href="https://instagram.com/kisthenics2024" className="text-[10px] tracking-[0.3em] font-medium text-cream/40 uppercase hover:text-cream transition-colors">Instagram</a>
                </div>
            </div>
        </header>
    );
}

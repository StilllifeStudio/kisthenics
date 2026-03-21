import React from 'react';

interface SectionLabelProps {
    number: string;
    text: string;
    light?: boolean;
}

export default function SectionLabel({ number, text, light = false }: SectionLabelProps) {
    return (
        <div className={`flex items-center gap-2 mb-10 ${light ? 'text-cream/60' : 'text-muted'}`}>
            <span className="text-[12px] font-medium tracking-widest">— {number} {text}</span>
        </div>
    );
}

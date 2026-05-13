import React from "react";

export default function SectionHeader({ eyebrow, title, lede, num }) {
    return (
        <header className="px-6 md:px-12 lg:px-20 pt-16 md:pt-24 pb-12" data-testid="section-header">
            <div className="flex items-baseline gap-6 mb-6">
                {num && (
                    <span className="font-mono-brand text-xs opacity-60" data-testid="section-num">
                        {num}
                    </span>
                )}
                <span className="tracking-eyebrow text-[var(--bsh-clay)]" data-testid="section-eyebrow">
                    {eyebrow}
                </span>
            </div>
            <h1
                className="font-serif-display text-5xl md:text-6xl lg:text-7xl leading-[0.95] max-w-4xl"
                style={{ color: "var(--bsh-navy)" }}
                data-testid="section-title"
            >
                {title}
            </h1>
            {lede && (
                <p
                    className="mt-8 max-w-2xl text-lg md:text-xl leading-relaxed opacity-80"
                    data-testid="section-lede"
                >
                    {lede}
                </p>
            )}
            <div className="mt-12 rule" />
        </header>
    );
}

import React from "react";
import SectionHeader from "@/components/SectionHeader";

const sizes = [
    { label: "Display · D1", className: "text-7xl md:text-[7.5rem] leading-[0.9]", weight: 500, sample: "Big School House" },
    { label: "Heading · H1", className: "text-5xl md:text-6xl leading-[0.95]", weight: 500, sample: "A schoolhouse, reimagined." },
    { label: "Heading · H2", className: "text-3xl md:text-4xl leading-tight", weight: 500, sample: "Verified teachers. In-person, always." },
    { label: "Heading · H3", className: "text-2xl md:text-3xl leading-snug", weight: 400, sample: "Built on trust. Measured in mastery." },
    { label: "Heading · H4", className: "text-xl md:text-2xl leading-snug", weight: 400, sample: "Consistency is not an accident." },
];

export default function TypographyPage() {
    return (
        <div data-testid="typography-page">
            <SectionHeader
                num="04 / 09"
                eyebrow="The Typographic System"
                title="A serif that's been to graduate school."
                lede="Fraunces carries the brand's editorial weight — confident, slightly literary, never stiff. DM Sans handles the everyday: readable, calm, and quietly modern."
            />

            {/* Primary Typeface */}
            <section className="px-6 md:px-12 lg:px-20 pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <aside className="lg:col-span-3">
                        <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-3">
                            Primary
                        </div>
                        <div className="font-serif-display text-7xl leading-none" style={{ fontWeight: 500 }} data-testid="font-fraunces-display">
                            Aa
                        </div>
                        <div className="mt-6 space-y-1 text-sm font-mono-brand opacity-80">
                            <div>Fraunces</div>
                            <div>Variable · Serif</div>
                            <div>by Phaedra Charles, Flavia Zimbardi, Undercase Type</div>
                            <div className="pt-3 opacity-60">300 · 400 · 500 · 600 · 700</div>
                        </div>
                    </aside>
                    <div className="lg:col-span-9 space-y-12">
                        {sizes.map((s) => (
                            <div key={s.label} data-testid={`type-sample-${s.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}>
                                <div className="flex items-baseline justify-between mb-3 text-xs">
                                    <span className="tracking-eyebrow opacity-60">{s.label}</span>
                                    <span className="font-mono-brand opacity-50">Fraunces · {s.weight}</span>
                                </div>
                                <div
                                    className={`font-serif-display ${s.className}`}
                                    style={{ fontWeight: s.weight, color: "var(--bsh-navy)" }}
                                >
                                    {s.sample}
                                </div>
                                <div className="rule mt-8" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Secondary Typeface */}
            <section
                className="px-6 md:px-12 lg:px-20 py-24 border-t"
                style={{ borderColor: "var(--bsh-rule)", background: "var(--bsh-cream-deep)" }}
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <aside className="lg:col-span-3">
                        <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-3">
                            Secondary
                        </div>
                        <div className="text-7xl leading-none font-bold" style={{ fontFamily: "DM Sans" }} data-testid="font-dmsans-display">
                            Aa
                        </div>
                        <div className="mt-6 space-y-1 text-sm font-mono-brand opacity-80">
                            <div>DM Sans</div>
                            <div>Geometric Sans</div>
                            <div>by Colophon Foundry / Indian Type Foundry</div>
                            <div className="pt-3 opacity-60">300 · 400 · 500 · 700</div>
                        </div>
                    </aside>
                    <div className="lg:col-span-9 space-y-10">
                        <div>
                            <div className="tracking-eyebrow opacity-60 mb-3 text-xs">
                                Body — Long form
                            </div>
                            <p
                                className="text-lg md:text-xl leading-[1.7] max-w-3xl"
                                style={{ fontFamily: "DM Sans", color: "var(--bsh-navy)" }}
                            >
                                Big School House was founded on a quiet, stubborn conviction:
                                that the most important thing in a child's education is the
                                consistent presence of a teacher who knows them. Not an
                                algorithm. Not a screen. A person — licensed, prepared, and
                                paid as the professional they are.
                            </p>
                        </div>
                        <div className="rule" />
                        <div>
                            <div className="tracking-eyebrow opacity-60 mb-3 text-xs">
                                Body — Standard
                            </div>
                            <p
                                className="text-base leading-relaxed max-w-2xl"
                                style={{ fontFamily: "DM Sans" }}
                            >
                                Subscriptions start at $145/month for two sessions and scale
                                to full immersion. Every teacher in the network is verified,
                                degreed, licensed, and matched to your family by location and
                                fit — never by lowest bid.
                            </p>
                        </div>
                        <div className="rule" />
                        <div>
                            <div className="tracking-eyebrow opacity-60 mb-3 text-xs">
                                Caption / Eyebrow
                            </div>
                            <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-2">
                                Trusted · Verified · In-Person
                            </div>
                            <div className="font-mono-brand text-xs opacity-70">
                                JetBrains Mono · for hex codes, captions &amp; technical labels
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Type Scale */}
            <section className="px-6 md:px-12 lg:px-20 py-20">
                <h2 className="font-serif-display text-2xl md:text-3xl mb-8">
                    Web pairing system
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        ["Headlines", "Fraunces · 500", "Soft, optical-size aware. Use weight 500 for editorial confidence; weight 600 only for the rare hero."],
                        ["Body", "DM Sans · 400 / 500", "Set body at 16–18px with 1.6–1.75 line-height. DM Sans handles dense paragraphs gracefully."],
                        ["Captions", "JetBrains Mono · 400", "For data, timestamps, swatch codes, and the eyebrow micro-type."],
                    ].map(([title, font, body]) => (
                        <div
                            key={title}
                            className="p-8 rounded-sm border hover-lift"
                            style={{ borderColor: "var(--bsh-rule)", background: "var(--bsh-cream)" }}
                            data-testid={`type-pairing-${title.toLowerCase()}`}
                        >
                            <div className="font-serif-display text-2xl mb-2">{title}</div>
                            <div className="font-mono-brand text-xs opacity-60 mb-4">{font}</div>
                            <p className="text-sm opacity-80 leading-relaxed">{body}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

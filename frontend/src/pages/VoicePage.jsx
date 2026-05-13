import React from "react";
import SectionHeader from "@/components/SectionHeader";

const taglines = [
    "Consistency is not an accident — it is the product.",
    "The schoolhouse, reimagined.",
    "Trusted teachers. Tangible learning.",
    "In-person excellence. Screen-free focus.",
    "Where teachers are professionals, and learning is personal.",
    "A classroom, brought home.",
    "Real teachers. Real rooms. Real results.",
];

const tones = [
    {
        when: "Speaking to parents",
        do: "Reassuring, warm, evidence-led. Acknowledge the worry, then quietly remove it.",
        avoid: "Salesy urgency. Pity. Anything that sounds like an ad for an app.",
    },
    {
        when: "Speaking to teachers",
        do: "Respectful, peer-to-peer. Treat them as the professionals they trained for years to become.",
        avoid: "Gig-economy language ('side hustle', 'pick up shifts'). Diminishing the work.",
    },
    {
        when: "Speaking to students",
        do: "Direct, encouraging, never condescending. Talk to them, not at them.",
        avoid: "Cartoonish enthusiasm. Cutesy language. Empty praise.",
    },
    {
        when: "Speaking on social",
        do: "Quiet authority. Long-form thoughts. Editorial photography over chasing trends.",
        avoid: "Trend-hopping. Memes. Anything that compromises the premium positioning.",
    },
];

const messages = [
    {
        n: "01",
        title: "Verified, every single teacher.",
        body: "Every educator on Big School House is degreed, currently or recently licensed in a U.S. K–12 system, and background-checked. The bar is non-negotiable.",
    },
    {
        n: "02",
        title: "In-person is the product.",
        body: "Hands on workbooks. Eyes on the teacher. Body language, encouragement, presence. We don't apologize for being inconvenient — we believe it is what makes us effective.",
    },
    {
        n: "03",
        title: "Structured curriculum, not scripted lessons.",
        body: "Mandatory physical workbooks give every family a clear, visible path. Teachers bring the judgment. Students bring the work. Parents bring the trust.",
    },
    {
        n: "04",
        title: "Teachers, paid as professionals.",
        body: "$65–$70/hour. Add-on fees go 100% to the teacher. We invest in the people who do the work — because nothing else moves the needle.",
    },
    {
        n: "05",
        title: "Consistency is the product.",
        body: "Same teacher. Same time. Same routine. Real progress comes from real relationships — never from rotating strangers.",
    },
];

export default function VoicePage() {
    return (
        <div data-testid="voice-page">
            <SectionHeader
                num="05 / 09"
                eyebrow="Voice &amp; Messaging"
                title="Plainspoken. Premium. Profoundly respectful."
                lede="We sound like a thoughtful headmistress who happens to be a brand. Calm. Specific. Allergic to hype. We never sell, and we never have to."
            />

            {/* Taglines */}
            <section className="px-6 md:px-12 lg:px-20 pb-20">
                <div className="flex items-baseline justify-between mb-10">
                    <h2 className="font-serif-display text-2xl md:text-3xl">Taglines</h2>
                    <span className="font-mono-brand text-xs opacity-60">7 candidates</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                    {taglines.map((t, i) => (
                        <div
                            key={t}
                            className="flex gap-6 items-baseline py-6 border-b"
                            style={{ borderColor: "var(--bsh-rule)" }}
                            data-testid={`tagline-${i}`}
                        >
                            <span className="font-mono-brand text-xs opacity-50">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <span
                                className="font-serif-display text-2xl md:text-[1.7rem] leading-tight"
                                style={{ color: i === 0 ? "var(--bsh-clay)" : "var(--bsh-navy)" }}
                            >
                                {t}
                            </span>
                        </div>
                    ))}
                </div>
                <p className="mt-8 text-sm opacity-70 max-w-xl">
                    The first tagline — <em>Consistency is not an accident — it is the
                    product.</em> — is the primary. The others rotate by audience and
                    placement.
                </p>
            </section>

            {/* Tones */}
            <section
                className="px-6 md:px-12 lg:px-20 py-20 border-t"
                style={{ borderColor: "var(--bsh-rule)", background: "var(--bsh-cream-deep)" }}
            >
                <h2 className="font-serif-display text-2xl md:text-3xl mb-12">
                    Four audiences, one voice.
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ background: "var(--bsh-rule)" }}>
                    {tones.map((t) => (
                        <div
                            key={t.when}
                            className="p-10 bg-[var(--bsh-cream)] hover-lift"
                            data-testid={`tone-${t.when.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                        >
                            <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-3">
                                {t.when}
                            </div>
                            <div className="mb-6">
                                <div className="font-serif-display text-lg mb-1">Do</div>
                                <p className="text-sm opacity-85 leading-relaxed">{t.do}</p>
                            </div>
                            <div>
                                <div className="font-serif-display text-lg mb-1 opacity-60">
                                    Avoid
                                </div>
                                <p className="text-sm opacity-70 leading-relaxed line-through decoration-[var(--bsh-clay)] decoration-1">
                                    {t.avoid}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Key Messages */}
            <section className="px-6 md:px-12 lg:px-20 py-20">
                <h2 className="font-serif-display text-2xl md:text-3xl mb-12">
                    Key messages we always come back to.
                </h2>
                <div className="space-y-10 max-w-4xl">
                    {messages.map((m) => (
                        <article
                            key={m.n}
                            className="grid grid-cols-12 gap-6 pb-10 border-b"
                            style={{ borderColor: "var(--bsh-rule)" }}
                            data-testid={`message-${m.n}`}
                        >
                            <div className="col-span-12 md:col-span-2 font-mono-brand text-xs opacity-60">
                                {m.n}
                            </div>
                            <div className="col-span-12 md:col-span-10">
                                <h3 className="font-serif-display text-2xl md:text-3xl mb-3 leading-tight">
                                    {m.title}
                                </h3>
                                <p className="text-base opacity-85 leading-relaxed max-w-2xl">
                                    {m.body}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
}

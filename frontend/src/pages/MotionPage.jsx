import React, { useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import { Schoolhouse, LogoVertical } from "@/components/BrandLogo";
import { Play, Pause } from "lucide-react";
import "@/motion.css";

export default function MotionPage() {
    const [playReel, setPlayReel] = useState(true);

    return (
        <div data-testid="motion-page">
            <SectionHeader
                num="MOTION"
                eyebrow="Brand in Motion"
                title="How the brand moves."
                lede="Motion is editorial restraint at 60 frames per second. Slow fades. Quiet rises. Nothing flashy, nothing animated for the sake of it. A premium brand never bounces."
            />

            {/* Brand reel */}
            <section className="px-6 md:px-12 lg:px-20 pb-20">
                <div className="flex items-baseline justify-between mb-6">
                    <h2 className="font-serif-display text-2xl md:text-3xl">The brand reel</h2>
                    <button
                        onClick={() => setPlayReel(!playReel)}
                        className="inline-flex items-center gap-2 text-xs px-4 py-2 rounded-sm border hover:bg-[var(--bsh-navy)] hover:text-[var(--bsh-cream)] transition"
                        style={{ borderColor: "var(--bsh-navy)" }}
                        data-testid="reel-toggle"
                    >
                        {playReel ? <><Pause size={12} /> Pause</> : <><Play size={12} /> Play</>}
                    </button>
                </div>

                <div
                    className="aspect-[16/9] rounded-sm overflow-hidden relative swatch-shadow"
                    style={{ background: "var(--bsh-navy)" }}
                    data-testid="brand-reel"
                    key={playReel ? "playing" : "paused"}
                >
                    {playReel && (
                        <div className="reel-stage absolute inset-0">
                            <div className="reel-card reel-card-1">
                                <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-4">
                                    Big School House
                                </div>
                                <h3 className="font-serif-display text-5xl md:text-7xl text-[var(--bsh-cream)] leading-[0.95]">
                                    A schoolhouse,
                                </h3>
                                <h3 className="font-serif-display text-5xl md:text-7xl leading-[0.95]" style={{ color: "var(--bsh-clay)" }}>
                                    reimagined.
                                </h3>
                            </div>
                            <div className="reel-card reel-card-2">
                                <Schoolhouse size={88} color="var(--bsh-cream)" className="mb-8" />
                                <div className="font-serif-display text-3xl md:text-5xl text-[var(--bsh-cream)] max-w-2xl leading-tight">
                                    Verified.<br/>Licensed.<br/>In-person.
                                </div>
                            </div>
                            <div className="reel-card reel-card-3">
                                <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-5">The product</div>
                                <div className="font-serif-display text-3xl md:text-5xl text-[var(--bsh-cream)] max-w-3xl leading-tight">
                                    Consistency is not an accident.
                                </div>
                                <div className="font-serif-display text-3xl md:text-5xl mt-3 max-w-3xl leading-tight" style={{ color: "var(--bsh-clay)" }}>
                                    It is the product.
                                </div>
                            </div>
                            <div className="reel-card reel-card-4">
                                <LogoVertical color="var(--bsh-cream)" accent="var(--bsh-clay)" />
                            </div>
                        </div>
                    )}
                    {!playReel && (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <LogoVertical color="var(--bsh-cream)" accent="var(--bsh-clay)" />
                        </div>
                    )}
                    <div className="absolute bottom-4 right-4 font-mono-brand text-[0.62rem] tracking-wider" style={{ color: "rgba(253,251,247,0.5)" }}>
                        :12 seconds · loops · use for paid social
                    </div>
                </div>

                <p className="mt-6 max-w-2xl text-sm opacity-80 leading-relaxed">
                    The 12-second loop. Four cards, three crossfades, one wordmark resolve.
                    Use as the opener for paid social, retargeting reels, and the splash on
                    the iOS app.
                </p>
            </section>

            {/* Motion principles */}
            <section
                className="px-6 md:px-12 lg:px-20 py-20 border-t border-b"
                style={{ borderColor: "var(--bsh-rule)", background: "var(--bsh-cream-deep)" }}
            >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                    <div className="md:col-span-4">
                        <h2 className="font-serif-display text-2xl md:text-3xl">
                            Motion principles
                        </h2>
                    </div>
                    <div className="md:col-span-8 space-y-6">
                        {[
                            ["Slow over fast", "Default duration is 700ms. Anything under 400ms feels frantic. Anything over 1.2s feels lazy."],
                            ["Ease, never linear", "cubic-bezier(.2,.7,.2,1) for most things. Linear motion is for robots and AfterEffects 2007."],
                            ["Opacity + 14px rise", "Our default entrance: fade in from 0 → 1 while rising 14px. Nothing more, nothing less."],
                            ["Logo holds still", "The wordmark itself never animates. It appears. The space around it animates instead."],
                        ].map(([title, body]) => (
                            <div key={title} className="flex gap-5 pb-6 border-b last:border-0" style={{ borderColor: "var(--bsh-rule)" }} data-testid={`motion-principle-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`}>
                                <div className="w-1.5 self-stretch" style={{ background: "var(--bsh-clay)" }} />
                                <div>
                                    <h3 className="font-serif-display text-xl mb-1">{title}</h3>
                                    <p className="text-sm opacity-80 leading-relaxed">{body}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Live motion presets */}
            <section className="px-6 md:px-12 lg:px-20 py-20">
                <div className="flex items-baseline justify-between mb-10">
                    <h2 className="font-serif-display text-2xl md:text-3xl">Motion presets</h2>
                    <span className="font-mono-brand text-xs opacity-60">Hover to play</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        {
                            id: "fade-up",
                            title: "Fade & rise",
                            css: "default — for hero text, cards, anything entering view",
                            cls: "motion-preset-fade-up",
                        },
                        {
                            id: "letter-rise",
                            title: "Letter rise",
                            css: "for hero headlines on the homepage",
                            cls: "motion-preset-letter",
                        },
                        {
                            id: "rule-draw",
                            title: "Rule draw",
                            css: "for the small clay dividers under section eyebrows",
                            cls: "motion-preset-rule",
                        },
                    ].map((m) => (
                        <div
                            key={m.id}
                            className="aspect-[4/3] p-8 rounded-sm border flex flex-col justify-between group hover-lift cursor-pointer"
                            style={{ borderColor: "var(--bsh-rule)", background: "var(--bsh-cream)" }}
                            data-testid={`preset-${m.id}`}
                        >
                            <div className="tracking-eyebrow opacity-60">{m.title}</div>
                            <div className={`flex-1 flex items-center justify-center ${m.cls}`}>
                                {m.id === "fade-up" && (
                                    <div className="font-serif-display text-4xl text-center" style={{ color: "var(--bsh-navy)" }}>
                                        A quieter way<br />to learn.
                                    </div>
                                )}
                                {m.id === "letter-rise" && (
                                    <div className="font-serif-display text-5xl text-center" style={{ color: "var(--bsh-navy)" }}>
                                        {"Schoolhouse".split("").map((ch, i) => (
                                            <span
                                                key={i}
                                                className="inline-block letter-rise"
                                                style={{ animationDelay: `${i * 0.06}s` }}
                                            >
                                                {ch}
                                            </span>
                                        ))}
                                    </div>
                                )}
                                {m.id === "rule-draw" && (
                                    <div className="flex flex-col items-center gap-4">
                                        <div className="tracking-eyebrow text-[var(--bsh-clay)]">A section</div>
                                        <div className="rule-line" />
                                        <div className="font-serif-display text-3xl" style={{ color: "var(--bsh-navy)" }}>
                                            Begins here.
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className="font-mono-brand text-[0.65rem] opacity-60">{m.css}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Code snippet */}
            <section className="px-6 md:px-12 lg:px-20 pb-20">
                <div className="rule mb-12" />
                <h2 className="font-serif-display text-2xl md:text-3xl mb-6">The default ease</h2>
                <pre
                    className="p-6 rounded-sm overflow-x-auto font-mono-brand text-xs leading-relaxed"
                    style={{ background: "var(--bsh-navy)", color: "var(--bsh-cream)" }}
                    data-testid="motion-code"
                >{`/* Big School House — motion tokens */
--ease-bsh:      cubic-bezier(.2, .7, .2, 1);
--dur-fast:      280ms;
--dur-default:   700ms;
--dur-cinematic: 1100ms;

/* Default entrance */
.fade-up {
  animation: fade-up var(--dur-default) var(--ease-bsh) both;
}
@keyframes fade-up {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
}`}</pre>
            </section>
        </div>
    );
}

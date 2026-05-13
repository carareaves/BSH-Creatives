import React from "react";
import SectionHeader from "@/components/SectionHeader";
import { Schoolhouse, LogoHorizontal } from "@/components/BrandLogo";
import { Check, X } from "lucide-react";

function DoDont({ ok, label, children, testid }) {
    return (
        <div className="flex flex-col" data-testid={testid}>
            <div
                className={`aspect-[5/4] rounded-sm swatch-shadow flex items-center justify-center p-10 relative overflow-hidden`}
                style={{ background: ok ? "var(--bsh-cream)" : "var(--bsh-cream-deep)" }}
            >
                {!ok && (
                    <div
                        className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ background: "var(--bsh-clay)", color: "var(--bsh-cream)" }}
                    >
                        <X size={16} />
                    </div>
                )}
                {ok && (
                    <div
                        className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center"
                        style={{ background: "var(--bsh-sage)", color: "var(--bsh-cream)" }}
                    >
                        <Check size={16} />
                    </div>
                )}
                {children}
            </div>
            <div className="mt-3 flex items-baseline gap-3">
                <span
                    className="tracking-eyebrow"
                    style={{ color: ok ? "var(--bsh-sage)" : "var(--bsh-clay)" }}
                >
                    {ok ? "Do" : "Don't"}
                </span>
                <span className="text-sm opacity-85">{label}</span>
            </div>
        </div>
    );
}

export default function GuidelinesPage() {
    return (
        <div data-testid="guidelines-page">
            <SectionHeader
                num="09 / 09"
                eyebrow="Brand Guidelines"
                title="Do's, don'ts, and quiet rules."
                lede="The brand is generous with what it allows, but uncompromising about what it doesn't. Keep these in mind every time the logo, color, or voice leaves your screen."
            />

            <section className="px-6 md:px-12 lg:px-20 pb-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <DoDont ok label="Use the primary lockup on cream backgrounds." testid="do-1">
                        <LogoHorizontal />
                    </DoDont>
                    <DoDont label="Don't recolor the mark with off-brand colors." testid="dont-1">
                        <Schoolhouse size={88} color="#3F8EFC" />
                    </DoDont>
                    <DoDont label="Don't stretch, skew, or distort the mark." testid="dont-2">
                        <div style={{ transform: "scaleX(1.6) skewX(-8deg)" }}>
                            <Schoolhouse size={88} color="var(--bsh-navy)" />
                        </div>
                    </DoDont>
                    <DoDont ok label="Generous breathing space around the mark." testid="do-2">
                        <Schoolhouse size={70} color="var(--bsh-navy)" />
                    </DoDont>
                    <DoDont label="Don't crowd the mark with text or borders." testid="dont-3">
                        <div className="border-4 border-[var(--bsh-navy)] p-1">
                            <Schoolhouse size={56} color="var(--bsh-navy)" />
                        </div>
                    </DoDont>
                    <DoDont ok label="Use reverse on navy or clay for emphasis." testid="do-3">
                        <div className="p-8 -m-10 w-full h-full flex items-center justify-center" style={{ background: "var(--bsh-navy)" }}>
                            <Schoolhouse size={88} color="var(--bsh-cream)" />
                        </div>
                    </DoDont>
                    <DoDont label="Don't place the mark on busy or low-contrast photos." testid="dont-4">
                        <div
                            className="p-8 -m-10 w-full h-full flex items-center justify-center bg-cover bg-center"
                            style={{
                                backgroundImage:
                                    "url(https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?auto=format&fit=crop&w=600&q=60)",
                            }}
                        >
                            <Schoolhouse size={72} color="var(--bsh-cream)" />
                        </div>
                    </DoDont>
                    <DoDont ok label="Set headlines in Fraunces · weight 500." testid="do-4">
                        <div className="font-serif-display text-4xl text-center" style={{ color: "var(--bsh-navy)" }}>
                            A quieter way<br />to learn.
                        </div>
                    </DoDont>
                    <DoDont label="Don't pair the brand with off-brand display fonts." testid="dont-5">
                        <div style={{ fontFamily: "Comic Sans MS, cursive", color: "var(--bsh-navy)" }} className="text-3xl text-center">
                            A quieter way to learn.
                        </div>
                    </DoDont>
                </div>
            </section>

            {/* Voice Do/Don't */}
            <section
                className="px-6 md:px-12 lg:px-20 py-20 border-t"
                style={{ borderColor: "var(--bsh-rule)", background: "var(--bsh-cream-deep)" }}
            >
                <h2 className="font-serif-display text-2xl md:text-3xl mb-10">Voice — quick reference</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                        [
                            true,
                            "Every teacher on Big School House is licensed, degreed, and background-checked.",
                            "Specific. Concrete. Earns its claim.",
                        ],
                        [
                            false,
                            "The #1 most amazing tutoring app of 2026!! 🚀🚀🚀",
                            "Salesy. Hyperbolic. Beneath the brand.",
                        ],
                        [
                            true,
                            "Paid as the professional you trained to be.",
                            "Respects the teacher. Treats them as peer.",
                        ],
                        [
                            false,
                            "Pick up gigs, earn extra cash on the side!",
                            "Gig-economy framing. Erodes professionalism.",
                        ],
                    ].map(([ok, sample, note], i) => (
                        <div
                            key={i}
                            className="p-8 rounded-sm hover-lift"
                            style={{
                                background: "var(--bsh-cream)",
                                borderLeft: `4px solid ${ok ? "var(--bsh-sage)" : "var(--bsh-clay)"}`,
                            }}
                            data-testid={`voice-example-${i}`}
                        >
                            <div className="tracking-eyebrow mb-3" style={{ color: ok ? "var(--bsh-sage)" : "var(--bsh-clay)" }}>
                                {ok ? "Do say" : "Don't say"}
                            </div>
                            <p className="font-serif-display text-xl leading-snug mb-3">"{sample}"</p>
                            <p className="text-xs opacity-70">{note}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Rules quick list */}
            <section className="px-6 md:px-12 lg:px-20 py-20">
                <h2 className="font-serif-display text-2xl md:text-3xl mb-10">
                    The brand's quiet rules
                </h2>
                <ol className="space-y-5 max-w-3xl">
                    {[
                        "Never use the word 'app.' We are a service.",
                        "Never use the word 'gig.' We are a profession.",
                        "Never decorate. Restraint is the system.",
                        "Never crop the mark inside another shape. It stands alone.",
                        "Never animate the logo beyond a 250ms fade or 4px lift.",
                        "Never use emoji in headlines or hero copy.",
                        "Never sell with discounts or urgency — sell with proof.",
                    ].map((rule, i) => (
                        <li
                            key={rule}
                            className="flex gap-5 items-baseline border-b pb-5"
                            style={{ borderColor: "var(--bsh-rule)" }}
                            data-testid={`brand-rule-${i}`}
                        >
                            <span className="font-mono-brand text-xs opacity-50">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="font-serif-display text-xl leading-snug">{rule}</span>
                        </li>
                    ))}
                </ol>
            </section>
        </div>
    );
}

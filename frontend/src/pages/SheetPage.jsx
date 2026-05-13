import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { LogoVertical, Schoolhouse } from "@/components/BrandLogo";

export default function SheetPage() {
    return (
        <div
            className="min-h-screen p-6 md:p-10"
            style={{ background: "var(--bsh-cream-deep)" }}
            data-testid="sheet-page"
        >
            <div className="max-w-5xl mx-auto">
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-sm mb-6 opacity-70 hover:opacity-100"
                    data-testid="sheet-back"
                >
                    <ArrowLeft size={14} /> Back to brand kit
                </Link>

                {/* Sheet */}
                <article
                    className="rounded-sm swatch-shadow p-10 md:p-16"
                    style={{ background: "var(--bsh-cream)" }}
                    data-testid="sheet-content"
                >
                    <header className="flex items-start justify-between gap-6 pb-10 border-b" style={{ borderColor: "var(--bsh-rule)" }}>
                        <LogoVertical />
                        <div className="text-right">
                            <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-2">
                                Brand Sheet · v1.0
                            </div>
                            <div className="font-mono-brand text-xs opacity-60">
                                Feb 2026 · bigschoolhouse.com
                            </div>
                        </div>
                    </header>

                    <section className="grid grid-cols-1 md:grid-cols-12 gap-10 mt-12">
                        <div className="md:col-span-7">
                            <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-3">
                                One-line positioning
                            </div>
                            <p className="font-serif-display text-3xl md:text-[2.4rem] leading-[1.1]" style={{ color: "var(--bsh-navy)" }}>
                                The premier in-person tutoring platform — built on verified,
                                licensed, degreed teachers and consistent in-person instruction.
                            </p>
                        </div>
                        <div className="md:col-span-5">
                            <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-3">
                                Primary tagline
                            </div>
                            <p className="font-serif-display text-xl leading-snug">
                                Consistency is not an accident — it is the product.
                            </p>
                            <div className="rule my-6" />
                            <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-3">
                                Voice in three words
                            </div>
                            <p className="font-serif-display text-xl">
                                Premium. Plainspoken. Profoundly respectful.
                            </p>
                        </div>
                    </section>

                    {/* Palette */}
                    <section className="mt-14">
                        <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-4">
                            Palette
                        </div>
                        <div className="grid grid-cols-4 gap-3">
                            {[
                                ["#0F1C3F", "Navy", "var(--bsh-cream)"],
                                ["#FDFBF7", "Cream", "var(--bsh-navy)"],
                                ["#C25942", "Clay", "var(--bsh-cream)"],
                                ["#839788", "Sage", "var(--bsh-cream)"],
                            ].map(([hex, name, t]) => (
                                <div
                                    key={hex}
                                    className="aspect-[5/3] p-3 rounded-sm flex flex-col justify-between"
                                    style={{ background: hex, color: t }}
                                >
                                    <span className="tracking-eyebrow text-[0.6rem] opacity-80">{name}</span>
                                    <span className="font-mono-brand text-[0.7rem]">{hex}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Type */}
                    <section className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div>
                            <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-3">
                                Headlines
                            </div>
                            <div className="font-serif-display text-5xl" style={{ color: "var(--bsh-navy)" }}>
                                Fraunces
                            </div>
                            <div className="font-mono-brand text-xs opacity-60 mt-2">
                                Optical-size serif · weights 300–700
                            </div>
                        </div>
                        <div>
                            <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-3">
                                Body &amp; UI
                            </div>
                            <div className="text-5xl" style={{ fontFamily: "DM Sans", fontWeight: 500, color: "var(--bsh-navy)" }}>
                                DM Sans
                            </div>
                            <div className="font-mono-brand text-xs opacity-60 mt-2">
                                Neo-grotesque · weights 300–700
                            </div>
                        </div>
                    </section>

                    {/* Key Messages */}
                    <section className="mt-14">
                        <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-5">
                            What we always come back to
                        </div>
                        <ul className="space-y-3 max-w-3xl">
                            {[
                                "Verified, every single teacher.",
                                "In-person is the product.",
                                "Structured curriculum, not scripted lessons.",
                                "Teachers, paid as professionals.",
                                "Consistency is the product.",
                            ].map((m, i) => (
                                <li key={m} className="flex gap-4 items-baseline">
                                    <span className="font-mono-brand text-xs opacity-50">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <span className="font-serif-display text-lg">{m}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <footer
                        className="mt-16 pt-8 border-t flex items-center justify-between flex-wrap gap-4"
                        style={{ borderColor: "var(--bsh-rule)" }}
                    >
                        <div className="flex items-center gap-3 opacity-70">
                            <Schoolhouse size={20} color="var(--bsh-navy)" />
                            <span className="font-mono-brand text-xs">
                                Big School House · Brand Identity Kit · v1.0 · Feb 2026
                            </span>
                        </div>
                        <button
                            onClick={() => window.print()}
                            className="text-xs px-4 py-2 rounded-sm border hover:bg-[var(--bsh-navy)] hover:text-[var(--bsh-cream)] transition"
                            style={{ borderColor: "var(--bsh-navy)" }}
                            data-testid="sheet-print-btn"
                        >
                            Print / Save as PDF
                        </button>
                    </footer>
                </article>
            </div>
        </div>
    );
}

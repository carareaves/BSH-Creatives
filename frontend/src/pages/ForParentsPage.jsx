import React from "react";
import SectionHeader from "@/components/SectionHeader";
import { Schoolhouse } from "@/components/BrandLogo";
import { ArrowUpRight, Heart, Clock, Calendar, BookCheck, MessageCircle, ShieldCheck } from "lucide-react";

const HERO =
    "https://images.unsplash.com/photo-1488751045188-3c55bbf9a3fa?auto=format&fit=crop&w=1400&q=80";

export default function ForParentsPage() {
    return (
        <div data-testid="for-parents-page">
            <SectionHeader
                num="08b"
                eyebrow="Website Mockup — For Parents"
                title="The page that calms the parent."
                lede="Built to ease the worry: every claim is concrete, every visual is real. No hype, no urgency tactics — just measured proof, the same way you'd talk to a friend about their child."
            />

            <section className="px-6 md:px-12 lg:px-20 pb-20">
                {/* Browser chrome */}
                <div
                    className="rounded-sm overflow-hidden border swatch-shadow"
                    style={{ borderColor: "var(--bsh-rule)" }}
                    data-testid="parents-mockup-frame"
                >
                    <div
                        className="flex items-center gap-2 px-4 py-3 border-b"
                        style={{ background: "var(--bsh-cream-deep)", borderColor: "var(--bsh-rule)" }}
                    >
                        <span className="w-3 h-3 rounded-full" style={{ background: "#E07866" }} />
                        <span className="w-3 h-3 rounded-full" style={{ background: "#E2C36B" }} />
                        <span className="w-3 h-3 rounded-full" style={{ background: "#94B89B" }} />
                        <div
                            className="ml-4 px-3 py-1 rounded-sm font-mono-brand text-[0.7rem] opacity-70"
                            style={{ background: "var(--bsh-cream)" }}
                        >
                            bigschoolhouse.com/for-parents
                        </div>
                    </div>

                    <div style={{ background: "var(--bsh-cream)" }}>
                        {/* Mini nav */}
                        <header className="px-8 md:px-14 py-5 flex items-center justify-between border-b" style={{ borderColor: "var(--bsh-rule)" }}>
                            <div className="flex items-center gap-2.5">
                                <Schoolhouse size={26} color="var(--bsh-navy)" />
                                <span className="font-serif-display text-base">Big School House</span>
                            </div>
                            <nav className="hidden md:flex items-center gap-8 text-sm">
                                <a className="text-[var(--bsh-clay)] font-medium">For Parents</a>
                                <a className="hover:text-[var(--bsh-clay)] transition">For Teachers</a>
                                <a className="hover:text-[var(--bsh-clay)] transition">Pricing</a>
                                <a className="hover:text-[var(--bsh-clay)] transition">Our Method</a>
                            </nav>
                        </header>

                        {/* Hero */}
                        <section
                            className="px-8 md:px-14 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12"
                            style={{ background: "var(--bsh-cream-deep)" }}
                        >
                            <div className="lg:col-span-6">
                                <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-6">
                                    For families · K–7
                                </div>
                                <h1
                                    className="font-serif-display text-5xl md:text-[3.8rem] leading-[1.02]"
                                    style={{ color: "var(--bsh-navy)" }}
                                >
                                    A teacher who shows up.
                                    <br />
                                    <em className="not-italic" style={{ color: "var(--bsh-clay)" }}>
                                        Every single Wednesday.
                                    </em>
                                </h1>
                                <p className="mt-7 text-lg max-w-md leading-relaxed opacity-85">
                                    The same licensed teacher, the same time, the same place. No
                                    rotating strangers. No screen-fatigue. No guesswork. Just a
                                    professional who knows your child by their second lesson.
                                </p>

                                {/* Inline form */}
                                <div
                                    className="mt-10 p-6 rounded-sm flex flex-col sm:flex-row gap-3 max-w-lg"
                                    style={{ background: "var(--bsh-cream)" }}
                                >
                                    <div className="flex-1">
                                        <label className="text-[0.65rem] tracking-eyebrow opacity-60">
                                            Your zip code
                                        </label>
                                        <input
                                            placeholder="30307"
                                            className="block w-full text-lg bg-transparent border-b focus:outline-none focus:border-[var(--bsh-clay)] py-1.5"
                                            style={{ borderColor: "var(--bsh-rule)" }}
                                        />
                                    </div>
                                    <button
                                        className="self-end inline-flex items-center gap-2 px-5 py-3 rounded-sm text-sm font-medium"
                                        style={{ background: "var(--bsh-navy)", color: "var(--bsh-cream)" }}
                                    >
                                        Find a teacher
                                        <ArrowUpRight size={14} />
                                    </button>
                                </div>
                            </div>

                            <div className="lg:col-span-6 lg:pl-8">
                                <div className="relative aspect-[5/6] rounded-sm overflow-hidden swatch-shadow">
                                    <img src={HERO} className="absolute inset-0 w-full h-full object-cover" alt="" />
                                    <div
                                        className="absolute right-5 top-5 px-3 py-1.5 rounded-full font-mono-brand text-[0.65rem]"
                                        style={{ background: "rgba(253,251,247,0.95)", color: "var(--bsh-navy)" }}
                                    >
                                        Match in 48 hours
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* What you get */}
                        <section className="px-8 md:px-14 py-20">
                            <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-6">
                                What's actually in the box
                            </div>
                            <h2 className="font-serif-display text-3xl md:text-5xl mb-12 max-w-3xl" style={{ color: "var(--bsh-navy)" }}>
                                Four things every plan includes.
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: "var(--bsh-rule)" }}>
                                {[
                                    [BookCheck, "Mandatory curriculum", "Physical workbooks and textbooks. We ship them to you. No guesswork."],
                                    [Calendar, "Standing weekly slot", "Same teacher, same time, same place. Consistency, not coordination."],
                                    [MessageCircle, "After-lesson reports", "What your child mastered, what they're working on, what to reinforce."],
                                    [ShieldCheck, "Verified & insured", "Background checks, valid licenses, professional liability insurance."],
                                ].map(([Icon, title, body], i) => (
                                    <div key={title} className="p-8 md:p-10 hover-lift" style={{ background: "var(--bsh-cream)" }}>
                                        <Icon size={20} color="var(--bsh-clay)" strokeWidth={1.5} />
                                        <h3 className="mt-6 font-serif-display text-xl">{title}</h3>
                                        <p className="mt-3 text-sm opacity-80 leading-relaxed">{body}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* How it works */}
                        <section
                            className="px-8 md:px-14 py-20"
                            style={{ background: "var(--bsh-navy)", color: "var(--bsh-cream)" }}
                        >
                            <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-4">
                                How it works
                            </div>
                            <h2 className="font-serif-display text-3xl md:text-5xl mb-14 max-w-3xl">
                                Four steps. None of them complicated.
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                                {[
                                    ["01", "Tell us about your student", "Grade level, subjects, learning style — five minutes."],
                                    ["02", "We hand-match in 48 hours", "Two to three verified teachers, chosen for fit, not just availability."],
                                    ["03", "Meet & pick", "A complimentary 15-minute meet-and-greet with each candidate."],
                                    ["04", "Begin the routine", "Same teacher, weekly. Cancel anytime — no penalties, no theatrics."],
                                ].map(([n, t, b]) => (
                                    <div key={n}>
                                        <div className="font-mono-brand text-xs opacity-50 mb-3">{n}</div>
                                        <div className="font-serif-display text-2xl mb-2 leading-snug">{t}</div>
                                        <p className="text-sm opacity-80 leading-relaxed">{b}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Testimonial */}
                        <section className="px-8 md:px-14 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                            <div>
                                <Heart size={20} color="var(--bsh-clay)" strokeWidth={1.5} className="mb-6" />
                                <p className="font-serif-display text-3xl md:text-4xl leading-[1.15]" style={{ color: "var(--bsh-navy)" }}>
                                    "For the first time, my son looks forward to his Wednesdays.
                                    He has a teacher. Not a tutor — a teacher."
                                </p>
                                <div className="mt-8 tracking-eyebrow text-[var(--bsh-clay)]">
                                    Lauren M. · Parent, Atlanta · 9 months
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    ["98%", "Renew at 6 months"],
                                    ["4.9★", "Across 1,200+ families"],
                                    ["48hr", "Average match time"],
                                    ["100%", "Licensed teachers"],
                                ].map(([n, l]) => (
                                    <div key={l} className="p-6 rounded-sm" style={{ background: "var(--bsh-cream-deep)" }}>
                                        <div className="font-serif-display text-4xl md:text-5xl" style={{ color: "var(--bsh-navy)" }}>{n}</div>
                                        <div className="text-xs opacity-70 mt-2">{l}</div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* CTA */}
                        <section className="px-8 md:px-14 py-20 text-center" style={{ background: "var(--bsh-cream-deep)" }}>
                            <h2 className="font-serif-display text-4xl md:text-5xl max-w-2xl mx-auto leading-tight" style={{ color: "var(--bsh-navy)" }}>
                                Ready for a Wednesday they'll look forward to?
                            </h2>
                            <button
                                className="mt-10 inline-flex items-center gap-2 px-8 py-4 rounded-sm text-sm font-medium"
                                style={{ background: "var(--bsh-navy)", color: "var(--bsh-cream)" }}
                            >
                                Start with your zip code <ArrowUpRight size={14} />
                            </button>
                        </section>

                        <footer className="px-8 md:px-14 py-8 border-t flex items-center justify-between" style={{ borderColor: "var(--bsh-rule)" }}>
                            <div className="flex items-center gap-2.5">
                                <Schoolhouse size={22} color="var(--bsh-navy)" />
                                <span className="font-serif-display text-sm">Big School House</span>
                            </div>
                            <div className="font-mono-brand text-[0.65rem] opacity-60">© 2026 · bigschoolhouse.com</div>
                        </footer>
                    </div>
                </div>
            </section>
        </div>
    );
}

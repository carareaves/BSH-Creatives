import React from "react";
import SectionHeader from "@/components/SectionHeader";
import { Schoolhouse } from "@/components/BrandLogo";
import { ArrowUpRight, GraduationCap, Banknote, Clock4, BookOpenCheck } from "lucide-react";

const HERO =
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=80";

export default function ForTeachersPage() {
    return (
        <div data-testid="for-teachers-page">
            <SectionHeader
                num="08c"
                eyebrow="Website Mockup — For Teachers"
                title="The page that earns the teacher."
                lede="Built to make a licensed educator stop scrolling. Respectful, peer-to-peer, financially honest. We don't ask them to hustle — we ask them to teach."
            />

            <section className="px-6 md:px-12 lg:px-20 pb-20">
                <div
                    className="rounded-sm overflow-hidden border swatch-shadow"
                    style={{ borderColor: "var(--bsh-rule)" }}
                    data-testid="teachers-mockup-frame"
                >
                    <div
                        className="flex items-center gap-2 px-4 py-3 border-b"
                        style={{ background: "var(--bsh-cream-deep)", borderColor: "var(--bsh-rule)" }}
                    >
                        <span className="w-3 h-3 rounded-full" style={{ background: "#E07866" }} />
                        <span className="w-3 h-3 rounded-full" style={{ background: "#E2C36B" }} />
                        <span className="w-3 h-3 rounded-full" style={{ background: "#94B89B" }} />
                        <div className="ml-4 px-3 py-1 rounded-sm font-mono-brand text-[0.7rem] opacity-70" style={{ background: "var(--bsh-cream)" }}>
                            bigschoolhouse.com/for-teachers
                        </div>
                    </div>

                    <div style={{ background: "var(--bsh-cream)" }}>
                        {/* Nav */}
                        <header className="px-8 md:px-14 py-5 flex items-center justify-between border-b" style={{ borderColor: "var(--bsh-rule)" }}>
                            <div className="flex items-center gap-2.5">
                                <Schoolhouse size={26} color="var(--bsh-navy)" />
                                <span className="font-serif-display text-base">Big School House</span>
                            </div>
                            <nav className="hidden md:flex items-center gap-8 text-sm">
                                <a className="hover:text-[var(--bsh-clay)] transition">For Parents</a>
                                <a className="text-[var(--bsh-clay)] font-medium">For Teachers</a>
                                <a className="hover:text-[var(--bsh-clay)] transition">Pricing</a>
                                <a className="hover:text-[var(--bsh-clay)] transition">Our Method</a>
                            </nav>
                        </header>

                        {/* Hero — DARK */}
                        <section
                            className="px-8 md:px-14 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
                            style={{ background: "var(--bsh-navy)", color: "var(--bsh-cream)" }}
                        >
                            <div className="lg:col-span-7">
                                <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-6">
                                    For licensed K–7 educators
                                </div>
                                <h1 className="font-serif-display text-5xl md:text-[4rem] leading-[0.98]">
                                    Paid as the professional
                                    <br />
                                    <em className="not-italic" style={{ color: "var(--bsh-clay)" }}>you trained to be.</em>
                                </h1>
                                <p className="mt-8 text-lg max-w-lg leading-relaxed" style={{ color: "#F3EDE1" }}>
                                    $65–$70 per in-person hour. No platform cut on add-ons. No
                                    auctions. No race-to-the-bottom. Real students, real
                                    curriculum, real respect for the work.
                                </p>
                                <div className="mt-10 flex flex-wrap gap-3">
                                    <a
                                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm text-sm font-medium"
                                        style={{ background: "var(--bsh-clay)", color: "var(--bsh-cream)" }}
                                    >
                                        Apply to teach <ArrowUpRight size={14} />
                                    </a>
                                    <a className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm text-sm font-medium border" style={{ borderColor: "var(--bsh-cream)" }}>
                                        See requirements
                                    </a>
                                </div>
                                <div className="mt-10 flex items-center gap-6 text-xs opacity-70">
                                    <span>Top 5% acceptance · Active license required</span>
                                </div>
                            </div>
                            <div className="lg:col-span-5">
                                <div className="relative aspect-[4/5] rounded-sm overflow-hidden swatch-shadow">
                                    <img src={HERO} className="absolute inset-0 w-full h-full object-cover" alt="" />
                                </div>
                            </div>
                        </section>

                        {/* Earnings calculator */}
                        <section
                            className="px-8 md:px-14 py-20"
                            style={{ background: "var(--bsh-cream-deep)" }}
                        >
                            <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-4">
                                The numbers
                            </div>
                            <h2 className="font-serif-display text-3xl md:text-5xl max-w-3xl mb-10" style={{ color: "var(--bsh-navy)" }}>
                                What 4 hours a week actually pays.
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {[
                                    ["4 hrs/wk", "$13,520", "Annualized at $65/hr"],
                                    ["8 hrs/wk", "$27,040", "A serious second income"],
                                    ["12 hrs/wk", "$40,560", "Two Saturday mornings + weeknights"],
                                ].map(([hours, money, sub], i) => (
                                    <div
                                        key={hours}
                                        className="p-8 rounded-sm hover-lift"
                                        style={{
                                            background: i === 1 ? "var(--bsh-navy)" : "var(--bsh-cream)",
                                            color: i === 1 ? "var(--bsh-cream)" : "var(--bsh-navy)",
                                        }}
                                    >
                                        <div className="tracking-eyebrow opacity-70 mb-2">{hours}</div>
                                        <div className="font-serif-display text-5xl md:text-6xl">{money}</div>
                                        <div className="text-xs opacity-70 mt-3">{sub}</div>
                                    </div>
                                ))}
                            </div>
                            <p className="mt-8 text-sm opacity-70 max-w-2xl">
                                Add-on sessions (homework help, writing intensive, test prep) are
                                100% to you — we don't take a cut. The platform is built so
                                more work for the teacher actually means more money for the
                                teacher.
                            </p>
                        </section>

                        {/* Why teachers stay */}
                        <section className="px-8 md:px-14 py-20">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                                {[
                                    [Banknote, "$65–70 / hr", "Fixed. Transparent. Never undercut by an algorithm."],
                                    [BookOpenCheck, "Curriculum provided", "Workbooks ship to the family. You teach. No lesson-planning burden."],
                                    [Clock4, "Standing slots", "Same students, same time. Real relationships, not constant rebooking."],
                                    [GraduationCap, "Professional network", "Quarterly meet-ups, PD credits, a community of peers."],
                                ].map(([Icon, t, b]) => (
                                    <div key={t}>
                                        <Icon size={22} color="var(--bsh-clay)" strokeWidth={1.5} />
                                        <h3 className="mt-5 font-serif-display text-xl">{t}</h3>
                                        <p className="mt-2 text-sm opacity-80 leading-relaxed">{b}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Requirements */}
                        <section className="px-8 md:px-14 py-20 border-t" style={{ borderColor: "var(--bsh-rule)" }}>
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                                <div className="md:col-span-4">
                                    <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-4">
                                        Requirements
                                    </div>
                                    <h2 className="font-serif-display text-3xl md:text-4xl" style={{ color: "var(--bsh-navy)" }}>
                                        The bar is non-negotiable.
                                    </h2>
                                </div>
                                <ul className="md:col-span-8 space-y-5">
                                    {[
                                        "Active or recently-active K–12 teaching license (within 5 years)",
                                        "Bachelor's degree or higher in education or your subject area",
                                        "Two years of classroom teaching experience",
                                        "Clean background check and current liability insurance (or willingness to enroll)",
                                        "Comfortable working in-person at family homes or local meeting locations",
                                    ].map((r, i) => (
                                        <li key={r} className="flex gap-4 items-baseline border-b pb-5" style={{ borderColor: "var(--bsh-rule)" }}>
                                            <span className="font-mono-brand text-xs opacity-50">{String(i + 1).padStart(2, "0")}</span>
                                            <span className="font-serif-display text-lg leading-snug">{r}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </section>

                        {/* CTA */}
                        <section
                            className="px-8 md:px-14 py-20 text-center"
                            style={{ background: "var(--bsh-clay)", color: "var(--bsh-cream)" }}
                        >
                            <h2 className="font-serif-display text-4xl md:text-5xl max-w-3xl mx-auto leading-tight">
                                Teach again. The way you meant to.
                            </h2>
                            <button
                                className="mt-10 inline-flex items-center gap-2 px-8 py-4 rounded-sm text-sm font-medium"
                                style={{ background: "var(--bsh-navy)", color: "var(--bsh-cream)" }}
                            >
                                Start your application <ArrowUpRight size={14} />
                            </button>
                            <div className="mt-6 text-xs opacity-80">
                                Average response time: 3 business days
                            </div>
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

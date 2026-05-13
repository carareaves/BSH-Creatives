import React from "react";
import SectionHeader from "@/components/SectionHeader";
import { Schoolhouse } from "@/components/BrandLogo";
import { ArrowUpRight, Star, ShieldCheck, GraduationCap, Heart } from "lucide-react";

const HERO =
    "https://images.unsplash.com/photo-1758685733907-42e9651721f5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwdHV0b3JpbmclMjBzdHVkZW50fGVufDB8fHx8MTc3ODY5MDkyMXww&ixlib=rb-4.1.0&q=85";

export default function MockupPage() {
    return (
        <div data-testid="mockup-page">
            <SectionHeader
                num="08 / 09"
                eyebrow="Website Mockup"
                title="The home page, in full."
                lede="A live interactive mockup of the bigschoolhouse.com homepage built with the kit's components. This is how the system breathes when it has a job to do."
            />

            <section className="px-6 md:px-12 lg:px-20 pb-20">
                {/* Browser chrome */}
                <div
                    className="rounded-sm overflow-hidden border swatch-shadow"
                    style={{ borderColor: "var(--bsh-rule)" }}
                    data-testid="mockup-frame"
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
                            bigschoolhouse.com
                        </div>
                    </div>

                    {/* Mock homepage */}
                    <div style={{ background: "var(--bsh-cream)" }}>
                        {/* Nav */}
                        <header className="px-8 md:px-14 py-5 flex items-center justify-between border-b" style={{ borderColor: "var(--bsh-rule)" }}>
                            <div className="flex items-center gap-2.5">
                                <Schoolhouse size={28} color="var(--bsh-navy)" />
                                <span className="font-serif-display text-lg">Big School House</span>
                            </div>
                            <nav className="hidden md:flex items-center gap-8 text-sm">
                                <a className="hover:text-[var(--bsh-clay)] transition">For Parents</a>
                                <a className="hover:text-[var(--bsh-clay)] transition">For Teachers</a>
                                <a className="hover:text-[var(--bsh-clay)] transition">Pricing</a>
                                <a className="hover:text-[var(--bsh-clay)] transition">Our Method</a>
                            </nav>
                            <a
                                className="text-xs px-4 py-2.5 rounded-sm transition-all hover:-translate-y-0.5"
                                style={{ background: "var(--bsh-navy)", color: "var(--bsh-cream)" }}
                            >
                                Find a teacher
                            </a>
                        </header>

                        {/* Hero */}
                        <section className="px-8 md:px-14 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
                            <div className="lg:col-span-7">
                                <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-6">
                                    Verified · Licensed · In-Person
                                </div>
                                <h1
                                    className="font-serif-display text-5xl md:text-6xl lg:text-7xl leading-[0.95]"
                                    style={{ color: "var(--bsh-navy)" }}
                                >
                                    The tutor you'd trust with
                                    <br />
                                    <em className="not-italic" style={{ color: "var(--bsh-clay)" }}>your own child.</em>
                                </h1>
                                <p className="mt-8 text-lg max-w-lg leading-relaxed opacity-80">
                                    Every teacher on Big School House is degreed, currently or
                                    recently licensed, and background-checked. We connect families
                                    with the right educator — in-person, on a schedule that
                                    works.
                                </p>
                                <div className="mt-10 flex flex-wrap gap-3">
                                    <a
                                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm text-sm font-medium"
                                        style={{ background: "var(--bsh-navy)", color: "var(--bsh-cream)" }}
                                    >
                                        Find a teacher near you
                                        <ArrowUpRight size={16} />
                                    </a>
                                    <a
                                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm text-sm font-medium border"
                                        style={{ borderColor: "var(--bsh-navy)" }}
                                    >
                                        Teach with us
                                    </a>
                                </div>
                                <div className="mt-10 flex items-center gap-6 text-xs opacity-70">
                                    <div className="flex items-center gap-1.5">
                                        <Star size={14} fill="var(--bsh-clay)" strokeWidth={0} />
                                        <Star size={14} fill="var(--bsh-clay)" strokeWidth={0} />
                                        <Star size={14} fill="var(--bsh-clay)" strokeWidth={0} />
                                        <Star size={14} fill="var(--bsh-clay)" strokeWidth={0} />
                                        <Star size={14} fill="var(--bsh-clay)" strokeWidth={0} />
                                        <span className="ml-1">4.9 · 1,200+ families</span>
                                    </div>
                                    <span className="opacity-60">Atlanta · Charlotte · Dallas</span>
                                </div>
                            </div>
                            <div className="lg:col-span-5">
                                <div className="relative aspect-[4/5] rounded-sm overflow-hidden swatch-shadow">
                                    <img src={HERO} className="absolute inset-0 w-full h-full object-cover" alt="" />
                                    <div
                                        className="absolute left-5 bottom-5 right-5 p-5 rounded-sm backdrop-blur-md"
                                        style={{ background: "rgba(253,251,247,0.92)" }}
                                    >
                                        <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-1">
                                            Match in 48 hours
                                        </div>
                                        <p className="text-sm">
                                            Tell us about your student. We hand-match within two
                                            business days.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Trust strip */}
                        <section
                            className="px-8 md:px-14 py-10 border-y"
                            style={{ borderColor: "var(--bsh-rule)", background: "var(--bsh-cream-deep)" }}
                        >
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                {[
                                    [ShieldCheck, "Background-checked"],
                                    [GraduationCap, "Degreed teachers"],
                                    [Heart, "Same teacher, every week"],
                                    [Star, "Top 5% acceptance"],
                                ].map(([Icon, label], i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <Icon size={20} color="var(--bsh-clay)" strokeWidth={1.5} />
                                        <span className="font-serif-display text-base">{label}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Tiers */}
                        <section className="px-8 md:px-14 py-20">
                            <div className="flex items-baseline justify-between mb-12 flex-wrap gap-4">
                                <h2 className="font-serif-display text-3xl md:text-5xl" style={{ color: "var(--bsh-navy)" }}>
                                    A tier for every family.
                                </h2>
                                <span className="tracking-eyebrow opacity-60">5 plans · Cancel anytime</span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-px" style={{ background: "var(--bsh-rule)" }}>
                                {[
                                    ["Foundation", "$145", "2 hrs / mo"],
                                    ["Scholar", "$215", "3 hrs / mo"],
                                    ["Builder", "$290", "4 hrs / mo"],
                                    ["Intensive", "$435", "6 hrs / mo"],
                                    ["Full Immersion", "$580", "8 hrs / mo"],
                                ].map(([name, price, hrs], i) => (
                                    <div key={name} className="p-7 hover-lift" style={{ background: i === 2 ? "var(--bsh-navy)" : "var(--bsh-cream)", color: i === 2 ? "var(--bsh-cream)" : "var(--bsh-navy)" }}>
                                        <div className="tracking-eyebrow" style={{ color: i === 2 ? "var(--bsh-clay)" : "var(--bsh-clay)" }}>{i === 2 ? "Most chosen" : `Tier ${i + 1}`}</div>
                                        <h3 className="font-serif-display text-2xl mt-3">{name}</h3>
                                        <div className="font-serif-display text-4xl mt-6">{price}</div>
                                        <div className="text-xs opacity-70 mt-1">per month</div>
                                        <div className="mt-6 font-mono-brand text-xs opacity-80">{hrs}</div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Quote */}
                        <section
                            className="px-8 md:px-14 py-24 text-center"
                            style={{ background: "var(--bsh-navy)", color: "var(--bsh-cream)" }}
                        >
                            <Schoolhouse size={36} color="var(--bsh-cream)" className="mx-auto mb-8 opacity-80" />
                            <p className="font-serif-display text-3xl md:text-5xl max-w-3xl mx-auto leading-tight">
                                "For the first time, my son looks forward to his Wednesdays. He has
                                a teacher. Not a tutor — a teacher."
                            </p>
                            <div className="mt-8 tracking-eyebrow text-[var(--bsh-clay)]">
                                Lauren M. · Parent, Atlanta
                            </div>
                        </section>

                        {/* Footer */}
                        <footer
                            className="px-8 md:px-14 py-10 border-t flex flex-col md:flex-row gap-4 md:items-center md:justify-between"
                            style={{ borderColor: "var(--bsh-rule)" }}
                        >
                            <div className="flex items-center gap-2.5">
                                <Schoolhouse size={24} color="var(--bsh-navy)" />
                                <span className="font-serif-display">Big School House</span>
                            </div>
                            <div className="font-mono-brand text-[0.7rem] opacity-60">
                                © 2026 · bigschoolhouse.com · Built for the families who care.
                            </div>
                        </footer>
                    </div>
                </div>
            </section>

            {/* UI Components below */}
            <section className="px-6 md:px-12 lg:px-20 pb-20">
                <div className="rule mb-12" />
                <h2 className="font-serif-display text-2xl md:text-3xl mb-8">
                    UI components used
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Buttons */}
                    <div className="p-8 rounded-sm border" style={{ borderColor: "var(--bsh-rule)" }} data-testid="ui-buttons">
                        <div className="tracking-eyebrow opacity-60 mb-5">Buttons</div>
                        <div className="space-y-3">
                            <button className="block w-full text-left text-sm px-5 py-3 rounded-sm" style={{ background: "var(--bsh-navy)", color: "var(--bsh-cream)" }}>
                                Primary — navy
                            </button>
                            <button className="block w-full text-left text-sm px-5 py-3 rounded-sm border" style={{ borderColor: "var(--bsh-navy)" }}>
                                Secondary — outline
                            </button>
                            <button className="block w-full text-left text-sm px-5 py-3 rounded-sm" style={{ background: "var(--bsh-clay)", color: "var(--bsh-cream)" }}>
                                Accent — clay
                            </button>
                            <button className="block w-full text-left text-sm px-5 py-3 rounded-sm" style={{ background: "transparent", color: "var(--bsh-navy)", textDecoration: "underline", textUnderlineOffset: 4 }}>
                                Ghost / inline
                            </button>
                        </div>
                    </div>

                    {/* Badges */}
                    <div className="p-8 rounded-sm border" style={{ borderColor: "var(--bsh-rule)" }} data-testid="ui-badges">
                        <div className="tracking-eyebrow opacity-60 mb-5">Badges</div>
                        <div className="flex flex-wrap gap-2">
                            {["Verified", "Licensed", "K–7", "New", "Bestseller", "Limited"].map((b) => (
                                <span key={b} className="inline-flex items-center px-3 py-1 rounded-full text-[0.7rem] tracking-wider uppercase font-medium border" style={{ borderColor: "var(--bsh-navy)", color: "var(--bsh-navy)", background: "var(--bsh-cream)" }}>
                                    {b}
                                </span>
                            ))}
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-[0.7rem] tracking-wider uppercase font-medium" style={{ background: "var(--bsh-clay)", color: "var(--bsh-cream)" }}>
                                Premium
                            </span>
                        </div>
                    </div>

                    {/* Input + Card */}
                    <div className="p-8 rounded-sm border" style={{ borderColor: "var(--bsh-rule)" }} data-testid="ui-input">
                        <div className="tracking-eyebrow opacity-60 mb-5">Form input</div>
                        <label className="text-xs opacity-70">Zip code</label>
                        <input
                            className="block w-full mt-1 px-4 py-3 bg-transparent border-b focus:outline-none focus:border-[var(--bsh-clay)] transition"
                            style={{ borderColor: "var(--bsh-rule)" }}
                            placeholder="30307"
                        />
                        <button className="mt-5 inline-flex items-center gap-2 text-xs px-5 py-2.5 rounded-sm" style={{ background: "var(--bsh-navy)", color: "var(--bsh-cream)" }}>
                            Check availability →
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}

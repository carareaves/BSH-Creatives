import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, ShieldCheck, Users, Sparkles } from "lucide-react";
import { Schoolhouse } from "@/components/BrandLogo";

const HERO_IMG =
    "https://images.unsplash.com/photo-1758685733907-42e9651721f5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwdHV0b3JpbmclMjBzdHVkZW50fGVufDB8fHx8MTc3ODY5MDkyMXww&ixlib=rb-4.1.0&q=85";

export default function Overview() {
    return (
        <div data-testid="overview-page">
            {/* HERO */}
            <section className="relative px-6 md:px-12 lg:px-20 pt-16 md:pt-24 pb-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
                    <div className="lg:col-span-7 fade-up">
                        <div className="flex items-baseline gap-6 mb-8">
                            <span className="font-mono-brand text-xs opacity-60">01 / 09</span>
                            <span className="tracking-eyebrow text-[var(--bsh-clay)]">
                                The Brand Identity Kit
                            </span>
                        </div>
                        <h1
                            className="font-serif-display text-[2.8rem] sm:text-6xl lg:text-[5.5rem] leading-[0.92] tracking-tight"
                            style={{ color: "var(--bsh-navy)" }}
                            data-testid="overview-title"
                        >
                            A schoolhouse,
                            <br />
                            <em className="not-italic" style={{ color: "var(--bsh-clay)" }}>
                                reimagined.
                            </em>
                        </h1>
                        <p className="mt-8 text-lg md:text-xl max-w-xl leading-relaxed opacity-85">
                            Big School House is the premier in-person tutoring platform —
                            built on verified, licensed, degreed teachers and a quiet
                            confidence in what genuine learning actually looks like. This
                            kit is the visual language of that promise.
                        </p>
                        <div className="mt-12 flex flex-wrap gap-3">
                            <Link
                                to="/downloads"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm text-sm font-medium transition-all hover:-translate-y-0.5"
                                style={{ background: "var(--bsh-clay)", color: "var(--bsh-cream)" }}
                                data-testid="cta-downloads"
                            >
                                Download the kit
                                <ArrowUpRight size={16} />
                            </Link>
                            <Link
                                to="/logo"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm text-sm font-medium transition-all hover:-translate-y-0.5"
                                style={{ background: "var(--bsh-navy)", color: "var(--bsh-cream)" }}
                                data-testid="cta-explore-kit"
                            >
                                Explore the kit
                                <ArrowUpRight size={16} />
                            </Link>
                            <Link
                                to="/sheet"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm text-sm font-medium border transition-all hover:bg-[var(--bsh-navy)] hover:text-[var(--bsh-cream)]"
                                style={{ borderColor: "var(--bsh-navy)", color: "var(--bsh-navy)" }}
                                data-testid="cta-one-page-sheet"
                            >
                                One-page brand sheet
                            </Link>
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                            <img
                                src={HERO_IMG}
                                alt="A licensed teacher tutoring a young student with a workbook."
                                className="absolute inset-0 w-full h-full object-cover"
                                data-testid="overview-hero-image"
                            />
                            <div
                                className="absolute inset-0 mix-blend-multiply"
                                style={{
                                    background:
                                        "linear-gradient(180deg, rgba(15,28,63,0.05) 0%, rgba(15,28,63,0.35) 100%)",
                                }}
                            />
                            <div
                                className="absolute left-5 bottom-5 right-5 p-5 rounded-sm backdrop-blur-md"
                                style={{ background: "rgba(253,251,247,0.85)" }}
                            >
                                <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-2">
                                    Tagline
                                </div>
                                <div className="font-serif-display text-xl leading-snug">
                                    Consistency is not an accident — it is the product.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* MISSION */}
            <section
                className="px-6 md:px-12 lg:px-20 py-20 border-y"
                style={{ borderColor: "var(--bsh-rule)", background: "var(--bsh-cream-deep)" }}
            >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                    <div className="md:col-span-3">
                        <div className="tracking-eyebrow text-[var(--bsh-clay)]">Mission</div>
                    </div>
                    <p
                        className="md:col-span-9 font-serif-display text-3xl md:text-4xl leading-[1.15]"
                        style={{ color: "var(--bsh-navy)" }}
                        data-testid="overview-mission"
                    >
                        To empower academic mastery by connecting every student with a
                        verified, degreed, licensed teacher — for consistent, in-person
                        instruction that builds deep understanding and lifelong learning.
                    </p>
                </div>

                <div className="rule my-16" />

                <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                    <div className="md:col-span-3">
                        <div className="tracking-eyebrow text-[var(--bsh-clay)]">Vision</div>
                    </div>
                    <p
                        className="md:col-span-9 font-serif-display text-2xl md:text-3xl leading-[1.2] opacity-85"
                        data-testid="overview-vision"
                    >
                        To redefine supplemental education by setting the standard for
                        trusted, in-person, professional tutoring — creating a generation
                        of confident, capable, and well-supported students.
                    </p>
                </div>
            </section>

            {/* PILLARS */}
            <section className="px-6 md:px-12 lg:px-20 py-24">
                <div className="flex items-baseline justify-between flex-wrap gap-4 mb-12">
                    <h2
                        className="font-serif-display text-3xl md:text-5xl"
                        style={{ color: "var(--bsh-navy)" }}
                    >
                        Four quiet promises.
                    </h2>
                    <span className="tracking-eyebrow opacity-60">The pillars</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: "var(--bsh-rule)" }}>
                    {[
                        {
                            icon: ShieldCheck,
                            title: "Verified, every time.",
                            body: "Every teacher is degreed, licensed, and background-checked. No exceptions, no gig-workers, no guesswork.",
                        },
                        {
                            icon: Users,
                            title: "In-person, always.",
                            body: "Hands on paper. Eyes on the teacher. Real rooms, real books, real learning.",
                        },
                        {
                            icon: BookOpen,
                            title: "Structured, not scripted.",
                            body: "A real curriculum gives teachers a foundation — and gives families a clear, visible path forward.",
                        },
                        {
                            icon: Sparkles,
                            title: "Premium, on purpose.",
                            body: "Teachers paid as professionals. Families served as partners. Quality is the only model that scales.",
                        },
                    ].map(({ icon: Icon, title, body }, idx) => (
                        <div
                            key={title}
                            className="bg-[var(--bsh-cream)] p-8 md:p-10 hover-lift"
                            data-testid={`pillar-${idx}`}
                        >
                            <Icon size={22} color="var(--bsh-clay)" strokeWidth={1.6} />
                            <h3 className="mt-6 font-serif-display text-2xl leading-tight">
                                {title}
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed opacity-80">{body}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* QUICK NAV */}
            <section className="px-6 md:px-12 lg:px-20 pb-24">
                <div className="rule mb-12" />
                <div className="flex items-baseline justify-between flex-wrap gap-4 mb-10">
                    <h2 className="font-serif-display text-3xl md:text-4xl">
                        What's inside.
                    </h2>
                    <span className="tracking-eyebrow opacity-60">9 sections</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-2">
                    {[
                        ["02", "Logo System", "/logo"],
                        ["03", "Color Palette", "/color"],
                        ["04", "Typography", "/typography"],
                        ["05", "Voice & Messaging", "/voice"],
                        ["06", "Imagery Style", "/imagery"],
                        ["07", "Social Templates", "/social"],
                        ["08", "Home Mockup", "/mockup"],
                        ["08b", "For Parents Page", "/for-parents"],
                        ["08c", "For Teachers Page", "/for-teachers"],
                        ["09", "Brand in Motion", "/motion"],
                        ["10", "Do's & Don'ts", "/guidelines"],
                        ["↓", "Downloads", "/downloads"],
                    ].map(([num, label, href]) => (
                        <Link
                            key={label}
                            to={href}
                            className="group flex items-baseline gap-4 py-4 border-b transition-colors hover:text-[var(--bsh-clay)]"
                            style={{ borderColor: "var(--bsh-rule)" }}
                            data-testid={`quick-nav-${label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                        >
                            <span className="font-mono-brand text-xs opacity-60">{num}</span>
                            <span className="font-serif-display text-xl">{label}</span>
                            <ArrowUpRight
                                size={16}
                                className="ml-auto opacity-30 group-hover:opacity-100 transition"
                            />
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}

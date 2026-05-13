import React from "react";
import SectionHeader from "@/components/SectionHeader";
import { Schoolhouse, AppIcon, LogoVertical } from "@/components/BrandLogo";

const POST_IMG_1 =
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80";
const POST_IMG_2 =
    "https://images.pexels.com/photos/5311406/pexels-photo-5311406.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";
const COVER_IMG =
    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1600&q=80";

export default function SocialPage() {
    return (
        <div data-testid="social-page">
            <SectionHeader
                num="07 / 09"
                eyebrow="Social Media Assets"
                title="Editorial on Instagram. Authoritative on LinkedIn."
                lede="Templates are intentionally simple — a serif headline, a small accent rule, the schoolhouse mark. Restraint is the system."
            />

            {/* Profile + Cover */}
            <section className="px-6 md:px-12 lg:px-20 pb-16">
                <div className="flex items-baseline justify-between mb-8">
                    <h2 className="font-serif-display text-2xl md:text-3xl">
                        Profile &amp; cover
                    </h2>
                    <span className="font-mono-brand text-xs opacity-60">IG · LI · FB</span>
                </div>

                {/* Cover */}
                <div
                    className="relative rounded-sm overflow-hidden aspect-[4/1] swatch-shadow"
                    data-testid="social-cover"
                >
                    <img src={COVER_IMG} alt="Cover" className="absolute inset-0 w-full h-full object-cover" />
                    <div
                        className="absolute inset-0"
                        style={{
                            background:
                                "linear-gradient(90deg, rgba(15,28,63,0.85) 0%, rgba(15,28,63,0.35) 60%, rgba(15,28,63,0.1) 100%)",
                        }}
                    />
                    <div className="absolute inset-0 px-8 md:px-16 flex items-center">
                        <div style={{ color: "var(--bsh-cream)" }}>
                            <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-3">
                                Premier, in-person tutoring
                            </div>
                            <div className="font-serif-display text-2xl md:text-5xl leading-tight max-w-xl">
                                The schoolhouse,<br />reimagined.
                            </div>
                        </div>
                    </div>
                </div>

                {/* Profile pictures */}
                <div className="mt-8 grid grid-cols-3 sm:grid-cols-6 gap-6 items-end">
                    {[120, 96, 72, 56, 40, 28].map((sz, i) => (
                        <div key={i} className="flex flex-col items-center gap-2" data-testid={`avatar-${sz}`}>
                            <AppIcon size={sz} />
                            <span className="font-mono-brand text-[0.62rem] opacity-60">{sz}px</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Post Templates */}
            <section
                className="px-6 md:px-12 lg:px-20 py-16 border-t"
                style={{ borderColor: "var(--bsh-rule)" }}
            >
                <div className="flex items-baseline justify-between mb-10">
                    <h2 className="font-serif-display text-2xl md:text-3xl">Post templates</h2>
                    <span className="font-mono-brand text-xs opacity-60">1080 × 1080</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Template A — Editorial Quote */}
                    <div
                        className="aspect-square p-10 flex flex-col justify-between rounded-sm swatch-shadow hover-lift"
                        style={{ background: "var(--bsh-cream)" }}
                        data-testid="post-template-quote"
                    >
                        <Schoolhouse size={32} color="var(--bsh-navy)" />
                        <div>
                            <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-3">
                                On the work
                            </div>
                            <p className="font-serif-display text-2xl leading-tight" style={{ color: "var(--bsh-navy)" }}>
                                "Consistency is not an accident — it is the product."
                            </p>
                        </div>
                        <div className="flex items-center justify-between font-mono-brand text-[0.62rem] opacity-60">
                            <span>@bigschoolhouse</span>
                            <span>01</span>
                        </div>
                    </div>

                    {/* Template B — Navy hero */}
                    <div
                        className="aspect-square p-10 flex flex-col justify-between rounded-sm swatch-shadow hover-lift"
                        style={{ background: "var(--bsh-navy)", color: "var(--bsh-cream)" }}
                        data-testid="post-template-navy"
                    >
                        <Schoolhouse size={32} color="var(--bsh-cream)" />
                        <div>
                            <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-3">
                                For teachers
                            </div>
                            <p className="font-serif-display text-3xl leading-tight">
                                Paid as the professional you trained to be.
                            </p>
                            <div
                                className="mt-6 inline-flex items-center px-4 py-2 rounded-sm text-xs"
                                style={{ background: "var(--bsh-clay)" }}
                            >
                                Join the waitlist →
                            </div>
                        </div>
                        <div className="flex items-center justify-between font-mono-brand text-[0.62rem] opacity-60">
                            <span>@bigschoolhouse</span>
                            <span>02</span>
                        </div>
                    </div>

                    {/* Template C — Image */}
                    <div
                        className="aspect-square relative overflow-hidden rounded-sm swatch-shadow hover-lift"
                        data-testid="post-template-image"
                    >
                        <img src={POST_IMG_1} className="absolute inset-0 w-full h-full object-cover" alt="" />
                        <div
                            className="absolute inset-0"
                            style={{
                                background:
                                    "linear-gradient(180deg, rgba(15,28,63,0.1) 0%, rgba(15,28,63,0.7) 100%)",
                            }}
                        />
                        <div className="absolute inset-0 p-8 flex flex-col justify-between" style={{ color: "var(--bsh-cream)" }}>
                            <Schoolhouse size={28} color="var(--bsh-cream)" />
                            <div>
                                <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-3 brightness-125">
                                    The classroom, brought home
                                </div>
                                <p className="font-serif-display text-2xl leading-tight">
                                    Hands on workbooks. Eyes on the teacher.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Template D — Stat */}
                    <div
                        className="aspect-square p-10 flex flex-col justify-between rounded-sm swatch-shadow hover-lift"
                        style={{ background: "var(--bsh-clay)", color: "var(--bsh-cream)" }}
                        data-testid="post-template-stat"
                    >
                        <Schoolhouse size={32} color="var(--bsh-cream)" />
                        <div>
                            <div className="font-serif-display text-[5.5rem] leading-none" style={{ fontWeight: 500 }}>
                                100%
                            </div>
                            <p className="mt-2 font-serif-display text-xl leading-snug">
                                of our teachers are licensed, degreed, and background-checked.
                            </p>
                        </div>
                        <div className="font-mono-brand text-[0.62rem] opacity-80">
                            #BigSchoolHouse
                        </div>
                    </div>

                    {/* Template E — Carousel intro */}
                    <div
                        className="aspect-square p-10 flex flex-col justify-between rounded-sm swatch-shadow hover-lift"
                        style={{ background: "var(--bsh-sage)", color: "var(--bsh-cream)" }}
                        data-testid="post-template-sage"
                    >
                        <Schoolhouse size={32} color="var(--bsh-cream)" />
                        <div>
                            <div className="tracking-eyebrow brightness-125 mb-3">Inside the model</div>
                            <p className="font-serif-display text-2xl leading-tight">
                                Five things we'll never compromise on.
                            </p>
                            <div className="mt-6 font-mono-brand text-xs opacity-90">Swipe →</div>
                        </div>
                        <div className="font-mono-brand text-[0.62rem] opacity-80">01 / 06</div>
                    </div>

                    {/* Template F — Image B */}
                    <div
                        className="aspect-square relative overflow-hidden rounded-sm swatch-shadow hover-lift"
                        data-testid="post-template-image-2"
                    >
                        <img src={POST_IMG_2} className="absolute inset-0 w-full h-full object-cover" alt="" />
                        <div className="absolute inset-0" style={{ background: "rgba(253,251,247,0.15)" }} />
                        <div className="absolute left-6 bottom-6 right-6 p-5 rounded-sm" style={{ background: "rgba(253,251,247,0.94)" }}>
                            <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-2">For parents</div>
                            <p className="font-serif-display text-lg leading-snug" style={{ color: "var(--bsh-navy)" }}>
                                The tutor you'd trust with your own child.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Story Templates */}
            <section className="px-6 md:px-12 lg:px-20 py-16">
                <div className="flex items-baseline justify-between mb-10">
                    <h2 className="font-serif-display text-2xl md:text-3xl">Stories &amp; reels</h2>
                    <span className="font-mono-brand text-xs opacity-60">1080 × 1920</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { bg: "var(--bsh-cream)", color: "var(--bsh-navy)", title: "A schoolhouse, reimagined.", eyebrow: "Hello" },
                        { bg: "var(--bsh-navy)", color: "var(--bsh-cream)", title: "Now matching in Atlanta.", eyebrow: "Open" },
                        { bg: "var(--bsh-clay)", color: "var(--bsh-cream)", title: "Teachers earn $65–70/hr.", eyebrow: "For teachers" },
                        { bg: "var(--bsh-sage)", color: "var(--bsh-cream)", title: "Subscriptions from $145/mo.", eyebrow: "For families" },
                    ].map((s, i) => (
                        <div
                            key={i}
                            className="aspect-[9/16] p-6 flex flex-col justify-between rounded-sm swatch-shadow hover-lift"
                            style={{ background: s.bg, color: s.color }}
                            data-testid={`story-${i}`}
                        >
                            <div className="tracking-eyebrow opacity-80">{s.eyebrow}</div>
                            <div>
                                <Schoolhouse size={28} color={s.color} className="mb-4" />
                                <div className="font-serif-display text-xl leading-tight">{s.title}</div>
                            </div>
                            <div className="font-mono-brand text-[0.6rem] opacity-70">@bigschoolhouse</div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

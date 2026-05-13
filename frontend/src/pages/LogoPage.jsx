import React from "react";
import SectionHeader from "@/components/SectionHeader";
import {
    Schoolhouse,
    LogoHorizontal,
    LogoVertical,
    Monogram,
    AppIcon,
} from "@/components/BrandLogo";

const AI_LOGO_URL =
    "https://static.prod-images.emergentagent.com/jobs/e22ce67d-4334-458e-94eb-f56ef9edc8e0/images/522a8b1ea35a67c5420963a4a924c1bb798d15a4456df123dfe5be204c60bf69.png";
const AI_ICON_URL =
    "https://static.prod-images.emergentagent.com/jobs/e22ce67d-4334-458e-94eb-f56ef9edc8e0/images/84a1404fc42c32f7e50b1c24954d2afcb8adce06d995c183b9c3a4429a44d6aa.png";

function LogoSlate({ children, label, bg, testid, dark = false }) {
    return (
        <div className="flex flex-col" data-testid={testid}>
            <div
                className="aspect-[5/4] flex items-center justify-center rounded-sm swatch-shadow p-10 hover-lift"
                style={{ background: bg }}
            >
                {children}
            </div>
            <div className="flex items-baseline justify-between mt-3 text-xs">
                <span className="tracking-eyebrow opacity-70">{label}</span>
                <span className="font-mono-brand opacity-50">
                    {dark ? "On Navy" : "On Cream"}
                </span>
            </div>
        </div>
    );
}

export default function LogoPage() {
    return (
        <div data-testid="logo-page">
            <SectionHeader
                num="02 / 09"
                eyebrow="The Logo System"
                title="A schoolhouse you can build a brand on."
                lede="Our mark is a quiet architectural silhouette — a pitched roof, a bell, a single arched door. It reads as confidence at any size, from app icon to building signage."
            />

            {/* Primary */}
            <section className="px-6 md:px-12 lg:px-20 pb-20">
                <div className="flex items-baseline justify-between mb-8">
                    <h2 className="font-serif-display text-2xl md:text-3xl">Primary Logo</h2>
                    <span className="font-mono-brand text-xs opacity-60">PR–01</span>
                </div>
                <div
                    className="aspect-[16/9] rounded-sm swatch-shadow flex items-center justify-center p-12 md:p-20"
                    style={{ background: "var(--bsh-cream)" }}
                    data-testid="primary-logo-frame"
                >
                    <LogoVertical />
                </div>
                <p className="mt-6 max-w-2xl opacity-80 text-sm leading-relaxed">
                    The vertical lockup is our primary configuration — built for hero
                    moments: covers, signage, the front of a workbook. Always allow at
                    least 1× the schoolhouse height as clear space on every side.
                </p>
            </section>

            {/* Variants Grid */}
            <section className="px-6 md:px-12 lg:px-20 pb-20">
                <div className="flex items-baseline justify-between mb-8">
                    <h2 className="font-serif-display text-2xl md:text-3xl">
                        Secondary lockups
                    </h2>
                    <span className="font-mono-brand text-xs opacity-60">PR–02 · 03</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <LogoSlate
                        label="Horizontal · navy on cream"
                        bg="var(--bsh-cream)"
                        testid="logo-horizontal-cream"
                    >
                        <LogoHorizontal />
                    </LogoSlate>
                    <LogoSlate
                        label="Horizontal · cream on navy"
                        bg="var(--bsh-navy)"
                        testid="logo-horizontal-navy"
                        dark
                    >
                        <LogoHorizontal
                            color="var(--bsh-cream)"
                            accent="var(--bsh-cream)"
                        />
                    </LogoSlate>
                </div>
            </section>

            {/* Mark + Icon + Monogram */}
            <section className="px-6 md:px-12 lg:px-20 pb-20">
                <div className="flex items-baseline justify-between mb-8">
                    <h2 className="font-serif-display text-2xl md:text-3xl">
                        The mark, the icon, the monogram.
                    </h2>
                    <span className="font-mono-brand text-xs opacity-60">PR–04 · 05 · 06</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <LogoSlate label="The Mark" bg="var(--bsh-cream-deep)" testid="logo-mark">
                        <Schoolhouse size={120} color="var(--bsh-navy)" />
                    </LogoSlate>
                    <LogoSlate label="App Icon" bg="var(--bsh-cream-deep)" testid="logo-app-icon">
                        <AppIcon size={140} />
                    </LogoSlate>
                    <LogoSlate label="Monogram" bg="var(--bsh-cream-deep)" testid="logo-monogram">
                        <Monogram size={120} />
                    </LogoSlate>
                </div>
            </section>

            {/* Monochrome */}
            <section className="px-6 md:px-12 lg:px-20 pb-20">
                <div className="flex items-baseline justify-between mb-8">
                    <h2 className="font-serif-display text-2xl md:text-3xl">
                        Monochrome &amp; reverse.
                    </h2>
                    <span className="font-mono-brand text-xs opacity-60">PR–07 · 08</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <LogoSlate label="Solid black" bg="#FFFFFF" testid="logo-mono-black">
                        <Schoolhouse size={88} color="#0A1226" />
                    </LogoSlate>
                    <LogoSlate label="Solid clay" bg="var(--bsh-cream)" testid="logo-mono-clay">
                        <Schoolhouse size={88} color="var(--bsh-clay)" />
                    </LogoSlate>
                    <LogoSlate label="Reverse on navy" bg="var(--bsh-navy)" testid="logo-mono-reverse" dark>
                        <Schoolhouse size={88} color="var(--bsh-cream)" />
                    </LogoSlate>
                </div>
            </section>

            {/* AI Generated Concepts */}
            <section className="px-6 md:px-12 lg:px-20 pb-24">
                <div className="flex items-baseline justify-between mb-8">
                    <h2 className="font-serif-display text-2xl md:text-3xl">
                        Artisan concept renders.
                    </h2>
                    <span className="font-mono-brand text-xs opacity-60">CONCEPT</span>
                </div>
                <p className="max-w-2xl opacity-80 mb-8 text-sm leading-relaxed">
                    AI-rendered exploration of the schoolhouse mark as it might appear on
                    printed collateral and signage — a tactile, hand-finished feel that
                    reinforces the brand's editorial restraint.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div
                        className="aspect-[5/4] rounded-sm swatch-shadow overflow-hidden hover-lift"
                        data-testid="ai-logo-primary"
                    >
                        <img
                            src={AI_LOGO_URL}
                            alt="Big School House logo concept render"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div
                        className="aspect-[5/4] rounded-sm swatch-shadow overflow-hidden hover-lift"
                        data-testid="ai-logo-icon"
                    >
                        <img
                            src={AI_ICON_URL}
                            alt="Big School House icon concept render"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* Construction & Clearspace */}
            <section
                className="px-6 md:px-12 lg:px-20 py-16 border-t"
                style={{ borderColor: "var(--bsh-rule)" }}
            >
                <h2 className="font-serif-display text-2xl md:text-3xl mb-8">
                    Construction &amp; clearspace.
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                    <div
                        className="aspect-square rounded-sm swatch-shadow relative p-12"
                        style={{ background: "var(--bsh-cream)" }}
                        data-testid="logo-construction"
                    >
                        {/* clearspace guides */}
                        <div
                            className="absolute inset-12 border border-dashed"
                            style={{ borderColor: "var(--bsh-clay)", opacity: 0.5 }}
                        />
                        <div className="w-full h-full flex items-center justify-center">
                            <LogoVertical />
                        </div>
                    </div>
                    <ul className="space-y-4 text-sm leading-relaxed">
                        <li className="flex gap-4">
                            <span className="font-mono-brand text-xs opacity-60 pt-1">01</span>
                            <span>
                                <strong className="font-serif-display text-lg block mb-1">
                                    Minimum size
                                </strong>
                                Mark — 24 px digital / 0.4 in print. Wordmark lockup — 120 px / 1 in.
                            </span>
                        </li>
                        <li className="flex gap-4">
                            <span className="font-mono-brand text-xs opacity-60 pt-1">02</span>
                            <span>
                                <strong className="font-serif-display text-lg block mb-1">
                                    Clearspace
                                </strong>
                                Maintain 1× the schoolhouse-roof height as protected space on every
                                side. Nothing crosses the dashed perimeter.
                            </span>
                        </li>
                        <li className="flex gap-4">
                            <span className="font-mono-brand text-xs opacity-60 pt-1">03</span>
                            <span>
                                <strong className="font-serif-display text-lg block mb-1">
                                    Alignment
                                </strong>
                                The schoolhouse mark is always optically centered with the
                                wordmark's cap-height — never the baseline.
                            </span>
                        </li>
                    </ul>
                </div>
            </section>
        </div>
    );
}

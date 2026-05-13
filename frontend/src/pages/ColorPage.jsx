import React from "react";
import SectionHeader from "@/components/SectionHeader";
import CopyableSwatch from "@/components/CopyableSwatch";

const PRIMARY = [
    {
        name: "Scholarly Navy",
        role: "Primary · 01",
        hex: "#0F1C3F",
        rgb: "15, 28, 63",
        cmyk: "100, 85, 30, 65",
        textOn: "var(--bsh-cream)",
        testid: "swatch-navy",
    },
    {
        name: "Warm Cream",
        role: "Primary · 02",
        hex: "#FDFBF7",
        rgb: "253, 251, 247",
        cmyk: "0, 1, 3, 1",
        textOn: "var(--bsh-navy)",
        testid: "swatch-cream",
    },
];

const SECONDARY = [
    {
        name: "Terracotta Clay",
        role: "Accent · 01",
        hex: "#C25942",
        rgb: "194, 89, 66",
        cmyk: "15, 75, 75, 5",
        textOn: "var(--bsh-cream)",
        testid: "swatch-clay",
    },
    {
        name: "Sage Green",
        role: "Accent · 02",
        hex: "#839788",
        rgb: "131, 151, 136",
        cmyk: "50, 20, 45, 10",
        textOn: "var(--bsh-cream)",
        testid: "swatch-sage",
    },
    {
        name: "Cream Deep",
        role: "Surface",
        hex: "#F3EDE1",
        rgb: "243, 237, 225",
        cmyk: "2, 4, 11, 5",
        textOn: "var(--bsh-navy)",
        testid: "swatch-cream-deep",
    },
    {
        name: "Schoolboard Ink",
        role: "Text",
        hex: "#0A1226",
        rgb: "10, 18, 38",
        cmyk: "100, 90, 40, 75",
        textOn: "var(--bsh-cream)",
        testid: "swatch-ink",
    },
];

const NEUTRALS = [
    { name: "100", hex: "#F8F6F1" },
    { name: "200", hex: "#EDE7D9" },
    { name: "400", hex: "#B8B2A4" },
    { name: "600", hex: "#6F6A5F" },
    { name: "800", hex: "#2B2A26" },
];

export default function ColorPage() {
    return (
        <div data-testid="color-page">
            <SectionHeader
                num="03 / 09"
                eyebrow="The Color Palette"
                title="Navy that earns trust. Cream that gives breath."
                lede="The palette is built on two anchors — a deep, scholarly navy and a warm, almost-not-white cream. A measured terracotta and a quiet sage do the heavy lifting whenever warmth is required."
            />

            {/* Primary */}
            <section className="px-6 md:px-12 lg:px-20 pb-16">
                <div className="flex items-baseline justify-between mb-8">
                    <h2 className="font-serif-display text-2xl md:text-3xl">Primary</h2>
                    <span className="tracking-eyebrow opacity-60">Click to copy</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {PRIMARY.map((s) => (
                        <CopyableSwatch key={s.name} {...s} />
                    ))}
                </div>
            </section>

            {/* Secondary */}
            <section className="px-6 md:px-12 lg:px-20 pb-16">
                <div className="flex items-baseline justify-between mb-8">
                    <h2 className="font-serif-display text-2xl md:text-3xl">
                        Secondary &amp; surface
                    </h2>
                    <span className="tracking-eyebrow opacity-60">4 supporting</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {SECONDARY.map((s) => (
                        <CopyableSwatch key={s.name} {...s} />
                    ))}
                </div>
            </section>

            {/* Neutrals */}
            <section className="px-6 md:px-12 lg:px-20 pb-20">
                <div className="flex items-baseline justify-between mb-8">
                    <h2 className="font-serif-display text-2xl md:text-3xl">
                        Warm neutral scale
                    </h2>
                    <span className="tracking-eyebrow opacity-60">For UI surfaces</span>
                </div>
                <div className="flex h-32 rounded-sm overflow-hidden swatch-shadow" data-testid="neutral-scale">
                    {NEUTRALS.map((n) => (
                        <div
                            key={n.name}
                            className="flex-1 flex items-end justify-between px-4 py-3 font-mono-brand text-[0.7rem]"
                            style={{
                                background: n.hex,
                                color:
                                    n.name === "600" || n.name === "800"
                                        ? "var(--bsh-cream)"
                                        : "var(--bsh-navy)",
                            }}
                        >
                            <span>N-{n.name}</span>
                            <span className="opacity-70">{n.hex}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Usage Ratios */}
            <section
                className="px-6 md:px-12 lg:px-20 py-20 border-t"
                style={{ borderColor: "var(--bsh-rule)" }}
            >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                    <div className="md:col-span-4">
                        <h2 className="font-serif-display text-2xl md:text-3xl">
                            Usage ratio
                        </h2>
                        <p className="mt-4 text-sm opacity-80 leading-relaxed max-w-sm">
                            Cream dominates. Navy commands. Clay invites. Sage steadies.
                            Never let an accent shout louder than the navy.
                        </p>
                    </div>
                    <div className="md:col-span-8">
                        <div className="flex h-16 rounded-sm overflow-hidden swatch-shadow" data-testid="usage-ratio-bar">
                            <div
                                className="flex items-center justify-center text-xs font-mono-brand"
                                style={{ background: "var(--bsh-cream)", flex: 60, color: "var(--bsh-navy)" }}
                            >
                                Cream · 60%
                            </div>
                            <div
                                className="flex items-center justify-center text-xs font-mono-brand"
                                style={{ background: "var(--bsh-navy)", flex: 25, color: "var(--bsh-cream)" }}
                            >
                                Navy · 25%
                            </div>
                            <div
                                className="flex items-center justify-center text-xs font-mono-brand"
                                style={{ background: "var(--bsh-clay)", flex: 10, color: "var(--bsh-cream)" }}
                            >
                                Clay · 10%
                            </div>
                            <div
                                className="flex items-center justify-center text-xs font-mono-brand"
                                style={{ background: "var(--bsh-sage)", flex: 5, color: "var(--bsh-cream)" }}
                            >
                                Sage · 5%
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

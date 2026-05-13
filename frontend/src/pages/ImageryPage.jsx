import React, { useEffect, useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import { Schoolhouse } from "@/components/BrandLogo";
import { BookOpen, Feather, Compass, Library, Bookmark, Sparkles, RefreshCw } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const FALLBACKS = {
    "tutor-and-student":
        "https://images.unsplash.com/photo-1758685733907-42e9651721f5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwdHV0b3JpbmclMjBzdHVkZW50fGVufDB8fHx8MTc3ODY5MDkyMXww&ixlib=rb-4.1.0&q=85",
    "hands-on-workbook":
        "https://images.pexels.com/photos/5311406/pexels-photo-5311406.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "teacher-portrait":
        "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    "books-and-paper":
        "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80",
    "small-group":
        "https://images.unsplash.com/photo-1488751045188-3c55bbf9a3fa?auto=format&fit=crop&w=900&q=80",
    "schoolhouse-exterior":
        "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?auto=format&fit=crop&w=900&q=80",
};

export default function ImageryPage() {
    const [photos, setPhotos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [regenerating, setRegenerating] = useState(false);

    const fetchPhotos = async () => {
        try {
            const res = await fetch(`${BACKEND_URL}/api/photography`);
            const data = await res.json();
            setPhotos(data.photos || []);
        } catch (e) {
            setPhotos(Object.entries(FALLBACKS).map(([id, fb]) => ({
                id, caption: id.replace(/-/g, " "), ready: false, url: null,
            })));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPhotos();
        // Poll once after 8s to refresh as background generation completes
        const t = setTimeout(fetchPhotos, 8000);
        return () => clearTimeout(t);
    }, []);

    const regenerate = async () => {
        setRegenerating(true);
        try {
            await fetch(`${BACKEND_URL}/api/photography/generate`, { method: "POST" });
            setTimeout(fetchPhotos, 4000);
        } finally {
            setTimeout(() => setRegenerating(false), 4500);
        }
    };

    const readyCount = photos.filter((p) => p.ready).length;

    return (
        <div data-testid="imagery-page">
            <SectionHeader
                num="06 / 09"
                eyebrow="Imagery &amp; Photography"
                title="Original brand photography."
                lede="Every image below was generated for Big School House by Gemini Nano Banana — warm window light, hands on paper, real human focus. Stock photography never quite captures the brand. This does."
            />

            {/* AI Photo Grid */}
            <section className="px-6 md:px-12 lg:px-20 pb-16">
                <div className="flex items-baseline justify-between mb-8 flex-wrap gap-4">
                    <div className="flex items-baseline gap-4">
                        <h2 className="font-serif-display text-2xl md:text-3xl">
                            AI-rendered brand photography
                        </h2>
                        <span
                            className="inline-flex items-center gap-1.5 tracking-eyebrow"
                            style={{ color: "var(--bsh-clay)" }}
                        >
                            <Sparkles size={11} /> Nano Banana
                        </span>
                    </div>
                    <div className="flex items-center gap-4 font-mono-brand text-xs opacity-70">
                        <span data-testid="photos-ready-count">
                            {readyCount}/{photos.length || 6} ready
                        </span>
                        <button
                            onClick={regenerate}
                            disabled={regenerating}
                            className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-[var(--bsh-clay)] transition disabled:opacity-50"
                            data-testid="regen-photos-btn"
                        >
                            <RefreshCw size={11} className={regenerating ? "animate-spin" : ""} />
                            {regenerating ? "Generating…" : "Refresh"}
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[260px] md:auto-rows-[320px]">
                    {(loading ? Array.from({ length: 6 }, (_, i) => ({ id: `loading-${i}` })) : photos).map((p, i) => {
                        const src = p.ready
                            ? `${BACKEND_URL}${p.url}`
                            : FALLBACKS[p.id];
                        return (
                            <figure
                                key={p.id}
                                className={`relative overflow-hidden rounded-sm swatch-shadow group ${
                                    i === 0 ? "col-span-2 row-span-1 md:row-span-2 md:row-end-3" : ""
                                }`}
                                data-testid={`ai-photo-${p.id}`}
                            >
                                {src ? (
                                    <img
                                        src={src}
                                        alt={p.caption || ""}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        loading="lazy"
                                    />
                                ) : (
                                    <div
                                        className="w-full h-full flex items-center justify-center"
                                        style={{ background: "var(--bsh-cream-deep)" }}
                                    >
                                        <div className="animate-pulse opacity-60">
                                            <Schoolhouse size={42} color="var(--bsh-navy)" />
                                        </div>
                                    </div>
                                )}

                                {/* Caption */}
                                {p.caption && (
                                    <figcaption
                                        className="absolute left-3 bottom-3 right-3 px-3 py-2 rounded-sm flex items-center justify-between font-mono-brand text-[0.62rem] tracking-wider opacity-0 group-hover:opacity-100 transition-opacity"
                                        style={{
                                            background: "rgba(253,251,247,0.92)",
                                            color: "var(--bsh-navy)",
                                        }}
                                    >
                                        <span>{p.caption}</span>
                                        {p.ready && (
                                            <span
                                                className="px-2 py-0.5 rounded-full text-[0.55rem]"
                                                style={{ background: "var(--bsh-clay)", color: "var(--bsh-cream)" }}
                                            >
                                                AI
                                            </span>
                                        )}
                                    </figcaption>
                                )}
                            </figure>
                        );
                    })}
                </div>

                <p className="mt-6 text-sm opacity-70 max-w-2xl">
                    Photos are generated server-side on first boot and cached. If any image
                    above is still loading or using a stock fallback, hit <em>Refresh</em>{" "}
                    above — generation runs in the background and completes within a few
                    minutes.
                </p>
            </section>

            {/* Style Principles */}
            <section
                className="px-6 md:px-12 lg:px-20 py-20 border-t border-b"
                style={{ borderColor: "var(--bsh-rule)", background: "var(--bsh-cream-deep)" }}
            >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                    <div className="md:col-span-4">
                        <h2 className="font-serif-display text-2xl md:text-3xl">
                            Style principles
                        </h2>
                    </div>
                    <div className="md:col-span-8 space-y-6">
                        {[
                            ["Natural light, every time", "Window light, indoor warmth. Never harsh flash, never blue daylight bulbs."],
                            ["Hands and paper", "Show the physical work. Pencils, pages, textures. The screen is never the subject."],
                            ["Faces in focus, never staged", "Engagement is the only acceptable expression. No cheesy thumbs-up, no over-grinning."],
                            ["Earthy palette", "Photos should fall naturally inside our cream / clay / sage spectrum. Avoid neon, fluorescent, or overly saturated tones."],
                        ].map(([title, body]) => (
                            <div
                                key={title}
                                className="flex gap-5 pb-6 border-b last:border-0"
                                style={{ borderColor: "var(--bsh-rule)" }}
                                data-testid={`photo-principle-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                            >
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

            {/* Illustration Style */}
            <section className="px-6 md:px-12 lg:px-20 py-20">
                <div className="flex items-baseline justify-between mb-10">
                    <h2 className="font-serif-display text-2xl md:text-3xl">
                        Illustration system
                    </h2>
                    <span className="font-mono-brand text-xs opacity-60">
                        Line-art · Editorial
                    </span>
                </div>

                <div
                    className="aspect-[16/7] rounded-sm swatch-shadow p-10 md:p-16 grid grid-cols-3 md:grid-cols-6 items-center gap-6"
                    style={{ background: "var(--bsh-cream)" }}
                    data-testid="illustration-grid"
                >
                    {[Schoolhouse, BookOpen, Feather, Compass, Library, Bookmark].map((Icon, i) => (
                        <div
                            key={i}
                            className="flex items-center justify-center hover-lift"
                            data-testid={`illustration-${i}`}
                        >
                            {Icon === Schoolhouse ? (
                                <Schoolhouse size={64} color="var(--bsh-navy)" />
                            ) : (
                                <Icon size={56} strokeWidth={1.3} color="var(--bsh-navy)" />
                            )}
                        </div>
                    ))}
                </div>
                <p className="mt-6 max-w-2xl text-sm opacity-80 leading-relaxed">
                    Illustrations stay minimal — line-only, weight ~1.4–1.6, no fills. Used
                    sparingly: as section markers, in workbook chrome, and on simple
                    informational graphics. Never decorative for decoration's sake.
                </p>
            </section>
        </div>
    );
}

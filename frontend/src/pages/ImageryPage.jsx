import React from "react";
import SectionHeader from "@/components/SectionHeader";
import { Schoolhouse } from "@/components/BrandLogo";
import { BookOpen, Feather, Compass, Coffee, Library, Bookmark } from "lucide-react";

const photos = [
    {
        url: "https://images.unsplash.com/photo-1758685733907-42e9651721f5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwdHV0b3JpbmclMjBzdHVkZW50fGVufDB8fHx8MTc3ODY5MDkyMXww&ixlib=rb-4.1.0&q=85",
        caption: "Tutor and student, mid-lesson",
        size: "row-span-2",
    },
    {
        url: "https://images.pexels.com/photos/5311406/pexels-photo-5311406.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
        caption: "Hands-on workbook study",
    },
    {
        url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
        caption: "Books, paper, ink — the tools that work",
    },
    {
        url: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80",
        caption: "A library lit by window light",
    },
    {
        url: "https://images.unsplash.com/photo-1488751045188-3c55bbf9a3fa?auto=format&fit=crop&w=900&q=80",
        caption: "A child reading, quietly absorbed",
    },
];

export default function ImageryPage() {
    return (
        <div data-testid="imagery-page">
            <SectionHeader
                num="06 / 09"
                eyebrow="Imagery &amp; Photography"
                title="Real rooms. Real people. Real focus."
                lede="Every image we choose answers one question: does this look like learning that's actually happening? If not, we don't use it. We never use generic stock imagery, screens, or staged smiles."
            />

            {/* Photography Mood Board */}
            <section className="px-6 md:px-12 lg:px-20 pb-20">
                <div className="flex items-baseline justify-between mb-10">
                    <h2 className="font-serif-display text-2xl md:text-3xl">
                        Photography moodboard
                    </h2>
                    <span className="font-mono-brand text-xs opacity-60">
                        Editorial · Natural Light
                    </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[280px]">
                    {photos.map((p, i) => (
                        <figure
                            key={p.url}
                            className={`relative overflow-hidden rounded-sm swatch-shadow group ${
                                i === 0 ? "col-span-2 row-span-2" : ""
                            }`}
                            data-testid={`photo-${i}`}
                        >
                            <img
                                src={p.url}
                                alt={p.caption}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                loading="lazy"
                            />
                            <figcaption
                                className="absolute left-3 bottom-3 right-3 px-3 py-2 rounded-sm font-mono-brand text-[0.65rem] tracking-wider opacity-0 group-hover:opacity-100 transition-opacity"
                                style={{
                                    background: "rgba(253,251,247,0.92)",
                                    color: "var(--bsh-navy)",
                                }}
                            >
                                {p.caption}
                            </figcaption>
                        </figure>
                    ))}
                </div>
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

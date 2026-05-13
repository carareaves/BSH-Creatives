import React, { useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import { Download, FileText, FileImage, FileBox, Film, FileJson, Check, Loader2, Instagram } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const downloads = [
    {
        key: "logo-zip",
        url: `${BACKEND_URL}/api/download/logo-zip`,
        filename: "BigSchoolHouse_LogoSystem_v1.zip",
        icon: FileBox,
        title: "Logo System — Complete Bundle",
        format: "ZIP · 44 files",
        size: "~1 MB",
        contents: [
            "10 logo variants × 4 formats (SVG, PNG, JPEG, GIF)",
            "Adobe Swatch Exchange .ase color file",
            "Plain-text palette (HEX, RGB)",
            "Fonts README with Google Fonts links",
            "Usage notes & file-naming guide",
        ],
        accent: "var(--bsh-clay)",
    },
    {
        key: "kit-pdf",
        url: `${BACKEND_URL}/api/download/brand-kit-pdf`,
        filename: "BigSchoolHouse_BrandIdentityKit_v1.pdf",
        icon: FileText,
        title: "Full Brand Kit — PDF",
        format: "PDF · 9 spreads",
        size: "~100 KB",
        contents: [
            "Cover, Mission & Vision, Logo System",
            "Color Palette with hex codes",
            "Typography specimens (Fraunces · DM Sans)",
            "Voice, taglines & key messages",
            "Imagery principles & brand rules",
        ],
        accent: "var(--bsh-navy)",
    },
    {
        key: "kit-pptx",
        url: `${BACKEND_URL}/api/download/brand-kit-pptx`,
        filename: "BigSchoolHouse_BrandIdentityKit_v1.pptx",
        icon: FileImage,
        title: "Full Brand Kit — PowerPoint",
        format: "PPTX · 9 slides · 16:9",
        size: "~165 KB",
        contents: [
            "Editable Microsoft PowerPoint deck",
            "All logo variants embedded as images",
            "Color, typography & messaging slides",
            "Drop-in ready for investor decks or onboarding",
            "Use as a template for derivative presentations",
        ],
        accent: "var(--bsh-sage)",
    },
    {
        key: "reel-mp4",
        url: `${BACKEND_URL}/api/download/brand-reel-mp4`,
        filename: "BigSchoolHouse_BrandReel_v1.mp4",
        icon: Film,
        title: "Brand Reel — MP4",
        format: "MP4 · 1080p · 12s · H.264",
        size: "~1.6 MB",
        contents: [
            "12-second sequenced brand reel",
            "1920 × 1080 · 30 fps · loops cleanly",
            "Drop-in for paid social, retargeting, splash screens",
            "Editorial crossfades, no harsh cuts",
            "Real Fraunces type, not a substitute",
        ],
        accent: "var(--bsh-clay)",
    },
    {
        key: "reel-lottie",
        url: `${BACKEND_URL}/api/download/brand-reel-lottie`,
        filename: "BigSchoolHouse_BrandReel_v1.lottie.json",
        icon: FileJson,
        title: "Brand Reel — Lottie JSON",
        format: "JSON · vector · 13 layers",
        size: "~30 KB",
        contents: [
            "Bodymovin / Lottie JSON · scales infinitely",
            "Drop into After Effects, Figma, web (lottie-web)",
            "Same 12-second sequence as the MP4",
            "Editable colors, text, and timing per layer",
            "Tiny payload for the iOS / Android app splash",
        ],
        accent: "var(--bsh-navy)",
    },
    {
        key: "instagram-kit",
        url: `${BACKEND_URL}/api/download/instagram-kit`,
        statusUrl: `${BACKEND_URL}/api/instagram-kit/status`,
        filename: "BigSchoolHouse_InstagramKit_v1.zip",
        icon: Instagram,
        title: "Instagram Pre-Launch Kit",
        format: "ZIP · 180+ files · MP4 + JPEG",
        size: "~120 MB",
        contents: [
            "20 single-image posts — 1:1, 4:5, and 1.91:1",
            "20 carousel series × 5 slides (1080×1350)",
            "20 video posts — 1080×1080 MP4, ~4s each",
            "20 stories at 1080×1920",
            "20 Reels (1080×1920 MP4) + matching cover graphics",
            "POSTING_CALENDAR.txt — captions + hashtags for every asset",
        ],
        accent: "var(--bsh-clay)",
        gated: true,  // requires kit to be built before download
    },
    {
        key: "one-pager",
        url: `/sheet`,
        filename: "—",
        icon: FileText,
        title: "One-Page Brand Sheet",
        format: "Web · print to PDF",
        size: "—",
        contents: [
            "Single printable page summarising the kit",
            "Positioning · palette · type · key messages",
            "Designed to print on Letter / A4",
            "Open and hit ⌘+P / Ctrl+P",
            "Perfect for handoff to print vendors",
        ],
        accent: "var(--bsh-sage)",
        external: true,  // opens in new tab to /sheet
    },
];

function DownloadCard({ d }) {
    const [state, setState] = useState("idle"); // idle | downloading | done | preparing
    const [kitReady, setKitReady] = useState(!d.gated);
    const [kitCount, setKitCount] = useState(0);
    const Icon = d.icon;

    React.useEffect(() => {
        if (!d.gated || !d.statusUrl) return;
        let stopped = false;
        const tick = async () => {
            try {
                const r = await fetch(d.statusUrl);
                const j = await r.json();
                if (stopped) return;
                setKitReady(!!j.ready);
                setKitCount(j.file_count || 0);
                if (!j.ready) {
                    setTimeout(tick, 6000);
                }
            } catch (_) {
                if (!stopped) setTimeout(tick, 10000);
            }
        };
        tick();
        return () => { stopped = true; };
    }, [d.gated, d.statusUrl]);

    const handle = async () => {
        if (d.external) {
            window.open(d.url, "_blank", "noopener,noreferrer");
            return;
        }
        setState("downloading");
        try {
            const res = await fetch(d.url);
            const blob = await res.blob();
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download = d.filename;
            document.body.appendChild(link);
            link.click();
            link.remove();
            setState("done");
            setTimeout(() => setState("idle"), 2500);
        } catch (e) {
            setState("idle");
        }
    };

    const disabled = state === "downloading" || (d.gated && !kitReady);

    return (
        <article
            className="p-8 md:p-10 rounded-sm hover-lift flex flex-col"
            style={{ background: "var(--bsh-cream)", border: "1px solid var(--bsh-rule)" }}
            data-testid={`download-card-${d.key}`}
        >
            <div className="flex items-start justify-between mb-8">
                <div
                    className="w-14 h-14 rounded-sm flex items-center justify-center"
                    style={{ background: d.accent, color: "var(--bsh-cream)" }}
                >
                    <Icon size={22} strokeWidth={1.5} />
                </div>
                <div className="text-right">
                    <div className="font-mono-brand text-[0.7rem] opacity-60">{d.format}</div>
                    <div className="font-mono-brand text-[0.7rem] opacity-50">{d.size}</div>
                </div>
            </div>

            <h3 className="font-serif-display text-2xl leading-tight mb-4">{d.title}</h3>
            <ul className="space-y-1.5 text-sm opacity-80 mb-8 flex-1">
                {d.contents.map((c) => (
                    <li key={c} className="flex gap-2 items-start">
                        <span className="font-mono-brand text-[0.65rem] opacity-50 pt-1">—</span>
                        <span>{c}</span>
                    </li>
                ))}
            </ul>

            {d.gated && !kitReady && (
                <div
                    className="mb-3 text-[0.7rem] font-mono-brand opacity-70"
                    data-testid={`kit-status-${d.key}`}
                >
                    Rendering kit on first build… {kitCount > 0 ? `${kitCount} files ready` : "warming up"}
                </div>
            )}

            <button
                onClick={handle}
                disabled={disabled}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm text-sm font-medium transition-all hover:-translate-y-0.5 disabled:opacity-70"
                style={{ background: "var(--bsh-navy)", color: "var(--bsh-cream)" }}
                data-testid={`download-btn-${d.key}`}
            >
                {state === "downloading" && <><Loader2 size={14} className="animate-spin" /> Preparing…</>}
                {state === "done" && <><Check size={14} /> Saved to downloads</>}
                {state === "idle" && d.gated && !kitReady && <><Loader2 size={14} className="animate-spin" /> Building kit…</>}
                {state === "idle" && (!d.gated || kitReady) && (d.external
                    ? <><Download size={14} /> Open in new tab</>
                    : <><Download size={14} /> Download</>)}
            </button>
        </article>
    );
}

export default function DownloadsPage() {
    return (
        <div data-testid="downloads-page">
            <SectionHeader
                num="↓"
                eyebrow="Downloads"
                title="Take the brand with you."
                lede="Every artifact in this kit, packaged for the people who need it. Designers, marketers, social teams, founders — everything is one click away."
            />

            <section className="px-6 md:px-12 lg:px-20 pb-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {downloads.map((d) => (
                        <DownloadCard key={d.key} d={d} />
                    ))}
                </div>

                <div
                    className="mt-16 p-10 rounded-sm flex flex-col md:flex-row gap-6 items-start md:items-center justify-between"
                    style={{ background: "var(--bsh-navy)", color: "var(--bsh-cream)" }}
                    data-testid="downloads-fineprint"
                >
                    <div>
                        <div className="tracking-eyebrow text-[var(--bsh-clay)] mb-2">A note</div>
                        <p className="font-serif-display text-2xl max-w-xl leading-snug">
                            All files are generated fresh on each download — straight from
                            the master SVG sources used on this microsite.
                        </p>
                    </div>
                    <div className="font-mono-brand text-[0.7rem] opacity-60 text-right whitespace-nowrap">
                        v1.0 · Feb 2026
                    </div>
                </div>
            </section>
        </div>
    );
}

import React, { useState } from "react";
import { ExternalLink, Github, Globe, Copy, Check } from "lucide-react";

const pages = [
    {
        key: "index",
        label: "Home",
        file: "index.html",
        description: "Hero, premise, how-it-works, tier preview, FAQ.",
    },
    {
        key: "about",
        label: "About",
        file: "about.html",
        description: "Story, values, launch plan, company FAQ.",
    },
    {
        key: "parents",
        label: "For Parents",
        file: "parents.html",
        description: "Full pricing tiers, add-ons, safety, parent FAQ.",
    },
    {
        key: "teachers",
        label: "For Teachers",
        file: "teachers.html",
        description: "Pay, income examples, verification, teacher FAQ.",
    },
];

export default function LiveWebsitePage() {
    const [active, setActive] = useState("index");
    const [copied, setCopied] = useState(false);
    const activePage = pages.find((p) => p.key === active);
    const previewUrl = `/wix-site/${activePage.file}`;

    const copyPath = () => {
        navigator.clipboard.writeText(`/app/wix_site/${activePage.file}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
    };

    return (
        <div className="px-6 md:px-12 lg:px-20 pt-16 pb-12" data-testid="live-website-page">
            {/* Header */}
            <header className="mb-12 max-w-3xl">
                <div className="font-mono-brand text-xs tracking-eyebrow text-[var(--bsh-clay)] mb-4">
                    12 · MARKETING SITE
                </div>
                <h1 className="font-serif-display text-4xl md:text-5xl lg:text-6xl mb-6 leading-[1.05]">
                    Live Website
                </h1>
                <p className="text-lg leading-relaxed text-[var(--bsh-navy)]/80">
                    A 4-page marketing site built from this brand kit — Home, About, For Parents,
                    For Teachers. Each page is a single, self-contained HTML file ready to push
                    to GitHub and import into Wix.
                </p>
            </header>

            {/* Action row */}
            <div className="flex flex-wrap gap-3 mb-10" data-testid="action-row">
                <a
                    href={previewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--bsh-navy)] text-[var(--bsh-cream)] text-sm font-medium hover:bg-[var(--bsh-clay)] transition-colors rounded-sm"
                    data-testid="open-fullscreen"
                >
                    <ExternalLink size={14} />
                    Open full-screen
                </a>
                <button
                    onClick={copyPath}
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--bsh-navy)]/20 text-sm font-medium hover:border-[var(--bsh-navy)] transition-colors rounded-sm"
                    data-testid="copy-path"
                >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? "Path copied" : `Copy /app/wix_site/${activePage.file}`}
                </button>
                <a
                    href="/wix-site/index.html"
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--bsh-navy)]/20 text-sm font-medium hover:border-[var(--bsh-navy)] transition-colors rounded-sm"
                    data-testid="view-readme"
                >
                    <Globe size={14} />
                    View site directly
                </a>
            </div>

            {/* Page tabs */}
            <div
                className="flex flex-wrap gap-2 mb-6 border-b border-[var(--bsh-rule)] pb-0"
                role="tablist"
                data-testid="page-tabs"
            >
                {pages.map((p) => (
                    <button
                        key={p.key}
                        onClick={() => setActive(p.key)}
                        className={`px-4 py-3 text-sm font-medium transition-all border-b-2 -mb-px ${
                            active === p.key
                                ? "border-[var(--bsh-clay)] text-[var(--bsh-navy)]"
                                : "border-transparent text-[var(--bsh-navy)]/55 hover:text-[var(--bsh-navy)]"
                        }`}
                        data-testid={`tab-${p.key}`}
                    >
                        {p.label}
                    </button>
                ))}
            </div>

            {/* Description */}
            <p className="text-sm text-[var(--bsh-navy)]/65 mb-4" data-testid="page-description">
                {activePage.description}
            </p>

            {/* Preview frame */}
            <div
                className="border border-[var(--bsh-navy)]/15 rounded-sm overflow-hidden bg-white shadow-sm"
                style={{ height: "78vh", minHeight: 720 }}
                data-testid="preview-frame-wrapper"
            >
                <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[var(--bsh-rule)] bg-[var(--bsh-navy)]/5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                    <span className="ml-4 font-mono-brand text-xs text-[var(--bsh-navy)]/55">
                        bigschoolhouse.com{active === "index" ? "/" : `/${active}`}
                    </span>
                </div>
                <iframe
                    title={`${activePage.label} preview`}
                    src={previewUrl}
                    className="w-full h-full border-0"
                    data-testid="preview-iframe"
                />
            </div>

            {/* Push to Wix card */}
            <section className="mt-16 max-w-4xl" data-testid="wix-push-card">
                <div className="font-mono-brand text-xs tracking-eyebrow text-[var(--bsh-clay)] mb-3">
                    NEXT STEPS
                </div>
                <h2 className="font-serif-display text-3xl mb-6">Push to GitHub → Import to Wix</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="p-6 border border-[var(--bsh-rule)] bg-white">
                        <div className="font-mono-brand text-xs text-[var(--bsh-clay)] mb-2">01</div>
                        <div className="flex items-center gap-2 mb-2">
                            <Github size={16} />
                            <h3 className="font-serif-display text-lg m-0">Save to GitHub</h3>
                        </div>
                        <p className="text-sm text-[var(--bsh-navy)]/70 m-0">
                            Use the "Save to GitHub" button in the chat input to push the entire repo.
                            The marketing site lives in <span className="font-mono-brand">/wix_site/</span>.
                        </p>
                    </div>
                    <div className="p-6 border border-[var(--bsh-rule)] bg-white">
                        <div className="font-mono-brand text-xs text-[var(--bsh-clay)] mb-2">02</div>
                        <h3 className="font-serif-display text-lg mb-2">Wix Studio Embed</h3>
                        <p className="text-sm text-[var(--bsh-navy)]/70 m-0">
                            In Wix Studio, add an HTML embed per page and paste the contents. Inline
                            the CSS/JS first for single-file simplicity.
                        </p>
                    </div>
                    <div className="p-6 border border-[var(--bsh-rule)] bg-white">
                        <div className="font-mono-brand text-xs text-[var(--bsh-clay)] mb-2">03</div>
                        <h3 className="font-serif-display text-lg mb-2">Publish</h3>
                        <p className="text-sm text-[var(--bsh-navy)]/70 m-0">
                            Configure your custom domain, swap mailto CTAs for Wix Forms if desired,
                            and publish. Full instructions are in <span className="font-mono-brand">/wix_site/README.md</span>.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}

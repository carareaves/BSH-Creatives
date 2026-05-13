import React, { useState } from "react";
import { NavLink, Outlet, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Schoolhouse } from "@/components/BrandLogo";

const navItems = [
    { to: "/", label: "Overview", num: "01" },
    { to: "/logo", label: "Logo System", num: "02" },
    { to: "/color", label: "Color", num: "03" },
    { to: "/typography", label: "Typography", num: "04" },
    { to: "/voice", label: "Voice & Messaging", num: "05" },
    { to: "/imagery", label: "Imagery", num: "06" },
    { to: "/social", label: "Social Templates", num: "07" },
    { to: "/mockup", label: "Home Mockup", num: "08" },
    { to: "/for-parents", label: "For Parents", num: "08b" },
    { to: "/for-teachers", label: "For Teachers", num: "08c" },
    { to: "/motion", label: "Brand in Motion", num: "09" },
    { to: "/guidelines", label: "Guidelines", num: "10" },
    { to: "/sheet", label: "One-Page Sheet", num: "11" },
    { to: "/live-website", label: "Live Website", num: "12" },
    { to: "/downloads", label: "Downloads", num: "↓" },
];

export default function Layout() {
    const [open, setOpen] = useState(false);

    return (
        <div className="min-h-screen flex flex-col lg:flex-row" data-testid="brand-kit-layout">
            {/* Sidebar */}
            <aside
                className="hidden lg:flex w-[300px] xl:w-[340px] shrink-0 flex-col justify-between px-10 py-12 sticky top-0 h-screen"
                style={{ background: "var(--bsh-navy)", color: "var(--bsh-cream)" }}
                data-testid="brand-kit-sidebar"
            >
                <div>
                    <Link to="/" className="inline-flex items-center gap-3" data-testid="sidebar-logo">
                        <Schoolhouse size={36} color="var(--bsh-cream)" />
                        <div className="leading-tight">
                            <div className="font-serif-display text-xl">Big School House</div>
                            <div className="tracking-eyebrow text-[0.62rem] opacity-70 mt-1">
                                Brand Identity Kit
                            </div>
                        </div>
                    </Link>

                    <nav className="mt-14 flex flex-col gap-1" data-testid="brand-kit-nav">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.to === "/"}
                                data-testid={`nav-${item.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                                className={({ isActive }) =>
                                    `group flex items-baseline gap-4 py-2.5 border-b border-white/5 transition-all ${
                                        isActive ? "text-[var(--bsh-clay)]" : "text-white/80 hover:text-white"
                                    }`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        <span className="font-mono-brand text-[0.65rem] opacity-50">
                                            {item.num}
                                        </span>
                                        <span className="font-serif-display text-[1.05rem]">
                                            {item.label}
                                        </span>
                                        <span
                                            className={`ml-auto h-px transition-all ${
                                                isActive ? "w-6 bg-[var(--bsh-clay)]" : "w-0 bg-white"
                                            } group-hover:w-3 group-hover:bg-white`}
                                        />
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </nav>
                </div>

                <div className="flex items-center justify-between text-[0.72rem] opacity-60">
                    <span className="font-mono-brand">v1.0 — Feb 2026</span>
                    <Link to="/sheet" className="underline underline-offset-4 hover:text-[var(--bsh-clay)]" data-testid="sidebar-sheet-link">
                        One-page sheet →
                    </Link>
                </div>
            </aside>

            {/* Mobile top bar */}
            <div
                className="lg:hidden flex items-center justify-between px-6 py-4 sticky top-0 z-40"
                style={{ background: "var(--bsh-navy)", color: "var(--bsh-cream)" }}
            >
                <Link to="/" className="inline-flex items-center gap-2.5">
                    <Schoolhouse size={28} color="var(--bsh-cream)" />
                    <span className="font-serif-display text-lg">Big School House</span>
                </Link>
                <button
                    onClick={() => setOpen(!open)}
                    aria-label="Menu"
                    data-testid="mobile-nav-toggle"
                    className="p-2"
                >
                    {open ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>
            {open && (
                <div className="lg:hidden border-b" style={{ background: "var(--bsh-navy)", color: "var(--bsh-cream)" }}>
                    <nav className="flex flex-col px-6 pb-6 gap-1">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.to === "/"}
                                onClick={() => setOpen(false)}
                                className={({ isActive }) =>
                                    `py-2 font-serif-display text-lg ${
                                        isActive ? "text-[var(--bsh-clay)]" : "text-white/80"
                                    }`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>
                </div>
            )}

            {/* Main */}
            <main className="flex-1 min-w-0" data-testid="brand-kit-main">
                <Outlet />
                <Footer />
            </main>
        </div>
    );
}

function Footer() {
    return (
        <footer
            className="mt-32 border-t"
            style={{ borderColor: "var(--bsh-rule)" }}
            data-testid="brand-kit-footer"
        >
            <div className="px-6 md:px-12 lg:px-20 py-12 flex flex-col md:flex-row gap-6 md:items-end md:justify-between">
                <div className="flex items-center gap-3">
                    <Schoolhouse size={32} color="var(--bsh-navy)" />
                    <div className="leading-tight">
                        <div className="font-serif-display text-lg">Big School House</div>
                        <div className="text-xs opacity-60">Brand Identity Kit · v1.0</div>
                    </div>
                </div>
                <div className="font-mono-brand text-[0.72rem] opacity-60">
                    © {new Date().getFullYear()} Big School House. Crafted with reverence
                    for the classroom.
                </div>
            </div>
        </footer>
    );
}

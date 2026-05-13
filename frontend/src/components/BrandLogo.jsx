import React from "react";

/**
 * Big School House — Schoolhouse mark
 * A chic one-room schoolhouse silhouette: pitched roof, bell, single arched
 * door. Rendered in pure SVG so it scales from favicon to billboard.
 */
export const Schoolhouse = ({ size = 64, color = "currentColor", className = "" }) => (
    <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        className={className}
        aria-hidden="true"
    >
        {/* Roof */}
        <path
            d="M6 30 L32 9 L58 30"
            fill="none"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        {/* Bell tower */}
        <path
            d="M28 14 V7 H36 V14"
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <circle cx="32" cy="5.2" r="1.2" fill={color} />
        {/* Walls */}
        <path
            d="M11 30 V54 H53 V30"
            fill="none"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        {/* Door (arched) */}
        <path
            d="M27 54 V41 a5 5 0 0 1 10 0 V54"
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
        />
        {/* Door dot (handle) */}
        <circle cx="34.4" cy="47" r="0.9" fill={color} />
        {/* Ground line */}
        <line
            x1="4"
            y1="55.5"
            x2="60"
            y2="55.5"
            stroke={color}
            strokeWidth="1.2"
            strokeLinecap="round"
        />
    </svg>
);

/** Full primary logo: mark + wordmark stacked horizontally */
export const LogoHorizontal = ({ color = "var(--bsh-navy)", accent = "var(--bsh-clay)", className = "" }) => (
    <div className={`inline-flex items-center gap-4 ${className}`}>
        <Schoolhouse size={56} color={color} />
        <div className="flex flex-col leading-none">
            <span
                className="font-serif-display text-[1.8rem] md:text-[2.1rem] font-medium"
                style={{ color, letterSpacing: "-0.02em" }}
            >
                Big School House
            </span>
            <span
                className="tracking-eyebrow mt-1.5"
                style={{ color: accent, fontFamily: "DM Sans" }}
            >
                Est. — Verified Teachers
            </span>
        </div>
    </div>
);

/** Vertical / stacked logo */
export const LogoVertical = ({ color = "var(--bsh-navy)", accent = "var(--bsh-clay)", className = "" }) => (
    <div className={`inline-flex flex-col items-center gap-3 ${className}`}>
        <Schoolhouse size={72} color={color} />
        <div className="flex flex-col items-center leading-none">
            <span
                className="font-serif-display text-2xl md:text-[1.7rem] font-medium text-center"
                style={{ color, letterSpacing: "-0.02em" }}
            >
                Big School House
            </span>
            <span
                className="tracking-eyebrow mt-2"
                style={{ color: accent }}
            >
                In-person · Licensed · Trusted
            </span>
        </div>
    </div>
);

/** Monogram — BSH */
export const Monogram = ({ size = 64, color = "var(--bsh-navy)", bg = "transparent", className = "" }) => (
    <div
        className={`inline-flex items-center justify-center ${className}`}
        style={{
            width: size,
            height: size,
            background: bg,
            border: `1px solid ${color}`,
            borderRadius: 2,
        }}
    >
        <span
            className="font-serif-display"
            style={{
                color,
                fontSize: size * 0.4,
                fontWeight: 500,
                letterSpacing: "-0.04em",
                lineHeight: 1,
            }}
        >
            BSH
        </span>
    </div>
);

/** Tiny app icon — schoolhouse in a square tile */
export const AppIcon = ({ size = 72, bg = "var(--bsh-navy)", color = "var(--bsh-cream)", className = "" }) => (
    <div
        className={`inline-flex items-center justify-center ${className}`}
        style={{
            width: size,
            height: size,
            background: bg,
            borderRadius: size * 0.22,
        }}
    >
        <Schoolhouse size={size * 0.7} color={color} />
    </div>
);

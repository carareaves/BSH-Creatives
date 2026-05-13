import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyableSwatch({ name, hex, rgb, cmyk, role, textOn = "var(--bsh-cream)", testid }) {
    const [copied, setCopied] = useState(null);

    const copy = (value, key) => {
        navigator.clipboard?.writeText(value);
        setCopied(key);
        setTimeout(() => setCopied(null), 1400);
    };

    return (
        <div className="flex flex-col group" data-testid={testid}>
            <button
                onClick={() => copy(hex, "hex")}
                className="aspect-[5/6] w-full rounded-sm swatch-shadow relative overflow-hidden hover-lift"
                style={{ background: hex, color: textOn }}
                aria-label={`Copy ${name} hex value`}
                data-testid={`${testid}-tile`}
            >
                <div className="absolute inset-0 p-5 flex flex-col justify-between text-left">
                    <span className="tracking-eyebrow opacity-80">{role}</span>
                    <div>
                        <div className="font-serif-display text-2xl leading-none">{name}</div>
                        <div className="font-mono-brand text-[0.72rem] mt-2 opacity-80 inline-flex items-center gap-1.5">
                            {hex.toUpperCase()}
                            {copied === "hex" ? <Check size={11} /> : <Copy size={11} className="opacity-0 group-hover:opacity-100 transition" />}
                        </div>
                    </div>
                </div>
            </button>
            <div className="mt-3 flex flex-col gap-1 font-mono-brand text-[0.7rem] opacity-80">
                <button
                    className="text-left inline-flex items-center justify-between hover:text-[var(--bsh-clay)] transition"
                    onClick={() => copy(`rgb(${rgb})`, "rgb")}
                    data-testid={`${testid}-rgb`}
                >
                    <span>RGB · {rgb}</span>
                    {copied === "rgb" ? <Check size={11} /> : <Copy size={11} className="opacity-40" />}
                </button>
                <button
                    className="text-left inline-flex items-center justify-between hover:text-[var(--bsh-clay)] transition"
                    onClick={() => copy(`cmyk(${cmyk})`, "cmyk")}
                    data-testid={`${testid}-cmyk`}
                >
                    <span>CMYK · {cmyk}</span>
                    {copied === "cmyk" ? <Check size={11} /> : <Copy size={11} className="opacity-40" />}
                </button>
            </div>
        </div>
    );
}

"use client";

import { useEffect, useId, useRef } from "react";

/** Renders a ```mermaid block. The source stays visible until mermaid (loaded lazily) replaces it. */
export function Mermaid({ chart }: { chart: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const srcRef = useRef<HTMLPreElement>(null);
    const id = "m" + useId().replace(/[^a-zA-Z0-9]/g, "");

    useEffect(() => {
        let cancelled = false;
        const render = async () => {
            const [{ default: mermaid }, { default: tidyTree }] =
                await Promise.all([
                    import("mermaid"),
                    import("@mermaid-js/layout-tidy-tree"),
                ]);
            mermaid.registerLayoutLoaders(tidyTree); // the "tidy-tree" layout used by the mind maps
            const dark = document.documentElement.classList.contains("dark");
            mermaid.initialize({
                startOnLoad: false,
                securityLevel: "strict",
                theme: dark ? "dark" : "default",
                fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
            });
            try {
                const { svg } = await mermaid.render(
                    `${id}-${Date.now()}`,
                    chart,
                );
                if (cancelled || !ref.current) return;
                // the SVG goes into an empty div React never renders children into
                ref.current.innerHTML = svg;
                if (srcRef.current) srcRef.current.hidden = true;
            } catch (e) {
                console.warn("mermaid render failed", e);
            }
        };
        render();
        // re-render with the matching theme when the user toggles light/dark
        const obs = new MutationObserver(render);
        obs.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["class"],
        });
        return () => {
            cancelled = true;
            obs.disconnect();
        };
    }, [chart, id]);

    return (
        <div className="not-prose my-6 overflow-x-auto rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <div
                ref={ref}
                role="img"
                aria-label="Diagram"
                className="[&_svg]:mx-auto [&_svg]:h-auto [&_svg[aria-roledescription=mindmap]]:min-w-[900px]"
            />
            <pre
                ref={srcRef}
                className="text-xs whitespace-pre-wrap text-zinc-500"
            >
                {chart}
            </pre>
        </div>
    );
}

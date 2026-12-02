"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import type { NavCategory } from "@/lib/nav";

export function Sidebar({
    nav,
    onPick,
}: {
    nav: NavCategory[];
    onPick?: () => void;
}) {
    const pathname = usePathname();
    // unset = user hasn't touched it; then a category is open only when it holds the current page
    const [toggled, setToggled] = useState<Record<string, boolean>>({});

    return (
        <nav className="flex-1 overflow-y-auto py-2 text-sm">
            {nav.map((cat) => {
                const isActive = cat.docs.some(
                    (d) => pathname === `/docs/${d.slug}`,
                );
                const open = toggled[cat.slug] ?? isActive;
                return (
                    <div
                        key={cat.slug}
                        className="border-b border-zinc-200 last:border-0 dark:border-zinc-800/70"
                    >
                        <button
                            type="button"
                            aria-expanded={open}
                            onClick={() =>
                                setToggled((t) => ({ ...t, [cat.slug]: !open }))
                            }
                            className={`flex w-full items-center justify-between px-4 py-2.5 text-left font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900 ${
                                isActive
                                    ? "text-zinc-950 dark:text-white"
                                    : "text-zinc-700 dark:text-zinc-300"
                            }`}
                        >
                            <span>{cat.title}</span>
                            <ChevronRight
                                className={`size-4 shrink-0 text-zinc-400 transition-transform duration-300 ${open ? "rotate-90" : ""}`}
                            />
                        </button>
                        <div
                            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                                open
                                    ? "grid-rows-[1fr] opacity-100"
                                    : "grid-rows-[0fr] opacity-0"
                            }`}
                            inert={!open}
                        >
                            <ul className="overflow-hidden">
                                {cat.docs.map((d, i) => {
                                    const active =
                                        pathname === `/docs/${d.slug}`;
                                    const showGroup =
                                        d.group &&
                                        d.group !== cat.docs[i - 1]?.group;
                                    return (
                                        <li key={d.slug}>
                                            {showGroup && (
                                                <p className="px-6 pt-3 pb-1 text-[11px] font-medium tracking-wider text-zinc-500 uppercase">
                                                    {d.group}
                                                </p>
                                            )}
                                            <Link
                                                href={`/docs/${d.slug}`}
                                                onClick={onPick}
                                                aria-current={
                                                    active ? "page" : undefined
                                                }
                                                className={`block truncate border-l-2 py-1.5 pr-4 pl-6 ${
                                                    active
                                                        ? "border-accent bg-zinc-100 font-medium text-zinc-950 dark:bg-zinc-900 dark:text-white"
                                                        : "border-transparent text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                                                }`}
                                            >
                                                {d.title}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>
                );
            })}
        </nav>
    );
}

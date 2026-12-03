"use client";

import { Command } from "cmdk";
import { FileText } from "lucide-react";
import { useRouter } from "next/navigation";
import type { NavCategory } from "@/lib/nav";

// Every typed word must appear somewhere (cmdk's fuzzy default matches scattered letters).
function filter(value: string, search: string, keywords?: string[]) {
    const hay = [value, ...(keywords ?? [])].join(" ").toLowerCase();
    const terms = search.toLowerCase().split(/\s+/).filter(Boolean);
    return terms.every((t) => hay.includes(t)) ? 1 : 0;
}

export function SearchDialog({
    nav,
    open,
    onOpenChange,
}: {
    nav: NavCategory[];
    open: boolean;
    onOpenChange: (open: boolean) => void;
}) {
    const router = useRouter();
    return (
        <Command.Dialog
            open={open}
            onOpenChange={onOpenChange}
            label="Search topics"
            filter={filter}
            overlayClassName="fixed inset-0 z-50 bg-black/60"
            contentClassName="fixed top-[15vh] left-1/2 z-50 w-[calc(100vw-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
        >
            <Command.Input
                placeholder="Search topics…"
                className="w-full border-b border-zinc-200 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-zinc-400 dark:border-zinc-800"
            />
            <Command.List className="max-h-[60vh] overflow-y-auto p-2">
                <Command.Empty className="px-3 py-6 text-center text-sm text-zinc-500">
                    No topics found.
                </Command.Empty>
                {nav.map((cat) => (
                    <Command.Group key={cat.slug} heading={cat.title}>
                        {cat.docs.map((d) => (
                            <Command.Item
                                key={d.slug}
                                value={d.slug}
                                keywords={[d.title, d.group ?? "", cat.title]}
                                onSelect={() => {
                                    onOpenChange(false);
                                    router.push(`/docs/${d.slug}`);
                                }}
                                className="flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm"
                            >
                                <FileText className="size-4 shrink-0 text-zinc-400" />
                                <span className="truncate">{d.title}</span>
                                {d.group && (
                                    <span className="ml-auto shrink-0 text-xs text-zinc-500">
                                        {d.group}
                                    </span>
                                )}
                            </Command.Item>
                        ))}
                    </Command.Group>
                ))}
            </Command.List>
        </Command.Dialog>
    );
}

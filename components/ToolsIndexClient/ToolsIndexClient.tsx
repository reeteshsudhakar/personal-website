"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { TOOLS_LIST, getRecentToolIds } from "@/lib/tools";

const tools = [...TOOLS_LIST].sort((a, b) => a.title.localeCompare(b.title, "en"));

export function ToolsIndexClient() {
    const [query, setQuery] = useState("");
    const [recentToolIds, setRecentToolIds] = useState<string[]>([]);
    const input = useRef<HTMLInputElement>(null);

    useEffect(() => {
        setRecentToolIds(getRecentToolIds());
    }, []);

    const recent = recentToolIds.map((id) => tools.find((tool) => tool.id === id)).filter((tool) => tool !== undefined);
    const search = query.trim().toLowerCase();
    const matches = tools.filter((tool) =>
        [tool.title, tool.description, tool.href, tool.keywords].join(" ").toLowerCase().includes(search),
    );

    function clearSearch() {
        setQuery("");
        input.current?.focus();
    }

    return (
        <div className="mx-auto max-w-6xl px-5 pt-9 pb-16 sm:px-8 sm:pt-16">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <h1 className="text-4xl font-semibold tracking-[-0.055em] sm:text-5xl">Developer tools</h1>
                <div className="relative flex items-center sm:w-72">
                    <Search
                        aria-hidden
                        className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground"
                    />
                    <input
                        ref={input}
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === "Escape") clearSearch();
                        }}
                        placeholder="Filter tools"
                        aria-label="Filter tools"
                        className="h-11 w-full rounded-lg border border-foreground/20 bg-card pr-11 pl-10 placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary sm:text-sm"
                    />
                    {query && (
                        <button
                            type="button"
                            onClick={clearSearch}
                            aria-label="Clear filter"
                            className="absolute right-0 grid size-11 place-items-center rounded-lg text-muted-foreground hover:text-foreground"
                        >
                            <X className="size-4" />
                        </button>
                    )}
                </div>
            </div>
            {!search && recent.length > 0 && (
                <nav
                    aria-label="Recently used tools"
                    className="mt-6 flex flex-wrap items-baseline gap-x-5 gap-y-2 text-sm"
                >
                    <span className="text-muted-foreground">Recent</span>
                    {recent.map((tool) => (
                        <Link
                            key={tool.id}
                            href={tool.href}
                            className="font-medium underline decoration-foreground/25 underline-offset-4 hover:decoration-primary"
                        >
                            {tool.title}
                        </Link>
                    ))}
                </nav>
            )}
            <p className="sr-only" role="status">
                {matches.length} {matches.length === 1 ? "tool" : "tools"} found
            </p>
            <ul className="mt-8 grid gap-x-14 lg:grid-cols-2">
                {matches.map((tool) => (
                    <li key={tool.id} className="border-t">
                        <Link
                            href={tool.href}
                            className="group flex h-full items-center gap-3 py-5 no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:gap-5"
                        >
                            <span
                                aria-hidden
                                className="w-10 shrink-0 text-center font-mono text-lg font-medium tracking-tighter text-teal-700 dark:text-primary"
                            >
                                {tool.symbol}
                            </span>
                            <span className="flex-1">
                                <span className="font-display text-lg font-semibold tracking-tight group-hover:underline group-hover:underline-offset-4">
                                    {tool.title}
                                </span>
                                <span className="mt-1 block text-sm leading-5 text-muted-foreground">
                                    {tool.description}
                                </span>
                            </span>
                            <ArrowUpRight
                                aria-hidden
                                className="size-4 text-muted-foreground group-hover:text-primary"
                            />
                        </Link>
                    </li>
                ))}
            </ul>
            {!matches.length && (
                <div className="border-t py-12 text-center">
                    <p>No tools match your filter.</p>
                    <button
                        type="button"
                        onClick={clearSearch}
                        className="mt-2 py-2 text-sm underline underline-offset-4"
                    >
                        Show all tools
                    </button>
                </div>
            )}
        </div>
    );
}

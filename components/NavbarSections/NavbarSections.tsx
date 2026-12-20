"use client";

import { useRef, useState, useLayoutEffect } from "react";
import Link from "next/link";
import { GitPullRequest, Menu, Tag } from "lucide-react";
import { navbarSection1Items, navbarFooterItems, fullName } from "@/lib/nav-constants";
import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";
import { JumpToSearch } from "@/components/JumpToSearch/JumpToSearch";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const primary = ["/experience", "/projects", "/press", "/resume", "/tools"];
const items = Object.values(navbarSection1Items)
    .flat()
    .filter((item) => primary.includes(item.href))
    .sort((a, b) => primary.indexOf(a.href) - primary.indexOf(b.href));

function VersionBadge() {
    const version = process.env.NEXT_PUBLIC_APP_VERSION;
    const release = version?.match(/^v\d+\.\d+\.\d+$/)?.[0];
    const pr = version?.match(/^pr-(\d+)-[a-f0-9]+$/)?.[1] ?? process.env.NEXT_PUBLIC_VERCEL_GIT_PULL_REQUEST_ID;
    if (!release && !pr) return null;

    const Icon = release ? Tag : GitPullRequest;
    const path = release ? `releases/tag/${release}` : `pull/${pr}`;
    return (
        <a
            href={`https://github.com/reeteshsudhakar/personal-website/${path}`}
            aria-label={release ? `Release notes for ${release}` : `Preview pull request #${pr}`}
            className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
            <Icon size={12} aria-hidden />
            {release ?? `PR #${pr}`}
        </a>
    );
}

export function PortfolioNav({ path }: { path: string }) {
    const [open, setOpen] = useState(false);
    const bar = useRef<HTMLElement>(null);
    const lens = useRef<HTMLSpanElement>(null);
    const drawerLinks = useRef<HTMLDivElement>(null);
    const drawerLens = useRef<HTMLSpanElement>(null);
    function highlight(target?: HTMLElement | null) {
        if (!lens.current) return;
        const link = target ?? bar.current?.querySelector<HTMLElement>('[aria-current="page"]');
        lens.current.style.opacity = link ? "1" : "0";
        if (link) {
            lens.current.style.width = link.offsetWidth + "px";
            lens.current.style.transform = `translateX(${link.offsetLeft}px)`;
        }
    }
    useLayoutEffect(() => {
        const observer = new ResizeObserver(() => highlight());
        if (bar.current) observer.observe(bar.current);
        highlight();
        return () => observer.disconnect();
    }, [path]);
    function highlightDrawer(target?: HTMLElement | null) {
        const link = target ?? drawerLinks.current?.querySelector<HTMLElement>('[aria-current="page"]');
        if (!drawerLens.current || !drawerLinks.current) return;
        drawerLens.current.style.opacity = link ? "1" : "0";
        if (link) {
            const parent = drawerLinks.current.getBoundingClientRect();
            const rect = link.getBoundingClientRect();
            drawerLens.current.style.height = `${rect.height}px`;
            drawerLens.current.style.transform = `translateY(${rect.top - parent.top + drawerLinks.current.scrollTop}px)`;
        }
    }
    useLayoutEffect(() => {
        if (!open) return;
        const frame = requestAnimationFrame(() => highlightDrawer());
        const observer = new ResizeObserver(() => highlightDrawer());
        if (drawerLinks.current) observer.observe(drawerLinks.current);
        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
        };
    }, [open, path]);
    return (
        <header
            className="glass-nav"
            onPointerMove={(event) => {
                const header = event.currentTarget;
                header.style.setProperty("--glint", event.clientX - header.getBoundingClientRect().left + "px");
            }}
        >
            <nav
                aria-label="Main"
                ref={bar}
                className="relative flex items-center"
                onMouseLeave={() => highlight()}
                onBlur={() => highlight()}
            >
                <span ref={lens} className="nav-lens" aria-hidden />
                {[{ label: fullName, href: "/" }, ...items].map(({ label, href }) => (
                    <Link
                        key={href}
                        href={href}
                        aria-current={path === href ? "page" : undefined}
                        className={href === "/" ? "font-display font-bold tracking-tight" : "hidden md:flex"}
                        onMouseEnter={(e) => highlight(e.currentTarget)}
                        onFocus={(e) => highlight(e.currentTarget)}
                    >
                        {label}
                    </Link>
                ))}
            </nav>
            <div className="flex items-center">
                <JumpToSearch sectionItems={navbarSection1Items} />
                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger
                        aria-label="Open menu"
                        className="grid size-10 place-items-center rounded-full hover:bg-white/15"
                    >
                        <Menu size={19} />
                    </SheetTrigger>
                    <SheetContent className="glass-drawer overflow-y-auto px-7 py-8">
                        <SheetTitle className="font-display text-xl">
                            <Link href="/" onClick={() => setOpen(false)}>
                                {fullName}
                            </Link>
                        </SheetTitle>
                        <div
                            ref={drawerLinks}
                            className="relative flex flex-col gap-4"
                            onMouseLeave={() => highlightDrawer()}
                            onBlur={() => highlightDrawer()}
                        >
                            <span ref={drawerLens} className="nav-lens drawer-lens" aria-hidden />
                            {Object.entries(navbarSection1Items).map(([group, links]) => (
                                <section key={group}>
                                    <h2 className="mb-1 border-b pb-2 text-sm text-muted-foreground">{group}</h2>
                                    {links.map(({ label, href, icon: Icon }) => (
                                        <Link
                                            key={href}
                                            href={href}
                                            onClick={() => setOpen(false)}
                                            aria-current={path === href ? "page" : undefined}
                                            className="relative z-10 flex items-center gap-3 rounded-full px-3 py-2 text-base aria-[current=page]:font-bold"
                                            onMouseEnter={(event) => highlightDrawer(event.currentTarget)}
                                            onFocus={(event) => highlightDrawer(event.currentTarget)}
                                        >
                                            <Icon size={18} />
                                            {label}
                                        </Link>
                                    ))}
                                </section>
                            ))}
                        </div>
                        <div className="flex flex-wrap items-center gap-3 border-t pt-4 text-sm">
                            <ThemeToggle />
                            <div className="order-last flex w-full items-center gap-3 sm:order-none sm:w-auto">
                                <span>{navbarFooterItems.text}</span>
                                {navbarFooterItems.links.map(({ href, label, icon: Icon }) => (
                                    <a key={href} href={href} aria-label={label}>
                                        <Icon size={20} />
                                    </a>
                                ))}
                            </div>
                            <VersionBadge />
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </header>
    );
}

"use client";

import { useRef, useState, useLayoutEffect } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { navbarSection1Items, navbarFooterItems, fullName } from "@/lib/nav-constants";
import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";
import { JumpToSearch } from "@/components/JumpToSearch/JumpToSearch";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const primary = ["/experience", "/projects", "/press", "/resume", "/tools"];
const items = Object.values(navbarSection1Items)
    .flat()
    .filter((item) => primary.includes(item.href))
    .sort((a, b) => primary.indexOf(a.href) - primary.indexOf(b.href));

export function PortfolioNav({ path }: { path: string }) {
    const [open, setOpen] = useState(false);
    const bar = useRef<HTMLElement>(null);
    const lens = useRef<HTMLSpanElement>(null);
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
                    <SheetContent className="overflow-y-auto bg-background px-7 py-8">
                        <SheetTitle className="font-display text-xl">
                            <Link href="/" onClick={() => setOpen(false)}>
                                {fullName}
                            </Link>
                        </SheetTitle>
                        {Object.entries(navbarSection1Items).map(([group, links]) => (
                            <section key={group}>
                                <h2 className="mb-1 border-b pb-2 text-sm text-muted-foreground">{group}</h2>
                                {links.map(({ label, href, icon: Icon }) => (
                                    <Link
                                        key={href}
                                        href={href}
                                        onClick={() => setOpen(false)}
                                        aria-current={path === href ? "page" : undefined}
                                        className="flex items-center gap-3 py-2 text-base hover:underline aria-[current=page]:font-bold"
                                    >
                                        <Icon size={18} />
                                        {label}
                                    </Link>
                                ))}
                            </section>
                        ))}
                        <div className="flex items-center gap-3 border-t pt-4 text-sm">
                            <ThemeToggle />
                            <span>{navbarFooterItems.text}</span>
                            {navbarFooterItems.links.map(({ href, label, icon: Icon }) => (
                                <a key={href} href={href} aria-label={label}>
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </header>
    );
}

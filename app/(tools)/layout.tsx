"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";
import { ToolsCommandPalette } from "@/components/ToolsCommandPalette/ToolsCommandPalette";

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-background text-foreground [--radius:0.625rem]">
            <header className="sticky top-0 z-20 border-b bg-background">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 font-display font-semibold tracking-tight no-underline hover:underline hover:underline-offset-4"
                    >
                        <ArrowLeft className="size-4" aria-hidden />
                        Reetesh Sudhakar
                    </Link>
                    <div className="flex items-center gap-2">
                        <ToolsCommandPalette />
                        <ThemeToggle />
                    </div>
                </div>
            </header>
            {children}
        </div>
    );
}

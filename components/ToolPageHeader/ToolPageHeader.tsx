"use client";

import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TOOLS_LIST, recordRecentToolVisit } from "@/lib/tools";

type ToolPageHeaderProps = {
    title: string;
    description: string;
};

export function ToolPageHeader({ title, description }: ToolPageHeaderProps) {
    const pathname = usePathname();

    useEffect(() => {
        const currentTool = TOOLS_LIST.find((tool) => tool.href === pathname);
        if (!currentTool) return;
        recordRecentToolVisit(currentTool.id);
    }, [pathname]);

    return (
        <div className="mb-7">
            <Link
                href="/tools"
                className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
                <ArrowLeft className="size-4" aria-hidden /> All tools
            </Link>
            <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
            <p className="mt-2 max-w-3xl text-pretty leading-6 text-muted-foreground">{description}</p>
        </div>
    );
}

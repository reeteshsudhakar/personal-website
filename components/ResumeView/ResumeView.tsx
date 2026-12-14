"use client";

import dynamic from "next/dynamic";
import { ArrowUpRight, Download } from "lucide-react";

const ResumePreview = dynamic(() => import("./ResumePreview"), { ssr: false });

export default function ResumeView() {
    return (
        <div className="arrive mx-auto max-w-6xl px-4 pt-24 pb-5">
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6">
                <h1 className="text-3xl font-semibold">Résumé</h1>
                <div className="flex gap-6 text-sm">
                    <a className="portfolio-link" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                        Open PDF <ArrowUpRight size={16} />
                    </a>
                    <a className="portfolio-link" href="/resume.pdf" download>
                        Download <Download size={16} />
                    </a>
                </div>
            </div>
            <div className="aspect-[17/22] overflow-hidden rounded-lg bg-white text-black">
                <ResumePreview />
            </div>
        </div>
    );
}

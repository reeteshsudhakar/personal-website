import Image from "next/image";
import Link from "next/link";
import { Plus, ArrowUpRight } from "lucide-react";
import { experiences, formatExperienceDates, sortExperiencesByDate } from "@/lib/constants";

export default function ExperienceTimeline() {
    return (
        <section>
            <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
                <h1 className="portfolio-title">Experience</h1>
                <Link className="portfolio-link" href="/resume">
                    Résumé <ArrowUpRight size={16} />
                </Link>
            </div>
            <div className="divide-y border-y">
                {sortExperiencesByDate(experiences).map((exp) => (
                    <details className="group experience-disclosure" key={exp.company + exp.startDate + exp.title}>
                        <summary className="flex cursor-pointer list-none items-center gap-4 py-6 md:gap-6 [&::-webkit-details-marker]:hidden">
                            <Image
                                src={exp.imagePath}
                                alt=""
                                width={48}
                                height={48}
                                className="size-10 rounded-lg object-contain sm:size-12"
                            />
                            <span className="flex min-w-0 flex-1 flex-col gap-1 md:flex-row md:items-center md:justify-between md:gap-5">
                                <span>
                                    <span className="block font-display text-lg leading-tight font-semibold tracking-tight group-hover:underline group-hover:underline-offset-4 md:text-2xl">
                                        {exp.company}
                                    </span>
                                    <span className="mt-1 block text-sm text-muted-foreground md:text-base">
                                        {exp.title}
                                    </span>
                                </span>
                                <span className="shrink-0 font-mono text-xs text-muted-foreground md:text-sm">
                                    {formatExperienceDates(exp.startDate, exp.endDate)}
                                </span>
                            </span>
                            <Plus
                                aria-hidden
                                className="size-5 shrink-0 group-open:rotate-45 motion-safe:transition-transform"
                            />
                        </summary>
                        <div className="min-h-0 overflow-hidden">
                            <div className="max-w-3xl space-y-4 pb-7 leading-7 md:ml-[4.5rem]">
                                <p>{exp.description}</p>
                                <div className="flex flex-wrap items-center gap-x-6 text-sm">
                                    <a
                                        href={exp.companyLink}
                                        className="portfolio-link"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {exp.company}
                                        <ArrowUpRight size={15} />
                                    </a>
                                    <span className="text-muted-foreground">{exp.location}</span>
                                </div>
                            </div>
                        </div>
                    </details>
                ))}
            </div>
        </section>
    );
}

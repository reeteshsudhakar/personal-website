import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/constants";

export function ProjectCardsSection() {
    return (
        <div className="divide-y border-t">
            {projects.map(({ title, description, date, imagePath, tech, links }) => (
                <article
                    key={title}
                    className="reveal grid items-start gap-6 py-10 md:grid-cols-[2fr_3fr] md:gap-12 md:py-14"
                >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl border bg-white">
                        <Image
                            src={imagePath}
                            alt=""
                            fill
                            sizes="(min-width: 768px) 420px, 94vw"
                            className="object-contain"
                        />
                    </div>
                    <div>
                        <p className="font-mono text-sm text-muted-foreground">{date}</p>
                        <h2 className="mt-3 text-2xl leading-tight font-semibold text-balance sm:text-3xl">{title}</h2>
                        <p className="mt-4 leading-7">{description}</p>
                        <p className="mt-5 text-sm leading-6 text-muted-foreground">
                            {tech.map((t) => t.name).join(" · ")}
                        </p>
                        {links?.length ? (
                            <div className="mt-3 flex flex-wrap gap-x-5 text-sm">
                                {links.map(({ label, href }) => (
                                    <a
                                        key={href}
                                        className="portfolio-link"
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {label}
                                        <ArrowUpRight size={15} />
                                    </a>
                                ))}
                            </div>
                        ) : null}
                    </div>
                </article>
            ))}
        </div>
    );
}

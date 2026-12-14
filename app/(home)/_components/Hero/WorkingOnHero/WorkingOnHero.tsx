import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function WorkingOnHero() {
    return (
        <section className="reveal mx-auto grid max-w-6xl gap-6 px-6 py-24 md:grid-cols-[2fr_3fr] md:px-10 md:py-32">
            <h2 className="portfolio-title">My work</h2>
            <div className="text-lg leading-relaxed">
                <p>
                    I like building tools I can use every day. This site is home to a few of them, alongside projects
                    from my time at Georgia Tech, where I also helped redesign the curriculum and infrastructure for CS
                    3600, the artificial intelligence course.
                </p>
                <div className="mt-6 divide-y border-y">
                    {[
                        ["/tools", "Developer tools"],
                        ["/projects", "Projects"],
                        ["/press", "Press and publications"],
                    ].map(([href, label]) => (
                        <Link
                            key={href}
                            href={href}
                            className="group flex items-center justify-between gap-4 py-5 font-display text-2xl font-medium tracking-tight"
                        >
                            {label}
                            <ArrowUpRight className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

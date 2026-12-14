import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { pressArticles } from "@/lib/constants";

export default function ArticleCard({ source, title, imagePath, date, author, href }: (typeof pressArticles)[number]) {
    return (
        <article className="reveal border-t">
            <a
                target="_blank"
                rel="noopener noreferrer"
                href={href}
                className="group grid items-center gap-5 py-8 sm:grid-cols-[12rem_1fr_auto] sm:gap-8"
            >
                <div className="relative aspect-[16/9] overflow-hidden rounded-lg sm:aspect-[4/3]">
                    <Image
                        src={imagePath}
                        alt=""
                        fill
                        sizes="(min-width:640px) 192px, 94vw"
                        className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                    />
                </div>
                <div>
                    <p className="text-sm text-muted-foreground">
                        {source} · {date}
                    </p>
                    <h2 className="my-3 text-xl leading-snug font-semibold text-pretty group-hover:underline group-hover:underline-offset-4 md:text-2xl">
                        {title}
                    </h2>
                    <p className="text-sm text-muted-foreground">{author}</p>
                </div>
                <ArrowUpRight aria-hidden className="hidden sm:block" />
            </a>
        </article>
    );
}

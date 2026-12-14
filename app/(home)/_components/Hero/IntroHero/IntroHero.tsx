import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import portrait from "@/public/heros/intro-hero-background-small.jpg";

export function IntroHero() {
    return (
        <section className="relative isolate flex min-h-svh items-end overflow-hidden bg-[#102c2c] text-white sm:items-center">
            <div className="portrait absolute inset-0 -z-20 bottom-[17%] sm:bottom-0 sm:left-[51%]">
                <Image
                    src={portrait}
                    alt="Reetesh at Georgia Tech on graduation day"
                    fill
                    loading="eager"
                    fetchPriority="high"
                    sizes="(min-width: 640px) 49vw, 100vw"
                    className="object-cover object-[50%_47%] brightness-[1.85]"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#102c2c] via-[#102c2c]/30 via-40% to-transparent sm:hidden" />
            </div>
            <div className="mx-auto w-full max-w-[96rem] px-[6vw] pt-[52svh] pb-[6svh] sm:pt-32 sm:pb-20">
                <h1 className="arrive text-[17vw] leading-[0.92] font-medium tracking-[-0.075em] sm:text-[min(9.3vw,10rem)]">
                    Reetesh
                    <br />
                    <span className="font-serif text-[#d1e6ce] italic tracking-[-0.065em]">Sudhakar</span>
                </h1>
                <p className="arrive mt-7 max-w-[33ch] text-lg leading-snug text-pretty [animation-delay:100ms] sm:w-[39vw] lg:text-2xl">
                    Software engineer at Chicago Trading Company. Georgia Tech alum. Dog lover.
                </p>
                <div className="arrive mt-7 flex gap-7 text-sm [animation-delay:180ms] sm:text-base">
                    <a className="portfolio-link" href="#about">
                        About me <ArrowDown size={16} />
                    </a>
                    <Link className="portfolio-link" href="/projects">
                        Projects <ArrowUpRight size={16} />
                    </Link>
                </div>
            </div>
        </section>
    );
}

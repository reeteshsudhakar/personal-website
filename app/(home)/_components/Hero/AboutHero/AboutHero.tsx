import Image from "next/image";
import Link from "next/link";
import skyline from "@/public/heros/chicago.jpg";
import { ArrowUpRight } from "lucide-react";

export function AboutHero() {
    return (
        <section id="about" className="mx-auto max-w-6xl scroll-mt-12 px-6 pt-24 md:px-10 md:pt-32">
            <div className="reveal grid gap-6 md:grid-cols-[2fr_3fr]">
                <h2 className="portfolio-title">About me</h2>
                <div className="space-y-5 text-lg leading-relaxed">
                    <p>
                        I studied computer science at Georgia Tech, where I earned my bachelor’s and master’s degrees.
                        Now I work at Chicago Trading Company, where my interests in finance and software meet.
                    </p>
                    <p>
                        Music has always been part of my life, from Carnatic music to choir and a cappella. And yes, I’d
                        love to see a picture of your dog.
                    </p>
                    <Link className="portfolio-link" href="/experience">
                        Experience <ArrowUpRight size={18} />
                    </Link>
                </div>
            </div>
            <Image
                src={skyline}
                alt="Chicago skyline from Lake Michigan"
                sizes="(min-width:1152px) 1072px, 94vw"
                className="reveal mt-12 aspect-[2/1] w-full rounded-xl object-cover sm:aspect-[3/1]"
            />
        </section>
    );
}

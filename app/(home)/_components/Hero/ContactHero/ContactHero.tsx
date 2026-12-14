import Image from "next/image";
import contact from "@/public/heros/contact-hero-background.png";
import { ContactButtons } from "../../../experience/ContactButtons/ContactButtons";

export function ContactHero() {
    return (
        <section id="contact" className="relative isolate flex min-h-[65svh] items-end bg-black text-white">
            <Image src={contact} alt="" fill sizes="100vw" className="-z-20 object-cover brightness-125" />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/60 to-transparent" />
            <div className="reveal mx-auto w-full max-w-6xl space-y-6 px-6 py-16 md:px-10 md:py-24">
                <h2 className="portfolio-title">Let’s get in touch.</h2>
                <ContactButtons />
            </div>
        </section>
    );
}

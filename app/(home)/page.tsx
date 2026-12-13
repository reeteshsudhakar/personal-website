import { socialPreview } from "@/lib/social-preview";
import { IntroHero } from "./_components/Hero/IntroHero/IntroHero";
import { AboutHero } from "./_components/Hero/AboutHero/AboutHero";
import { WorkingOnHero } from "./_components/Hero/WorkingOnHero/WorkingOnHero";
import { ContactHero } from "./_components/Hero/ContactHero/ContactHero";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Home",
    description:
        "Software Engineer at Chicago Trading Company and recent Georgia Tech graduate. Passionate about finance, technology, music, and most importantly, dogs.",
    ...socialPreview("default", {
        title: "Reetesh Sudhakar - Software Developer",
        description:
            "Software Engineer at Chicago Trading Company and recent Georgia Tech graduate. Passionate about finance, technology, music, and most importantly, dogs.",
        type: "website",
    }),
};

export default function Page() {
    return (
        <>
            <IntroHero />
            <AboutHero />
            <WorkingOnHero />
            <ContactHero />
        </>
    );
}

import ExperienceTimeline from "./ExperienceTimeline/ExperienceTimeline";
import SkillsSection from "./skills/SkillsSection";
import { ContactButtons } from "./ContactButtons/ContactButtons";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Experience",
    description: "A summary of my professional experience.",
    openGraph: {
        title: "Experience | Reetesh Sudhakar",
        description: "A summary of my professional experience.",
        type: "website",
    },
};

export default function Page() {
    return (
        <div className="portfolio-page arrive">
            <ExperienceTimeline />
            <SkillsSection />
            <ContactButtons />
        </div>
    );
}

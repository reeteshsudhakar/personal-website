import { ProjectCardsSection } from "@/components/ProjectCard/ProjectCard";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Projects",
    description:
        "A collection of my software engineering projects, including web applications, data visualizations, machine learning models, and more.",
    openGraph: {
        title: "Projects | Reetesh Sudhakar",
        description:
            "A collection of my software engineering projects, including web applications, data visualizations, machine learning models, and more.",
        type: "website",
    },
};

export default function Page() {
    return (
        <div className="portfolio-page">
            <h1 className="portfolio-title arrive mb-10">Projects</h1>
            <ProjectCardsSection />
        </div>
    );
}

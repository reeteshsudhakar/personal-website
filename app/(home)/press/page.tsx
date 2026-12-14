import ArticleCard from "@/components/ArticleCard/ArticleCard";
import { pressArticles } from "@/lib/constants";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Press",
    description:
        "A compilation of relevant publications, press articles, and media coverage featuring my work and research.",
    openGraph: {
        title: "Press | Reetesh Sudhakar",
        description:
            "A compilation of relevant publications, press articles, and media coverage featuring my work and research.",
        type: "website",
    },
};

export default function Page() {
    return (
        <div className="portfolio-page">
            <h1 className="portfolio-title arrive mb-10">Press and publications</h1>
            {pressArticles.map((article) => (
                <ArticleCard key={article.title} {...article} />
            ))}
        </div>
    );
}

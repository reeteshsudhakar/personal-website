import { ArrowUpRight } from "lucide-react";

export function ContactButtons() {
    return (
        <div className="flex flex-wrap gap-x-6 gap-y-1">
            {[
                ["Email me", "mailto:reesud6187@gmail.com"],
                ["Schedule a meeting", "https://calendly.com/reesud6187/30min"],
                ["Instagram", "https://instagram.com/reeteshsudhakar"],
                ["Save contact", "/contact.vcf"],
            ].map(([label, href]) => (
                <a className="portfolio-link" key={href} href={href}>
                    {label}
                    <ArrowUpRight size={16} />
                </a>
            ))}
        </div>
    );
}

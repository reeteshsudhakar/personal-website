import { socialPreview } from "@/lib/social-preview";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Curl → fetch | Dev Tools",
    description: "Convert common cURL commands into fetch API snippets.",
    ...socialPreview("curl-to-fetch", {
        title: "Curl → fetch | Dev Tools",
        description: "Convert common cURL commands into fetch API snippets.",
        type: "website",
    }),
};

export default function CurlToFetchLayout({ children }: { children: React.ReactNode }) {
    return children;
}

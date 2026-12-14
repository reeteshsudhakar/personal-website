import { socialPreview } from "@/lib/social-preview";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "URL Encoder & Decoder | Dev Tools",
    description: "Encode strings to URL-safe format or decode URL-encoded strings.",
    ...socialPreview("url-encoder", {
        title: "URL Encoder & Decoder | Dev Tools",
        description: "Encode strings to URL-safe format or decode URL-encoded strings.",
        type: "website",
    }),
};

export default function UrlEncoderLayout({ children }: { children: React.ReactNode }) {
    return children;
}

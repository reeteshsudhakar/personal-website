import { socialPreview } from "@/lib/social-preview";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "JWT Decoder | Dev Tools",
    description: "Decode JWT header and payload locally and inspect common claim timestamps.",
    ...socialPreview("jwt-decoder", {
        title: "JWT Decoder | Dev Tools",
        description: "Decode JWT header and payload locally and inspect common claim timestamps.",
        type: "website",
    }),
};

export default function JwtDecoderLayout({ children }: { children: React.ReactNode }) {
    return children;
}

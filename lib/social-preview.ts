import type { Metadata } from "next";

export const titles = {
    default: "Reetesh Sudhakar",
    tools: "Dev Tools",
    "uuid-generator": "UUID Generator",
    "timestamp-converter": "Timestamp Converter",
    "yaml-json-converter": "YAML ↔ JSON",
    "regex-tester": "Regex Tester",
    "url-encoder": "URL Encoder & Decoder",
    "base64-tool": "Base64 Tool",
    "json-formatter": "JSON Formatter & Validator",
    "json-to-ts-types": "JSON → TS Types",
    "jwt-decoder": "JWT Decoder",
    "curl-to-fetch": "Curl → fetch",
    experience: "Experience",
    quote: "Quotes",
    projects: "Projects",
    resume: "Résumé",
    press: "Press",
} as const;

export const size = { width: 1200, height: 630 };

export function socialPreview(key: keyof typeof titles, graph: NonNullable<Metadata["openGraph"]>) {
    const images = [{ url: `/social/${key}.jpg`, ...size, alt: String(graph.title) }];
    return {
        openGraph: { ...graph, images },
        twitter: { card: "summary_large_image", title: graph.title, description: graph.description, images },
    } satisfies Metadata;
}

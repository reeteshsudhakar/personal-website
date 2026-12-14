export type ToolItem = {
    id: string;
    symbol: string;
    keywords: string;
    title: string;
    description: string;
    href: string;
};

export const TOOLS_LIST: ToolItem[] = [
    {
        id: "yaml-json-converter",
        title: "YAML ↔ JSON",
        symbol: "---",
        description: "Convert between YAML and JSON.",
        keywords: "validation copy download",
        href: "/tools/yaml-json-converter",
    },
    {
        id: "jwt-decoder",
        title: "JWT Decoder",
        symbol: "jwt",
        description: "Inspect token claims and expiration.",
        keywords: "header payload timestamps",
        href: "/tools/jwt-decoder",
    },
    {
        id: "json-to-ts-types",
        title: "JSON → TS Types",
        symbol: "TS",
        description: "Generate TypeScript types from JSON.",
        keywords: "interfaces structures",
        href: "/tools/json-to-ts-types",
    },
    {
        id: "uuid-generator",
        title: "UUID Generator",
        symbol: "v4",
        description: "Create UUIDs individually or in bulk.",
        keywords: "copy download list",
        href: "/tools/uuid-generator",
    },
    {
        id: "curl-to-fetch",
        title: "cURL → fetch",
        symbol: ">_",
        description: "Turn a cURL command into a fetch request.",
        keywords: "api code snippets",
        href: "/tools/curl-to-fetch",
    },
    {
        id: "regex-tester",
        title: "Regex Tester",
        symbol: ".*",
        description: "Test patterns and inspect capture groups.",
        keywords: "regular expressions live matches text",
        href: "/tools/regex-tester",
    },
    {
        id: "base64-tool",
        title: "Base64 Tool",
        symbol: "64",
        description: "Encode or decode Base64 and Base64URL.",
        keywords: "strings",
        href: "/tools/base64-tool",
    },
    {
        id: "json-formatter",
        title: "JSON Formatter & Validator",
        symbol: "{}",
        description: "Validate and pretty-print JSON.",
        keywords: "format pretty print",
        href: "/tools/json-formatter",
    },
    {
        id: "url-encoder",
        title: "URL Encoder & Decoder",
        symbol: "%",
        description: "Encode or decode URL components.",
        keywords: "strings text",
        href: "/tools/url-encoder",
    },
    {
        id: "timestamp-converter",
        title: "Timestamp Converter",
        symbol: "ms",
        description: "Convert Unix time to local time or UTC.",
        keywords: "epoch seconds milliseconds microseconds nanoseconds date timezone",
        href: "/tools/timestamp-converter",
    },
];

import nextVitals from "eslint-config-next/core-web-vitals";

const config = [
    ...nextVitals,
    // Keep new React Compiler diagnostics visible in the affected legacy components.
    {
        files: [
            "app/**/json-formatter/page.tsx",
            "components/ToolsIndexClient/ToolsIndexClient.tsx",
            "components/ui/carousel.tsx",
            "hooks/use-mobile.ts",
            "lib/use-media-query.ts",
        ],
        rules: { "react-hooks/set-state-in-effect": "warn" },
    },
    {
        files: ["components/ui/sidebar.tsx"],
        rules: { "react-hooks/purity": "warn" },
    },
    {
        files: ["lib/tools/use-url-state.ts"],
        rules: { "react-hooks/refs": "warn" },
    },
];

export default config;

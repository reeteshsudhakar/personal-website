import nextVitals from "eslint-config-next/core-web-vitals";

const config = [
    ...nextVitals,
    // Keep new React Compiler diagnostics visible in the affected legacy components.
    {
        files: ["app/**/json-formatter/page.tsx", "components/ToolsIndexClient/ToolsIndexClient.tsx"],
        rules: { "react-hooks/set-state-in-effect": "warn" },
    },
    {
        files: ["lib/tools/use-url-state.ts"],
        rules: { "react-hooks/refs": "warn" },
    },
];

export default config;

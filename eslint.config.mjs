import nextVitals from "eslint-config-next/core-web-vitals";
import eslintConfigPrettier from "eslint-config-prettier/flat";

const eslintConfig = [
    {
        ignores: [
            ".next/**",
            ".sanity/**",
            "dist/**",
            "schema/**",
            "out/**",
            "build/**",
            "next-env.d.ts",
        ],
    },
    ...nextVitals,
    {
        rules: {
            "react-hooks/set-state-in-effect": "warn",
        },
    },
    eslintConfigPrettier,
];

export default eslintConfig;

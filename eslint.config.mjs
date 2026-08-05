import nextConfig from "eslint-config-next";

/** Flat ESLint config (ESLint v9). Extends Next.js' recommended + TypeScript rules. */
const config = [
  ...nextConfig,
  {
    ignores: [".next/**", "node_modules/**", "**/*.tsbuildinfo"],
  },
];

export default config;

import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const projectRules = {
  // These React Compiler diagnostics are not yet actionable across this legacy
  // app: intentional browser hydration/storage effects have guarded fallbacks.
  "react-hooks/set-state-in-effect": "off",
  "react-hooks/refs": "off",
  "react-hooks/immutability": "off",
  "react-hooks/preserve-manual-memoization": "off",
  // Repo photos are pre-compressed or use SmartImg for Blob assets; plain img
  // is intentional to avoid paid optimizer transformations for local media.
  "@next/next/no-img-element": "off",
};

const config = [...nextCoreWebVitals, { rules: projectRules }];
export default config;

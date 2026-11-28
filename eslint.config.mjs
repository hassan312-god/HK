import nextVitals from "eslint-config-next/core-web-vitals";

const config = [
  { ignores: [".next/**", "cook-main/**", "next-env.d.ts"] },
  ...nextVitals,
];

export default config;

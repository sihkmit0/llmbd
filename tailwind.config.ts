import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#10232b", teal: "#0f9d8a", mint: "#dff7f1" }, boxShadow: { soft: "0 18px 55px rgba(16,35,43,.08)" } } },
  plugins: []
};
export default config;

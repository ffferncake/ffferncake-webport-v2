/** @type {import('tailwindcss').Config} */
// Tailwind is only used for its CSS reset (preflight); styles live in src/app/globals.css.
module.exports = {
  content: ["./src/**/*.{js,jsx,mdx}"],
  theme: { extend: {} },
  plugins: [],
};

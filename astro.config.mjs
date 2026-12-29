import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // site: "https://www.example.com", // add when the domain is ready
  redirects: { "/testimonials": "/patient-experience" },
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});

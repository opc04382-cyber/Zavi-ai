import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The site's own files that are not hosted (static/) are in public/ and referenced by relative paths, as on the page.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "./",
});

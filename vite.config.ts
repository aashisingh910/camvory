import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { tsconfigPaths: true },
  // Forward API calls to the Express backend (npm run dev:server).
  server: { proxy: { "/api": "http://localhost:3001" } },
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // Expose CRA-style env vars (REACT_APP_*) in addition to VITE_*
  envPrefix: ["VITE_", "REACT_APP_"],
  server: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
    // Allow the Emergent preview domain (and any subdomain) through host check
    allowedHosts: true,
    // HMR disabled to prevent spurious reloads when the WebSocket reconnects
    // through the HTTPS preview proxy. Code changes require a manual refresh.
    hmr: false,
    watch: {
      ignored: [
        "**/node_modules/**",
        "**/.git/**",
        "**/dist/**",
        "**/build/**",
        "**/coverage/**",
      ],
    },
  },
  build: {
    outDir: "dist",
    sourcemap: false,
  },
  preview: {
    host: "0.0.0.0",
    port: 3000,
  },
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

/**
 * Custom plugin: patch the Vite HMR client to remove `location.reload()` calls.
 *
 * Why: The HTTPS preview proxy in this environment causes the Vite WebSocket
 * connection to drop intermittently. On every drop the stock /@vite/client
 * calls `location.reload()` — producing an infinite reload loop visible to
 * the user as a constantly-refreshing page.
 *
 * Fix: Intercept the /@vite/client response, buffer it, and replace every
 * `location.reload()` with a harmless console.warn(). All exports
 * (createHotContext, updateStyle, etc.) remain intact so HMR + React Fast
 * Refresh continue to work normally — the page just stops auto-reloading.
 */
function patchHmrClientNoReload() {
  return {
    name: "patch-hmr-client-no-reload",
    enforce: "pre",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url && req.url.split("?")[0] === "/@vite/client") {
          const chunks = [];
          const origWrite = res.write.bind(res);
          const origEnd = res.end.bind(res);

          res.write = (chunk, ...args) => {
            if (chunk)
              chunks.push(
                Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk),
              );
            return true;
          };
          res.end = (chunk, ...args) => {
            if (chunk)
              chunks.push(
                Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk),
              );
            let body = Buffer.concat(chunks).toString("utf8");
            // Neutralize every reload call — preserves HMR semantics but
            // prevents page refresh on WebSocket disconnect / errors.
            body = body.replace(
              /location\.reload\s*\(\s*\)/g,
              "console.warn('[vite] reload blocked (proxy environment)')",
            );
            res.removeHeader("Content-Length");
            res.setHeader("Content-Length", Buffer.byteLength(body));
            return origEnd(body);
          };
        }
        next();
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [patchHmrClientNoReload(), react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  envPrefix: ["VITE_", "REACT_APP_"],
  server: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
    allowedHosts: true,
    // HMR enabled (default) so React Fast Refresh preamble is injected and
    // hot updates work — but the client has its reload() calls patched out
    // (see plugin above), so no auto-refresh loops in this proxy env.
    hmr: {
      clientPort: 443,
      protocol: "wss",
    },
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

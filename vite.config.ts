import devServer from "@hono/vite-dev-server";
import fs from "fs";
import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const __dirname = import.meta.dirname;

export default defineConfig({
  plugins: [
    {
      name: "source-html-entry",
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          const pathname = req.url?.split("?")[0];
          if (pathname === "/" || pathname === "/index.html") {
            req.url = "/index.source.html";
          }
          next();
        });
      },
    },
    {
      name: "rename-built-html-entry",
      apply: "build",
      closeBundle() {
        const outDir = path.resolve(__dirname, "dist/public");
        fs.renameSync(
          path.join(outDir, "index.source.html"),
          path.join(outDir, "index.html"),
        );
      },
    },
    {
      name: "preview-host",
      config(config) {
        const hosts = config.server?.allowedHosts;
        if (hosts === true || hosts?.includes("3000.proxy.internal")) return;
        return { server: { allowedHosts: ["3000.proxy.internal"] } };
      },
    },
    devServer({ entry: "api/boot.ts", exclude: [/^\/(?!api\/).*$/] }),
    react(),
  ],
  server: { port: 3000 },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@contracts": path.resolve(__dirname, "./contracts"),
      "@db": path.resolve(__dirname, "./db"),
      db: path.resolve(__dirname, "./db"),
    },
  },
  envDir: path.resolve(__dirname),
  build: {
    outDir: path.resolve(__dirname, "dist/public"),
    emptyOutDir: true,
    rollupOptions: {
      input: path.resolve(__dirname, "index.source.html"),
    },
  },
});

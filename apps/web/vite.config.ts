import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { PUBLIC_RETIREMENT_WORKER } from "../../scripts/public-retirement-worker.mjs";
import { PUBLIC_ASSETS } from "../../scripts/public-asset-manifest.mjs";
function publicAssets(pages: boolean): import("vite").Plugin {
  return {
    name: "admitted-public-assets",
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const path = new URL(request.url ?? '/', 'http://127.0.0.1').pathname.slice(1);
        if (!PUBLIC_ASSETS.some(file => file.path === path)) return next();
        response.setHeader('Content-Type', path.endsWith('.glb') ? 'model/gltf-binary' : path.endsWith('.svg') ? 'image/svg+xml' : 'text/plain; charset=utf-8');
        response.end(readFileSync(resolve(import.meta.dirname, 'public', path)));
      });
    },
    generateBundle() {
      for (const file of PUBLIC_ASSETS) this.emitFile({
        type: "asset" as const,
        fileName: file.path,
        source: readFileSync(resolve(import.meta.dirname, "public", file.path))
      });
      if (pages) return;
      this.emitFile({
        type: "asset",
        fileName: "sw.js",
        source: PUBLIC_RETIREMENT_WORKER
      });
      this.emitFile({
        type: "asset",
        fileName: "manifest.webmanifest",
        source: JSON.stringify({
          id: "/",
          name: "Meridian — Founding District",
          short_name: "Meridian",
          description: "A fictional city presented from validated public world facts.",
          start_url: "/",
          scope: "/",
          display: "standalone",
          background_color: "#f5f1e8",
          theme_color: "#0a1730",
          icons: []
        })
      });
    }
  };
}
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
export default defineConfig(({ mode }) => ({
  base: mode === "pages" ? "./" : "/",
  publicDir: false,
  build: {
    target: "esnext",
    sourcemap: false
  },
  plugins: [react(), publicAssets(mode === "pages"), {
    name: "browser-demo-shell",
    transformIndexHtml(html) {
      if (mode !== "pages") return html;
      const policy = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; " +
        "img-src 'self' blob: data:; connect-src 'none'; base-uri 'none'; form-action 'none'";
      const icon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' +
        '<circle cx="16" cy="16" r="15" fill="#182531" stroke="#e4be7f" stroke-width="2"/>' +
        '<path d="M8 23V9l8 11 8-11v14" fill="none" stroke="#fff2cf" stroke-width="2.5"/></svg>';
      return html.replace("<head>", '<head><meta http-equiv="Content-Security-Policy" content="' + policy + '">')
        .replace("</title>", '</title><link rel="icon" href="data:image/svg+xml,' + encodeURIComponent(icon) + '">')
        .replace("Meridian — fictional local city", "Meridian — A city built by its residents")
        .replace("</head>", '<meta name="description" content="Explore a city of 24 residents. Follow Luna, ride the rail and watch the frontier grow in your browser."></head>')
        .replace('<div id="root"></div>', '<div id="root"><main class="city-start"><h1>Meridian</h1>' +
          '<p role="status">Opening the Founding District…</p><noscript>Enable JavaScript to run this city.</noscript></main></div>');
    }
  }],
  // Same-origin proxies for both local previews (`vite dev` and `vite preview`).
  // The web app never names another origin; every world route goes to the
  // loopback service. The read-only decision history is served under /world
  // and keeps the browser's Host because the relay checks it exactly.
  server: {
    proxy: {
      "/world": "http://127.0.0.1:8787",
      "/events": "http://127.0.0.1:8787",
      "/presence": { target: "http://127.0.0.1:8787", changeOrigin: false },
      // Object form: the string shorthand sets changeOrigin, which rewrites Host and is refused.
    }
  },
  preview: {
    proxy: {
      "/world": "http://127.0.0.1:8787",
      "/events": "http://127.0.0.1:8787",
      "/presence": { target: "http://127.0.0.1:8787", changeOrigin: false },
      // Object form: the string shorthand sets changeOrigin, which rewrites Host and is refused.
    }
  }
}));

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { PAGES, SITE_URL } from "./src/data/site";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Writes one HTML file per page so that link previews and search engines,
// which often do not run JavaScript, get the right title and description.
function pageHtml(): Plugin {
  let outDir = "dist";
  return {
    name: "page-html",
    apply: "build",
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      const template = readFileSync(join(outDir, "index.html"), "utf8");
      for (const page of PAGES) {
        const title = escapeHtml(page.title);
        const description = escapeHtml(page.description);
        const html = template
          .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
          .replace(/(<meta name="description" content=")[^"]*/, `$1${description}`)
          .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
          .replace(/(<meta property="og:description" content=")[^"]*/, `$1${description}`)
          .replace(/(<meta property="og:url" content=")[^"]*/, `$1${SITE_URL}${page.path}`)
          .replace(/(<link rel="canonical" href=")[^"]*/, `$1${SITE_URL}${page.path}`);
        const file = join(outDir, page.path, "index.html");
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, html);
      }
    },
  };
}

export default defineConfig({
  plugins: [tsconfigPaths(), TanStackRouterVite(), react(), tailwindcss(), pageHtml()],
});

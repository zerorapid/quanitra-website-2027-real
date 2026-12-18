import { execFileSync } from "node:child_process";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, relative, resolve, sep } from "node:path";
import { defineConfig, loadEnv, type Connect, type Plugin } from "vite";
import { indexablePaths, renderPageMetadata, seoPaths, seoUrl } from "./src/utils/siteSeo.ts";
import { canonicalPath, LEGACY_REDIRECTS, normalizePathname } from "./src/utils/siteLogic.ts";

const marker = "<!-- site-metadata -->";
const retiredPublicPaths = new Set([
  "assets/aistudio",
  "assets/shapes/sg-ai-data.svg",
]);

function isRetiredPublicPath(path: string) {
  return retiredPublicPaths.has(path) || path.startsWith("assets/aistudio/");
}

function publicOrigin(value: string | undefined) {
  if (!value) return "";
  const url = new URL(value);
  if (!["http:", "https:"].includes(url.protocol) || url.pathname !== "/" || url.search || url.hash || url.username || url.password) {
    throw new Error("SITE_URL must be an HTTP(S) origin, such as https://www.example.com");
  }
  return url.origin;
}

function routeHtml(origin: string): Plugin {
  const routes = new Set(seoPaths);
  const inject = (html: string, path: string, staging = false) =>
    html.replace(marker, () => renderPageMetadata(path, origin, staging));

  function handleDocuments(render: (pathname: string) => string | Promise<string>): Connect.NextHandleFunction {
    return async (req, res, next) => {
      if (!req.url || !["GET", "HEAD"].includes(req.method || "")) return next();
      const url = new URL(req.url, "http://localhost");
      const path = normalizePathname(url.pathname);
      const canonical = canonicalPath(path);
      if (isRetiredPublicPath(path.slice(1))) {
        res.writeHead(404);
        return res.end();
      }
      if (canonical !== path) {
        res.writeHead(301, { Location: encodeURI(canonical) + url.search });
        return res.end();
      }

      const document = req.headers.accept?.includes("text/html") || req.headers.accept === "*/*" || !req.headers.accept;
      if (!document || path.startsWith("/@") || path.split("/").some((part) => part.includes("."))) {
        return next();
      }
      try {
        const html = await render(path);
        res.writeHead(routes.has(path) ? 200 : 404, { "Content-Type": "text/html; charset=utf-8" });
        res.end(req.method === "HEAD" ? undefined : html);
      } catch (error) {
        next(error);
      }
    };
  }

  return {
    name: "quantira-route-html",
    configureServer(server) {
      server.middlewares.use(handleDocuments(async (path) => {
        const html = readFileSync(resolve(server.config.root, "index.html"), "utf8");
        return server.transformIndexHtml(path, inject(html, path, true), path);
      }));
    },
    configurePreviewServer(server) {
      const dist = resolve(server.config.root, server.config.build.outDir);
      server.middlewares.use(handleDocuments((path) => readFileSync(
        routes.has(path) ? resolve(dist, `.${path}/index.html`) : resolve(dist, "404.html"),
        "utf8",
      )));
    },
    writeBundle(output) {
      const dist = resolve(output.dir || "dist");
      const publicFiles = resolve("public");
      cpSync(publicFiles, dist, {
        recursive: true,
        filter: (file) => !isRetiredPublicPath(relative(publicFiles, file).split(sep).join("/")),
      });
      cpSync(resolve("src/assets/images"), resolve(dist, "src/assets/images"), { recursive: true });
      const html = readFileSync(resolve(dist, "index.html"), "utf8");
      for (const path of seoPaths) {
        const file = resolve(dist, `.${path}/index.html`);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, inject(html, path, !origin));
      }
      writeFileSync(resolve(dist, "404.html"), inject(html, "/404", !origin));
      writeFileSync(
        resolve(dist, "robots.txt"),
        origin ? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n` : "User-agent: *\nDisallow: /\n",
      );
      if (origin) {
        const urls = indexablePaths.map((path) => `  <url><loc>${seoUrl(origin, path)}</loc></url>`).join("\n");
        writeFileSync(resolve(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
      }
      const redirects = Object.entries(LEGACY_REDIRECTS)
        .map(([from, to]) => `${encodeURI(from)} ${encodeURI(to)} 301`).join("\n");
      writeFileSync(resolve(dist, "_redirects"), redirects + "\n");
      execFileSync(process.execPath, ["--import", "tsx", "scripts/prerender.tsx", dist], { stdio: "inherit" });
    },
  };
}

export default defineConfig(({ mode }) => {
  const origin = publicOrigin(loadEnv(mode, process.cwd(), "SITE_").SITE_URL);
  return {
    plugins: [react(), tailwindcss(), routeHtml(origin)],
    define: { "import.meta.env.VITE_SITE_ORIGIN": JSON.stringify(origin) },
    build: { copyPublicDir: false },
    server: {
      fs: { deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "**/.aistudio/**"] },
    },
  };
});

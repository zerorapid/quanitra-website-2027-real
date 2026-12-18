import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { renderToString } from "react-dom/server";
import App from "../src/App";
import { seoPaths } from "../src/utils/siteSeo";

const [outputDirectory] = process.argv.slice(2);
if (!outputDirectory) throw new Error("The build output directory is required.");

for (const pathname of [...seoPaths, "/404"]) {
  const file = resolve(
    outputDirectory,
    pathname === "/404" ? "404.html" : `.${pathname}/index.html`,
  );
  const html = readFileSync(file, "utf8");
  const root = '<div id="root"></div>';
  if (!html.includes(root)) throw new Error(`Missing React root in ${file}`);

  const page = renderToString(<App initialPathname={pathname} />);
  writeFileSync(file, html.replace(root, () => `<div id="root">${page}</div>`));
}

console.log(`Rendered ${seoPaths.length} pages and the 404 page to HTML.`);

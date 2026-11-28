// During the GitHub build, adds a version tag to the CSS/JS links in each page
// (e.g. js/main.js?v=ab12cd3) so browsers fetch fresh copies after every update.
// Only runs on GitHub — your local files are never changed.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const sha = (process.env.GITHUB_SHA || "").slice(0, 7);
if (sha) {
  for (const f of readdirSync(".").filter(n => n.endsWith(".html"))) {
    const html = readFileSync(f, "utf8").replace(
      /((?:href|src)=")((?:css|js)\/[\w.-]+\.(?:css|js))(?:\?v=[^"]*)?"/g,
      `$1$2?v=${sha}"`
    );
    writeFileSync(f, html);
  }
  console.log(`✓ Stamped CSS/JS links with version ${sha}`);
}

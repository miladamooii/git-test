// Copies the webpack build output to the repo root so GitHub Pages can
// serve it (Pages requires index.html at the root of the deployed source).
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");

const entries = ["index.html", "index.js", "index.css", "favicon.ico", "assets"];

for (const entry of entries) {
  const src = path.join(dist, entry);

  if (!fs.existsSync(src)) {
    console.error(`error: ${entry} not found in dist - run the build first`);
    process.exit(1);
  }

  fs.cpSync(src, path.join(root, entry), { recursive: true });
}

// Skip Jekyll processing on GitHub Pages.
fs.writeFileSync(path.join(root, ".nojekyll"), "");

console.log("copied dist -> repo root (GitHub Pages ready)");

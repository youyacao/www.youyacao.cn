import fs from "node:fs";
import path from "node:path";

const projectRoot = path.resolve(process.cwd());

const targets = [
  ".next", // Next.js build + cache
  "out", // next export output (if used)
  "build", // misc build output (kept in .gitignore)
  path.join("node_modules", ".cache"), // tooling caches (webpack, eslint, etc.)
];

function rmrf(relativePath) {
  const abs = path.resolve(projectRoot, relativePath);
  if (!abs.startsWith(projectRoot + path.sep) && abs !== projectRoot) return;
  if (!fs.existsSync(abs)) return;
  fs.rmSync(abs, { recursive: true, force: true });
  console.log(`[clean] removed: ${relativePath}`);
}

for (const t of targets) rmrf(t);


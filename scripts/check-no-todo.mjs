import fs from "fs";
import path from "path";

const ROOTS = ["src/app", "src/components"];
const EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx"]);
const matches = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (EXTENSIONS.has(path.extname(entry.name))) {
      const content = fs.readFileSync(full, "utf8");
      const lines = content.split(/\r?\n/);
      lines.forEach((line, idx) => {
        if (/\bTODO\b/i.test(line)) {
          matches.push(`${full}:${idx + 1}: ${line.trim()}`);
        }
      });
    }
  }
}

for (const root of ROOTS) {
  walk(root);
}

if (matches.length > 0) {
  console.error("BUILD GUARD FAILED: 'TODO' found in rendered pages/components:");
  for (const m of matches) console.error("  " + m);
  process.exit(1);
}

console.log("Prebuild check passed: 0 TODOs found in src/app and src/components.");

import fs from "fs";
import path from "path";

const ROOTS = ["src/app", "src/components"];
const EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx"]);
const FORBIDDEN = [
  { label: "TODO", regex: /\bTODO\b/i },
  { label: "Launching Soon", regex: /launching\s+soon/i },
  { label: "Coming soon", regex: /coming\s+soon/i },
];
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
        for (const rule of FORBIDDEN) {
          if (rule.regex.test(line)) {
            matches.push(`${full}:${idx + 1} [${rule.label}]: ${line.trim()}`);
          }
        }
      });
    }
  }
}

for (const root of ROOTS) {
  walk(root);
}

if (matches.length > 0) {
  console.error("BUILD GUARD FAILED: Forbidden review-safety text found in rendered pages/components:");
  for (const m of matches) console.error("  " + m);
  process.exit(1);
}

console.log("Prebuild review-safety check passed: 0 TODO / Launching Soon / Coming soon found.");

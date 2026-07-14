import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const checks = [
  ["index.html", "dispel.cloud | Evidence clarity with provenance"],
  ["sample/index.html", "Interactive Sample Case | dispel.cloud"],
  ["404.html", "404"],
  ["favicon.ico", null],
  ["assets/site-bridge.js", "location.assign"],
  ["_next/static", null],
];

for (const [path, expected] of checks) {
  const absolutePath = resolve(path);
  if (!existsSync(absolutePath)) throw new Error(`Missing ${path}`);
  if (expected && !readFileSync(absolutePath, "utf8").includes(expected)) {
    throw new Error(`${path} does not include ${expected}`);
  }
}

const homepage = readFileSync(resolve("index.html"), "utf8");
for (const path of ["/apply", "/login"]) {
  if (!homepage.includes(`https://casevault-ten.vercel.app${path}`)) {
    throw new Error(`Homepage is missing the workspace route ${path}`);
  }
}

if (!homepage.includes('rel="canonical" href="https://dispel.cloud/"')) {
  throw new Error("Homepage is missing its canonical URL");
}

console.log("Static hosting package checks passed.");

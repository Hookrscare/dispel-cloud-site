import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const sourceRoot = resolve(process.argv[2] ?? "../casevault");
const outputRoot = resolve(".");
const workspaceOrigin = (process.env.DISPEL_WORKSPACE_ORIGIN ?? "https://casevault-ten.vercel.app").replace(/\/$/, "");
const appOutput = resolve(sourceRoot, ".next/server/app");

const requiredFiles = [
  resolve(appOutput, "index.html"),
  resolve(appOutput, "sample.html"),
  resolve(appOutput, "_not-found.html"),
  resolve(appOutput, "favicon.ico.body"),
  resolve(sourceRoot, ".next/static"),
];

for (const file of requiredFiles) {
  if (!existsSync(file)) {
    throw new Error(`Missing ${file}. Run the CaseVault production build first.`);
  }
}

mkdirSync(resolve(outputRoot, "sample"), { recursive: true });
mkdirSync(resolve(outputRoot, "_next"), { recursive: true });
cpSync(resolve(sourceRoot, ".next/static"), resolve(outputRoot, "_next/static"), { recursive: true });
copyFileSync(resolve(appOutput, "favicon.ico.body"), resolve(outputRoot, "favicon.ico"));

const bridgeTag = '<script src="/assets/site-bridge.js" defer></script>';

function prepareHtml(sourceFile, canonicalPath) {
  let html = readFileSync(sourceFile, "utf8");

  for (const path of ["/apply", "/login", "/register", "/dashboard"]) {
    html = html.replaceAll(path, `${workspaceOrigin}${path}`);
  }

  const canonicalTag = `<link rel="canonical" href="https://dispel.cloud${canonicalPath}"/>`;
  html = html.replace("</head>", `${canonicalTag}${bridgeTag}</head>`);
  return html;
}

writeFileSync(resolve(outputRoot, "index.html"), prepareHtml(resolve(appOutput, "index.html"), "/"));
writeFileSync(resolve(outputRoot, "sample/index.html"), prepareHtml(resolve(appOutput, "sample.html"), "/sample/"));
writeFileSync(resolve(outputRoot, "404.html"), prepareHtml(resolve(appOutput, "_not-found.html"), "/404.html"));

console.log(`Synced public site from ${sourceRoot}`);
console.log(`Workspace actions point to ${workspaceOrigin}`);

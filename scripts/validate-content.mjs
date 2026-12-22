import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const requiredRoutes = [
  "app/page.tsx", "app/about/page.tsx", "app/features/page.tsx", "app/architecture/page.tsx",
  "app/docs/page.tsx", "app/docs/[slug]/page.tsx", "app/downloads/page.tsx", "app/releases/page.tsx",
  "app/development/page.tsx", "app/roadmap/page.tsx", "app/devices/page.tsx", "app/build/page.tsx",
  "app/contact/page.tsx", "app/api/github/route.ts", "app/api/releases/route.ts",
];
const requiredStatuses = ["Implemented", "Reported passing", "In progress", "Planned", "Not started"];
const issues = [];

for (const route of requiredRoutes) {
  if (!fs.existsSync(path.join(root, route))) issues.push(`Missing route: ${route}`);
}

const features = fs.readFileSync(path.join(root, "data/features.ts"), "utf8");
for (const status of requiredStatuses) {
  if (!features.includes(`"${status}"`)) issues.push(`Missing status definition: ${status}`);
}

const docs = fs.readFileSync(path.join(root, "data/docs.ts"), "utf8");
const docSlugs = [...docs.matchAll(/slug: "([a-z0-9-]+)"/g)].map((match) => match[1]);
if (docSlugs.length < 10) issues.push(`Expected at least 10 documentation topics; found ${docSlugs.length}.`);
if (new Set(docSlugs).size !== docSlugs.length) issues.push("Documentation slugs must be unique.");

for (const asset of ["public/icon.svg", "public/og-hua.svg", ".env.example", "README.md"]) {
  if (!fs.existsSync(path.join(root, asset))) issues.push(`Missing project asset: ${asset}`);
}

if (issues.length) {
  console.error("Content validation failed:");
  for (const issue of issues) console.error(` - ${issue}`);
  process.exit(1);
}

console.log(`Content validation passed: ${requiredRoutes.length} routes, ${docSlugs.length} documentation topics, five status definitions, and project assets are present.`);

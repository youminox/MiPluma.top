#!/usr/bin/env node
/**
 * Syncs `status: "completed"` in data/seo-plan.json for every valid article present in src/content/articles/*.json
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const existing = new Set(
  fs.existsSync(ARTICLES_DIR)
    ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).map((f) => f.replace(/\.json$/, ""))
    : []
);

let completed = 0;
let pending = 0;
const updated = plan.map((item) => {
  const isDone = existing.has(item.slug);
  if (isDone) completed++;
  else pending++;
  return { ...item, status: isDone ? "completed" : "pending" };
});

fs.writeFileSync(
  PLAN_PATH,
  "[\n" + updated.map((o) => JSON.stringify(o)).join(",\n") + "\n]\n",
  "utf8"
);
console.log(`Synced data/seo-plan.json -> completed: ${completed}/${plan.length}, pending: ${pending}`);

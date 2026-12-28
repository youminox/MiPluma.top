#!/usr/bin/env node
/**
 * Vault Drip Manager CLI for MiPluma.top
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 10
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

const args = process.argv.slice(2);
const cmd = args[0] || "status";
const todayIso = new Date().toISOString().slice(0, 10);

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

if (cmd === "status") {
  const activeNow = plan.filter((p) => p.seoStatus === "indexed" || p.releaseAt <= todayIso);
  const inVault = plan.filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso);
  const byMonth = new Map();
  for (const p of plan) {
    const ym = p.releaseAt.slice(0, 7);
    byMonth.set(ym, (byMonth.get(ym) || 0) + 1);
  }
  console.log("=== VAULT STATUS (MiPluma.top) ===");
  console.log(`Today: ${todayIso} | Total planned: ${plan.length}`);
  console.log(`Active / Indexable now: ${activeNow.length} | Scheduled in Vault: ${inVault.length}`);
  console.log("Monthly schedule:");
  for (const [ym, count] of [...byMonth.entries()].sort()) {
    console.log(`  ${ym}: ${count} articles`);
  }
  process.exit(0);
}

if (cmd === "release") {
  const cIdx = args.indexOf("--count");
  const count = cIdx >= 0 ? Number(args[cIdx + 1]) : 5;
  if (!Number.isInteger(count) || count < 1) {
    console.error("Invalid --count value");
    process.exit(1);
  }
  const candidates = plan
    .filter((p) => p.seoStatus === "vault")
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  const releasedSlugs = new Set(candidates.map((c) => c.slug));
  const updated = plan.map((p) =>
    releasedSlugs.has(p.slug) ? { ...p, seoStatus: "indexed", releaseAt: todayIso } : p
  );
  fs.writeFileSync(
    PLAN_PATH,
    "[\n" + updated.map((o) => JSON.stringify(o)).join(",\n") + "\n]\n",
    "utf8"
  );

  for (const slug of releasedSlugs) {
    const fp = path.join(ARTICLES_DIR, `${slug}.json`);
    if (fs.existsSync(fp)) {
      const art = JSON.parse(fs.readFileSync(fp, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = todayIso;
      art.publishedAt = todayIso;
      art.updatedAt = todayIso;
      fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }
  console.log(`Manually released ${releasedSlugs.size} articles to indexed (${todayIso}). Run rebuild-article-index.mjs next.`);
  process.exit(0);
}

console.log("Usage: node scripts/manage_vault.mjs status | release --count N");

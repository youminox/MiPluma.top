#!/usr/bin/env node
/**
 * Rebuilds lightweight data/article-index.json from src/content/articles/*.json
 * so runtime server-only queries never need to parse 300 full article bodies.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const planMap = new Map(plan.map((p) => [p.slug, p]));

const files = fs.existsSync(ARTICLES_DIR)
  ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort()
  : [];

function countWords(a) {
  const parts = [a.title, a.directAnswer];
  if (a.comparisonTable) {
    parts.push(...(a.comparisonTable.headers || []));
    for (const r of a.comparisonTable.rows || []) parts.push(...r);
  }
  for (const p of a.products || []) {
    parts.push(p.name, p.bestFor, p.analysis, ...(p.keySpecs || []), ...(p.pros || []), ...(p.cons || []));
  }
  for (const s of a.sections || []) {
    parts.push(s.heading, ...(s.paragraphs || []), ...(s.bullets || []));
    if (s.callout) parts.push(s.callout.label, s.callout.text);
    if (s.table) {
      parts.push(...(s.table.headers || []));
      for (const r of s.table.rows || []) parts.push(...r);
    }
  }
  if (a.buyersGuide) parts.push(a.buyersGuide.heading, ...(a.buyersGuide.paragraphs || []));
  for (const f of a.faqs || []) parts.push(f.question, f.answer);
  const clean = parts.filter(Boolean).join(" ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return clean ? clean.split(" ").length : 0;
}

const index = [];
for (const f of files) {
  const fp = path.join(ARTICLES_DIR, f);
  const art = JSON.parse(fs.readFileSync(fp, "utf8"));
  const p = planMap.get(art.slug);
  const words = countWords(art);
  const readTime = `${Math.max(4, Math.ceil(words / 210))} min de lectura`;
  const releaseAt = p?.releaseAt || art.releaseAt || "2026-12-28";
  const seoStatus = p?.seoStatus || art.seoStatus || "indexed";
  const requiresImage = Boolean(p ? p.requiresImage : art.requiresImage);
  const image = requiresImage && art.type === "transactional" ? `/images/articles/${art.slug}.webp` : null;

  // Keep article file metadata strictly aligned with seo-plan.json
  let changed = false;
  if (art.wordCount !== words) { art.wordCount = words; changed = true; }
  if (art.readTime !== readTime) { art.readTime = readTime; changed = true; }
  if (art.seoStatus !== seoStatus) { art.seoStatus = seoStatus; changed = true; }
  if (art.releaseAt !== releaseAt) { art.releaseAt = releaseAt; changed = true; }
  if (art.publishedAt !== releaseAt) { art.publishedAt = releaseAt; changed = true; }
  if (art.updatedAt !== releaseAt) { art.updatedAt = releaseAt; changed = true; }
  if (art.requiresImage !== requiresImage) { art.requiresImage = requiresImage; changed = true; }
  if (art.image !== image) {
    art.image = image;
    art.imageWidth = image ? 840 : null;
    art.imageHeight = image ? 560 : null;
    if (!image) art.imageAlt = null;
    changed = true;
  }
  if (changed) {
    fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");
  }

  index.push({
    slug: art.slug,
    type: art.type,
    transactionalSubtype: art.transactionalSubtype || null,
    cluster: art.cluster,
    title: art.title,
    metaDescription: art.metaDescription,
    primaryKeyword: art.primaryKeyword,
    wordCount: words,
    requiresImage,
    image,
    imageWidth: image ? 840 : null,
    imageHeight: image ? 560 : null,
    imageAlt: image ? art.imageAlt || art.title : null,
    readTime,
    seoStatus,
    releaseAt,
    publishedAt: releaseAt,
    updatedAt: releaseAt,
  });
}

fs.writeFileSync(INDEX_PATH, JSON.stringify(index, null, 2) + "\n", "utf8");
console.log(`Rebuilt data/article-index.json with ${index.length} entries.`);

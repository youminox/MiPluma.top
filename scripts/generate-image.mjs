#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for MiPluma.top
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `mipluma-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs distinct visual specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mipluma-images";
const TOKEN = process.env.MIPLUMA_IMG_TOKEN || "mipluma-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level writing desk framing with crisp foreground focus on the fountain pen nib",
  "50mm shallow depth-of-field macro close-up highlighting gold-plated nib tines and polished cap bands",
  "three-quarter elevated editorial perspective showing notebook spread, inkwell, and pen silhouette",
  "45-degree diagonal overhead flat-lay composition on warm walnut writing table",
  "85mm tight editorial still life framing focusing on tactile resin, brushed metal, and crystal ink reflections",
  "low-angle dramatic tabletop perspective across open Smyth-sewn ivory notebook pages",
  "horizontal editorial lifestyle view inside a sunlit classic European home study",
  "clean side-profile angle emphasizing fountain pen taper, clip architecture, and faceted ink bottle",
  "wide daylight studio desk composition capturing organized calligraphy tools and leather pen roll",
  "angled top-down macro view across leather-bound notebook, brass pen, and glass ink jar",
];

const LIGHTINGS = [
  "soft diffused morning window daylight grazing brushed metal and translucent resin",
  "warm late-afternoon golden sunbeams casting gentle diagonal shadows across laid cream paper",
  "crisp overcast studio skylight highlighting glass ink refractions and gold nib sheen",
  "warm library tungsten banker lamp balanced with cool indirect window fill light",
  "bright Scandinavian natural skylight showcasing crisp leather grain and satin paper texture",
  "clean neutral editorial softbox illumination with delicate specular highlights on lacquered barrels",
  "intimate evening study rim light with warm amber glow and deep refined walnut contrast",
];

const SETTINGS = [
  "minimalist oak wood study desk in a sunlit modern Madrid apartment",
  "refined dark walnut library tabletop with hand-stitched cognac leather desk blotter",
  "bright Scandinavian birch creative studio table beside cotton-paper notebooks",
  "classic travertine stone and warm linen flat-lay surface with brass desk accessories",
  "warm terracotta and sandstone plaster home office corner with natural wooden tray",
  "artisan calligraphy workbench displaying open watercolor sketchbook and glass inkwells",
  "sleek executive slate-wood desk corner with minimalist black hardcover journal",
  "cozy sunlit reading nook table with antique oak grain and soft cream curtains",
  "refined stationery studio tabletop with neutral raw-canvas mat and wooden pen rest",
  "contemporary architectural writing desk with matte warm travertine and smoked oak accents",
];

const PALETTES = [
  "matte obsidian black, warm cream paper, brushed silver, subtle oxblood crimson ink accent",
  "deep cobalt blue ink, warm ivory vellum, natural oak wood, polished rhodium",
  "14k warm gold, emerald green lacquer, dark walnut, soft alabaster",
  "anodized graphite aluminum, cognac leather, warm tungsten amber, crisp white",
  "burgundy resin, antique brass patina, sandstone beige, charcoal ink",
  "translucent crystal clear, sapphire ink glow, pale birch wood, slate shadow",
  "deep mahogany, satin black resin, brushed copper, warm parchment cream",
  "forest pine, warm ochre gold, matte pewter, soft neutral linen",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImages() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

async function compressUnderLimit(inputBuf, outPath) {
  let quality = 80;
  let width = 840;
  let height = 560;
  let buf = await sharp(inputBuf)
    .resize(width, height, { fit: "cover", position: "center" })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (buf.length >= MAX_BYTES && quality > 38) {
    quality -= 6;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (buf.length >= MAX_BYTES) {
    width = 760;
    height = 506;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality: 52, effort: 6 })
      .toBuffer();
  }

  fs.writeFileSync(outPath, buf);
  return { bytes: buf.length, width, height, quality };
}

async function generateOne(item, indexOffset) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size < MAX_BYTES) {
    console.log(`[SKIP] ${item.slug}.webp already exists (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`);
    return true;
  }

  const existingCount = countExistingImages();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(`HARD CAP REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images already exist. Refusing API call.`);
  }

  if (item.type !== "transactional" || !item.requiresImage) {
    throw new Error(`Refusing image generation for non-required item: ${item.slug}`);
  }

  const used = loadUsedPrompts();
  const angle = CAMERA_ANGLES[indexOffset % CAMERA_ANGLES.length];
  const lighting = LIGHTINGS[(indexOffset * 3 + 1) % LIGHTINGS.length];
  const setting = SETTINGS[(indexOffset * 2 + 2) % SETTINGS.length];
  const palette = PALETTES[(indexOffset * 5 + 1) % PALETTES.length];

  const prompt = [
    item.uniqueVisualBrief || `Photorealistic editorial photo of ${item.primaryKeyword}`,
    `Setting: ${setting}`,
    `Lighting: ${lighting}`,
    `Camera angle: ${angle}`,
    `Color palette: ${palette}`,
    "Ultra-realistic commercial fine-writing photography, zero readable text, zero logos, zero watermarks.",
  ].join(". ");

  console.log(`[GEN ${existingCount + 1}/${MAX_TOTAL_IMAGES}] Generating ${item.slug}...`);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-mipluma-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`API error for ${item.slug}: ${JSON.stringify(data).slice(0, 300)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const comp = await compressUnderLimit(rawBuf, outPath);
  if (comp.bytes >= MAX_BYTES) {
    throw new Error(`Compressed image ${item.slug}.webp still >= 100 KB (${comp.bytes} bytes)`);
  }

  const nextUsed = used.filter((u) => u.slug !== item.slug);
  nextUsed.push({
    slug: item.slug,
    cluster: item.cluster,
    subject: item.uniqueVisualBrief,
    setting,
    lighting,
    cameraAngle: angle,
    palette,
    bytes: comp.bytes,
    dimensions: `${comp.width}x${comp.height}`,
    model: "gpt-image-2.5-flare",
    quality: "low",
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(nextUsed);

  console.log(
    `[OK] ${item.slug}.webp -> ${(comp.bytes / 1024).toFixed(1)} KB (${comp.width}x${comp.height}, q=${comp.quality})`
  );
  return true;
}

async function main() {
  const args = process.argv.slice(2);
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const required = plan.filter((p) => p.type === "transactional" && p.requiresImage);

  if (args.includes("--all-required")) {
    for (let i = 0; i < required.length; i++) {
      await generateOne(required[i], i);
    }
    console.log(`Done. Total WebP images: ${countExistingImages()}/${MAX_TOTAL_IMAGES}`);
    return;
  }

  const slugIdx = args.indexOf("--slug");
  if (slugIdx >= 0 && args[slugIdx + 1]) {
    const slug = args[slugIdx + 1];
    const idx = required.findIndex((p) => p.slug === slug);
    if (idx < 0) {
      throw new Error(`Slug "${slug}" is not in the 20 requiresImage:true transactional list.`);
    }
    await generateOne(required[idx], idx);
    return;
  }

  console.log("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required");
}

main().catch((err) => {
  console.error("IMAGE PIPELINE ERROR:", err.message);
  process.exit(1);
});

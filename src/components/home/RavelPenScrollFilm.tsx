"use client";

import { useEffect, useRef } from "react";

/**
 * Exact 361-frame sky hex palette from the Ravel rebuild specification
 * (6 hex digits per frame, frame 0..360) used for seamless non-cropped mobile sky continuity.
 */
const SKY_HEX_361 =
  "e4d9d4e4d9d4e5d9d4e5d9d4e5dad4e5dad4e5dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e5d9d4e5d9d4e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d7d2e4d7d1e4d7d1e4d7d1e4d7d1e3d7d1e3d7d1e3d7d1e3d6d1e3d6d0e3d6d0e3d6d0e2d5d0e2d5cfe2d4cfe2d4cfe2d4cee1d3cee1d3cee1d2cee1d2cee1d2cde0d1cde0d1cde0d1cde0d1cde0d1cde0d1cde1d1cde1d1cde1d1cde1d1cde1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d0cde2d0cde1d0cde1d0cde1cfcce0cfcce0cfcbdfcecbdfcecadfcdcadecdc9deccc8deccc8deccc7decbc7dfcbc7dfcbc6e0cbc6e1cbc5e2cbc5e3cbc5e4ccc4e5ccc4e6ccc4e7cdc4e8cdc4e9cdc4eacec4eacec4eacec4ebcec4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebd0c4ecd0c4ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ebd0c4ebcfc4ebcfc4ebcfc4eacec3eacec3eacec3e9cdc2e9cdc2e9cdc1e8ccc1e8ccc1e7cbc0e7cabfe6c9bee3c6bbdcc0b7d2b7b1c5adacb9a3a6ad9aa1a3919d9889998c819580799174718e69698b6064895d62895f658a666b8d7072907b7a938481968d8897968e99a1949aac9b9cb7a29ec2a8a0caaea2cfb1a3d2b3a4d3b4a4d4b5a4d4b4a4d3b4a4d3b4a4d2b3a3d1b3a3cfb2a2ceb0a1ccaf9fcbae9ecaad9dcaac9dc9ac9dc9ac9dc9ad9dcaad9ecaae9fcbafa0cbb0a1ccb1a2ccb2a3cdb2a4cdb3a4cdb3a5cdb4a6cdb4a6cdb4a6cdb4a6cdb4a7ccb4a7ccb3a6cbb3a6cbb3a6cab2a6cab2a6c9b2a6c9b1a5c8b1a5c7b0a5c6b0a5c5afa4c4afa4c3aea4c2aea4c2ada4c1ada5c1aea6c1aea6c1afa7c1afa9c2b0aac3b2abc4b3adc5b5afc7b7b1c9b9b3cbbbb5cdbdb7cfbfb9d1c1bad3c3bcd5c5bed7c6c0d8c8c1dacac3dbcbc4ddcdc5decec7dfcfc8e0d0c9e1d1cae2d2cbe3d2cbe3d3cce4d4cce4d4cde5d4cde5d5cee5d5cee6d5cee6d6cee6d6cfe6d6cfe6d6cfe6d6cfe7d6cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cf";

const TIME_CURVE: [number, number][] = [
  [0, 0],
  [0.5, 0.9],
  [1.4, 4.75],
  [2.1, 5.2],
  [2.9, 6.95],
  [3.6, 7.9],
  [4.2, 10.7],
  [4.6, 11.25],
  [5.25, 14.2],
  [6, 15],
];

const ZOOM_CURVE: [number, number][] = [
  [0, 0.62],
  [8.6, 0.62],
  [10.2, 0.3],
  [11.4, 0.3],
  [13.6, 0.7],
  [15, 0.7],
];

const PAN_CURVE: [number, number][] = [
  [0, 0.6],
  [2, 0.58],
  [4.2, 0.4],
  [5.6, 0.36],
  [7, 0.66],
  [8.6, 0.68],
  [10.2, 0.56],
  [11.4, 0.56],
  [13.6, 0.5],
  [15, 0.5],
];

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function seg(s: number, a: number, b: number): number {
  if (b === a) return s >= b ? 1 : 0;
  return clamp((s - a) / (b - a), 0, 1);
}

function easeOutCubic(k: number): number {
  const r = 1 - k;
  return 1 - r * r * r;
}

function makeMonotoneHermite(pts: [number, number][]) {
  const n = pts.length;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  }
  const m: number[] = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      m[i] = (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
    }
  }

  return (x: number): number => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    return h00 * ys[i] + h10 * h * m[i] + h01 * ys[i + 1] + h11 * h * m[i + 1];
  };
}

const evalFilmTime = makeMonotoneHermite(TIME_CURVE);
const evalZoom = makeMonotoneHermite(ZOOM_CURVE);
const evalPan = makeMonotoneHermite(PAN_CURVE);

function getSkyColor(frameIdx: number): string {
  const idx = clamp(Math.round(frameIdx), 0, 360);
  return `#${SKY_HEX_361.slice(idx * 6, idx * 6 + 6)}`;
}

/**
 * Draws a single 16:9 frame (1600x900 virtual coordinates) of the MiPluma.top fountain-pen
 * scroll film matching Ravel's 5-act tactile choreography:
 * 0-3.5s: Cream laid-paper hills & crimson ink sphere gliding along an unbroken calligraphic stroke
 * 3.5-6.2s: Deep cobalt ink wave (#0a2a9c) with glossy sheen ripples & finned ebonite feed ("Cobalto.")
 * 6.2-9.2s: Warm 14k gold & turned-brass dunes (#7a4a00) with engraved nib scrollwork ("Oro 14k.")
 * 9.2-12.2s: Rapid pull-back revealing the two-tone gold nib tipping & cotton paper grain ("Espera.")
 * 12.2-15.0s: Full warm editorial desk reveal: open notebook, fountain pen, crystal inkwell & crimson flourish ("Un solo trazo.")
 */
function renderPenSceneToVirtual(ctx: CanvasRenderingContext2D, t: number) {
  const W = 1600;
  const H = 900;
  const frameIdx = clamp(Math.round(t * 24), 0, 360);
  const sky = getSkyColor(frameIdx);

  // Studio paper sky backdrop
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const pCobalt = seg(t, 2.2, 4.9) * (1 - seg(t, 5.8, 7.6));
  const pGold = seg(t, 5.4, 7.2) * (1 - seg(t, 8.6, 10.6));
  const pPullback = seg(t, 8.2, 11.4);
  const pDesk = seg(t, 11.1, 14.3);

  // 1. Cream cotton-paper hills & ruled calligraphy guidelines (0..5s)
  const hillsAlpha = 1 - seg(t, 4.6, 7.0) * 0.85;
  if (hillsAlpha > 0.02 && pDesk < 0.95) {
    ctx.save();
    ctx.globalAlpha = hillsAlpha * (1 - pDesk * 0.85);
    const shiftX = -t * 140;

    // Back vellum fold
    ctx.fillStyle = "#dfd2c9";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 24) {
      const y = 515 + Math.sin((x - shiftX * 0.35) * 0.0042) * 62 + Math.cos(x * 0.0085) * 24;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Foreground laid-paper wave
    ctx.fillStyle = "#f3e8e0";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) {
      const y = 625 + Math.sin((x - shiftX * 0.65) * 0.0052 + 1.0) * 74;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Subtle 55-degree Copperplate slant guidelines across cream hills
    ctx.strokeStyle = "rgba(16, 13, 12, 0.075)";
    ctx.lineWidth = 1.6;
    for (let g = -2; g < 16; g++) {
      const gx = g * 135 + ((shiftX * 0.22) % 135);
      ctx.beginPath();
      ctx.moveTo(gx, 900);
      ctx.lineTo(gx + 260, 480);
      ctx.stroke();
    }

    // Subtle dot-grid points on right slope
    ctx.fillStyle = "rgba(16, 13, 12, 0.14)";
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 8; col++) {
        ctx.beginPath();
        ctx.arc(1060 + col * 42 + shiftX * 0.18, 635 + row * 38, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // 2. Cobalt Ink Wave Beat (#0a2a9c): flowing ink crest & ebonite feed fins (2.2..7.6s)
  if (pCobalt > 0.01) {
    ctx.save();
    ctx.globalAlpha = pCobalt;
    const waveX = (t - 4.75) * 215;

    ctx.fillStyle = "#1238ba";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 18) {
      const y =
        475 +
        Math.sin((x + waveX * 0.5) * 0.0068) * 90 +
        Math.sin((x - waveX * 0.3) * 0.018) * 24;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#0a2a9c";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 16) {
      const y =
        580 +
        Math.cos((x + waveX * 0.85) * 0.0062) * 82 +
        Math.sin((x + waveX) * 0.015) * 20;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Subtle sheen specular ripples & capillary feed channels
    ctx.strokeStyle = "rgba(236, 224, 216, 0.24)";
    ctx.lineWidth = 3;
    for (let f = 0; f < 14; f++) {
      const fx = 110 + f * 96 + ((waveX * 0.15) % 96);
      ctx.beginPath();
      ctx.moveTo(fx, 690);
      ctx.quadraticCurveTo(fx + 35, 650 + Math.sin(f + t * 2) * 18, fx + 70, 690);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 3. 14k Gold & Turned Brass Dunes (#7a4a00 / #c9953b) (5.4..10.6s)
  if (pGold > 0.01) {
    ctx.save();
    ctx.globalAlpha = pGold;
    const duneShift = (t - 7.3) * 175;

    ctx.fillStyle = "#c9953b";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) {
      const y = 505 + Math.sin((x + duneShift * 0.4) * 0.0046) * 86;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#7a4a00";
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 20) {
      const y = 635 + Math.cos((x + duneShift * 0.7) * 0.005) * 64;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();

    // Subtle engraved 14k nib filigree arcs
    ctx.strokeStyle = "rgba(236, 224, 216, 0.28)";
    ctx.lineWidth = 2.5;
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      ctx.ellipse(980 + duneShift * 0.2, 680, 140 + k * 42, 46 + k * 14, -0.18, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 4. Crimson Ink Ribbon + Gliding Ink Drop / Wax Seal Sphere (0..11.6s)
  const ribbonAlpha = 1 - seg(t, 10.9, 12.6);
  if (ribbonAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = ribbonAlpha;
    const progress = clamp(t / 10.8, 0, 1);
    const orbX = 250 + progress * 1080;
    const orbY = 580 - Math.sin(progress * Math.PI * 2.15) * 140 + (pPullback > 0 ? pPullback * 40 : 0);

    // Continuous crimson calligraphic ink trail behind the sphere
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const u = (i / steps) * progress;
      const px = 250 + u * 1080;
      const py = 580 - Math.sin(u * Math.PI * 2.15) * 140 + (u > 0.7 ? (u - 0.7) * 110 : 0);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Rolling crimson wax-seal / ink drop sphere
    const radius = 56 - pPullback * 16;
    ctx.save();
    ctx.translate(orbX, orbY);
    ctx.rotate(t * 1.45);
    ctx.fillStyle = "#c8101a";
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(20, radius), 0, Math.PI * 2);
    ctx.fill();

    // Engraved dark-red curved ink grooves inside sphere
    ctx.strokeStyle = "#7d070d";
    ctx.lineWidth = 3.2;
    for (let j = -2; j <= 2; j++) {
      ctx.beginPath();
      ctx.arc(j * 9, 0, Math.max(12, radius * 0.72), -Math.PI * 0.42, Math.PI * 0.42);
      ctx.stroke();
    }
    // Specular ink gloss highlight
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.beginPath();
    ctx.ellipse(-radius * 0.3, -radius * 0.3, radius * 0.24, radius * 0.14, -0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  // 5. Pull-back Close-up of Two-Tone Gold Nib & Slit ("Espera.", 8.2..12.2s)
  const nibAlpha = pPullback * (1 - seg(t, 11.4, 13.0));
  if (nibAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = nibAlpha;
    ctx.translate(W * 0.44, H * 0.54);
    const scale = 1.25 - pPullback * 0.35;
    ctx.scale(scale, scale);

    // Fountain pen grip section
    ctx.fillStyle = "#141110";
    ctx.beginPath();
    ctx.roundRect(-360, -56, 220, 112, 18);
    ctx.fill();
    ctx.fillStyle = "#c9953b";
    ctx.fillRect(-152, -58, 16, 116);

    // Two-tone 14k gold nib silhouette
    ctx.fillStyle = "#d9a441";
    ctx.beginPath();
    ctx.moveTo(-136, -46);
    ctx.quadraticCurveTo(40, -64, 210, 0);
    ctx.quadraticCurveTo(40, 64, -136, 46);
    ctx.closePath();
    ctx.fill();

    // Rhodium inner mask
    ctx.fillStyle = "#ece4dd";
    ctx.beginPath();
    ctx.moveTo(-110, -24);
    ctx.quadraticCurveTo(25, -34, 150, 0);
    ctx.quadraticCurveTo(25, 34, -110, 24);
    ctx.closePath();
    ctx.fill();

    // Breather hole & tine slit
    ctx.fillStyle = "#100d0c";
    ctx.beginPath();
    ctx.arc(32, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#100d0c";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(42, 0);
    ctx.lineTo(208, 0);
    ctx.stroke();
    ctx.restore();
  }

  // 6. Final Full Writing Desk Reveal ("Un solo trazo.", 11.1..15.0s)
  if (pDesk > 0.01) {
    ctx.save();
    ctx.globalAlpha = pDesk;
    const rise = (1 - easeOutCubic(pDesk)) * 120;
    ctx.translate(0, rise);

    // Open cream Smyth-sewn notebook lying flat at 180 degrees
    ctx.fillStyle = "#1b1614";
    ctx.beginPath();
    ctx.roundRect(350, 310, 900, 465, 22);
    ctx.fill();

    // Left & right ivory pages
    ctx.fillStyle = "#f7efe8";
    ctx.beginPath();
    ctx.roundRect(374, 330, 422, 425, 10);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(804, 330, 422, 425, 10);
    ctx.fill();

    // Center spine crease shadow
    const crease = ctx.createLinearGradient(784, 0, 816, 0);
    crease.addColorStop(0, "rgba(16,13,12,0)");
    crease.addColorStop(0.5, "rgba(16,13,12,0.18)");
    crease.addColorStop(1, "rgba(16,13,12,0)");
    ctx.fillStyle = crease;
    ctx.fillRect(784, 330, 32, 425);

    // Subtle ruled writing bands on left page
    ctx.strokeStyle = "rgba(16, 13, 12, 0.11)";
    ctx.lineWidth = 1.5;
    for (let r = 0; r < 11; r++) {
      const y = 385 + r * 30;
      ctx.beginPath();
      ctx.moveTo(410, y);
      ctx.lineTo(758, y);
      ctx.stroke();
    }

    // Stacked hills + cobalt sea + gold dunes miniature calligraphic emblem across open pages
    ctx.fillStyle = "#0a2a9c";
    ctx.beginPath();
    ctx.roundRect(430, 455, 290, 26, 13);
    ctx.fill();
    ctx.fillStyle = "#c9953b";
    ctx.beginPath();
    ctx.roundRect(430, 495, 250, 22, 11);
    ctx.fill();

    // Unbroken crimson ink signature flourish connecting both pages
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(430, 610);
    ctx.bezierCurveTo(540, 500, 660, 690, 800, 565);
    ctx.bezierCurveTo(920, 460, 1020, 650, 1145, 535);
    ctx.stroke();

    // Resting flagship black & gold fountain pen diagonally on right page
    ctx.save();
    ctx.translate(970, 575);
    ctx.rotate(-0.46);
    ctx.fillStyle = "#100d0c";
    ctx.beginPath();
    ctx.roundRect(-210, -22, 340, 44, 22);
    ctx.fill();
    ctx.fillStyle = "#c9953b";
    ctx.fillRect(58, -23, 12, 46);
    ctx.fillRect(-155, -23, 8, 46);
    // Gold nib tip
    ctx.fillStyle = "#d9a441";
    ctx.beginPath();
    ctx.moveTo(130, -14);
    ctx.quadraticCurveTo(175, -16, 212, 0);
    ctx.quadraticCurveTo(175, 16, 130, 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Crystal inkwell bottle top-right of desk
    ctx.fillStyle = "rgba(10, 42, 156, 0.9)";
    ctx.beginPath();
    ctx.roundRect(1285, 450, 118, 122, 20);
    ctx.fill();
    ctx.strokeStyle = "#100d0c";
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = "#100d0c";
    ctx.beginPath();
    ctx.roundRect(1312, 405, 64, 48, 8);
    ctx.fill();

    // Crimson wax seal resting bottom-left of page
    ctx.fillStyle = "#c8101a";
    ctx.beginPath();
    ctx.arc(465, 680, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#7d070d";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(465, 680, 21, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }
}

export default function RavelPenScrollFilm() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const discRef = useRef<HTMLDivElement | null>(null);

  const s0Ref = useRef<HTMLDivElement | null>(null);
  const s1Ref = useRef<HTMLDivElement | null>(null);
  const s2Ref = useRef<HTMLDivElement | null>(null);
  const s3Ref = useRef<HTMLDivElement | null>(null);
  const s4Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const virtualCanvas = document.createElement("canvas");
    virtualCanvas.width = 1600;
    virtualCanvas.height = 900;
    const vCtx = virtualCanvas.getContext("2d");
    if (!vCtx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stageHeight = window.innerHeight || 1;
    let cssW = window.innerWidth || 1;
    let cssH = window.innerHeight || 1;
    let isMobile = cssW <= 760 || (cssH > cssW && cssW <= 900);
    let railTravel = 200;

    let s = 0;
    let lastDrawnS = -1;
    let lastTime = performance.now();
    let rafId = 0;

    const overlays: {
      el: HTMLDivElement | null;
      timings: [number, number, number, number];
      fadeBtn?: boolean;
    }[] = [
      { el: s0Ref.current, timings: [-1, -0.5, 0.3, 0.55] },
      { el: s1Ref.current, timings: [1.4, 1.65, 2.05, 2.25] },
      { el: s2Ref.current, timings: [2.85, 3.1, 3.55, 3.75] },
      { el: s3Ref.current, timings: [4.2, 4.32, 4.55, 4.68] },
      { el: s4Ref.current, timings: [5.15, 5.5, 9, 10], fadeBtn: true },
    ];

    function layout() {
      if (!canvas) return;
      cssW = window.innerWidth || 1;
      cssH = window.innerHeight || 1;
      stageHeight = Math.max(1, cssH);
      isMobile = cssW <= 760 || (cssH > cssW && cssW <= 900);

      const dpr = isMobile
        ? Math.min(window.devicePixelRatio || 1, 2)
        : Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.max(1, Math.round(cssW * dpr));
      canvas.height = Math.max(1, Math.round(cssH * dpr));

      if (railRef.current) {
        railTravel = Math.max(0, railRef.current.clientHeight - 22);
      }
      lastDrawnS = -1;
    }

    function drawFrame(currentS: number) {
      if (!canvas || !ctx || !vCtx) return;

      let t: number;
      if (reducedMotion) {
        if (currentS < 0.9) t = 0;
        else if (currentS < 2.5) t = 5.0;
        else if (currentS < 4.0) t = 7.6;
        else if (currentS < 5.0) t = 11.0;
        else t = 15.0;
      } else {
        t = evalFilmTime(clamp(currentS, 0, 6));
      }

      renderPenSceneToVirtual(vCtx, t);

      const cw = canvas.width;
      const ch = canvas.height;
      const frameIdx = clamp(Math.round(t * 24), 0, 360);

      if (isMobile) {
        const sky = getSkyColor(frameIdx);
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, cw, ch);

        const zoom = evalZoom(t);
        const pan = evalPan(t);
        const drawW = cw / zoom;
        const drawH = drawW * (9 / 16);
        const x = clamp(cw / 2 - pan * drawW, cw - drawW, 0);
        const y = ch - drawH;

        ctx.drawImage(virtualCanvas, 0, 0, 1600, 900, x, y, drawW, drawH);

        const gradH = drawH * 0.13;
        const grad = ctx.createLinearGradient(0, y, 0, y + gradH);
        grad.addColorStop(0, sky);
        grad.addColorStop(1, `${sky}00`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, Math.max(0, y - 2), cw, gradH + 4);
      } else {
        const scale = Math.max(cw / 1600, ch / 900);
        const drawW = 1600 * scale;
        const drawH = 900 * scale;
        const dx = (cw - drawW) / 2;
        const dy = (ch - drawH) / 2;
        ctx.drawImage(virtualCanvas, 0, 0, 1600, 900, dx, dy, drawW, drawH);
      }
    }

    function updateOverlays(currentS: number) {
      for (const item of overlays) {
        const el = item.el;
        if (!el) continue;
        const [inFrom, inTo, outFrom, outTo] = item.timings;
        const visible = currentS >= inFrom && currentS <= outTo;
        el.style.visibility = visible ? "visible" : "hidden";
        if (!visible) continue;

        const lines = el.querySelectorAll<HTMLElement>(".ln > span");
        const inSpan = Math.max(0.001, inTo - inFrom);
        lines.forEach((span, idx) => {
          const gap = inSpan * 0.18 * idx;
          const a = easeOutCubic(seg(currentS, inFrom + gap, inTo + gap));
          const b = seg(currentS, outFrom, outTo);
          const pct = (1 - a - b * b) * 112;
          span.style.transform = `translateY(${pct.toFixed(2)}%)`;
        });

        if (item.fadeBtn) {
          const btn = el.querySelector<HTMLElement>("[data-fade-btn]");
          if (btn) {
            const a = easeOutCubic(seg(currentS, inFrom, inTo));
            const b = seg(currentS, outFrom, outTo);
            btn.style.opacity = `${(a * (1 - b)).toFixed(3)}`;
          }
        }
      }
    }

    function updateRailAndNav(currentS: number) {
      const p = clamp(currentS / 6, 0, 1);
      if (discRef.current) {
        discRef.current.style.transform = `translateY(${(p * railTravel).toFixed(1)}px) rotate(${(p * 900).toFixed(1)}deg)`;
      }
      if (railRef.current) {
        railRef.current.style.opacity = currentS > 6.3 ? "0" : "1";
      }
      window.dispatchEvent(new CustomEvent("mipluma-film-scroll", { detail: { s: currentS } }));
    }

    function tick(now: number) {
      const dt = Math.min(0.1, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const goal = window.scrollY / stageHeight;
      if (reducedMotion) {
        s = goal;
      } else {
        const diff = goal - s;
        if (Math.abs(diff) < 0.0003) {
          s = goal;
        } else {
          s += diff * (1 - Math.exp(-dt / 0.1));
        }
      }

      if (Math.abs(s - lastDrawnS) > 0.0001) {
        if (s <= 7.1) {
          drawFrame(s);
          updateOverlays(s);
        }
        updateRailAndNav(s);
        lastDrawnS = s;
      }

      rafId = requestAnimationFrame(tick);
    }

    layout();
    s = window.scrollY / stageHeight;
    drawFrame(s);
    updateOverlays(s);
    updateRailAndNav(s);
    lastDrawnS = s;

    window.addEventListener("resize", layout, { passive: true });
    window.addEventListener("load", layout, { passive: true });
    document.fonts?.ready.then(layout).catch(() => {});
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", layout);
      window.removeEventListener("load", layout);
    };
  }, []);

  return (
    <>
      {/* Fixed Right-Edge Progress Rail with Rotating Crimson Ink Seal */}
      <div className="ravel-rail" ref={railRef} aria-hidden="true">
        <div className="ravel-rail-line" />
        <div className="ravel-rail-disc" ref={discRef}>
          <svg viewBox="0 0 24 24" width="22" height="22">
            <circle cx="12" cy="12" r="10.5" fill="#c8101a" />
            <path d="M5 9 C9 6, 15 6, 19 9" fill="none" stroke="#7d070d" strokeWidth="1.2" />
            <path d="M4 12 C9 9.5, 15 9.5, 20 12" fill="none" stroke="#7d070d" strokeWidth="1.2" />
            <path d="M5 15 C9 13, 15 13, 19 15" fill="none" stroke="#7d070d" strokeWidth="1.2" />
            <path d="M7 18 C10 16.5, 14 16.5, 17 18" fill="none" stroke="#7d070d" strokeWidth="1.2" />
            <path d="M9 5.5 C11 7, 13 7, 15 5.5" fill="none" stroke="#7d070d" strokeWidth="1.2" />
          </svg>
        </div>
      </div>

      <div id="top" ref={wrapRef} className="ravel-film-wrap">
        <div className="ravel-stage">
          <canvas
            id="film"
            ref={canvasRef}
            role="img"
            aria-label="Secuencia interactiva de una gota de tinta carmesí trazando colinas de papel vitela, olas de tinta cobalto y dunas de oro de 14k hasta revelar un escritorio de escritura con estilográfica y tintero"
          />

          {/* Overlay s0: Opening */}
          <div ref={s0Ref} className="ravel-say">
            <div
              className="ravel-say-s0"
              style={{ position: "absolute", left: "var(--pad)", top: "14%" }}
            >
              <h1
                className="ravel-h"
                style={{ fontSize: "clamp(48px, 7.2vw, 132px)" }}
              >
                <span className="ln">
                  <span>Todo nace de</span>
                </span>
                <span className="ln">
                  <span>un solo trazo.</span>
                </span>
              </h1>
              <p className="sub" style={{ marginTop: "0.9em", maxWidth: "24em" }}>
                <span className="ln">
                  <span>Plumas estilográficas, caligrafía y compatibilidad exacta.</span>
                </span>
              </p>
            </div>
          </div>

          {/* Overlay s1: Cobalt Ink Beat */}
          <div ref={s1Ref} className="ravel-say">
            <div
              className="ravel-say-s1"
              style={{ position: "absolute", left: "45%", top: "34%" }}
            >
              <h2 className="big" style={{ color: "var(--cobalt)" }}>
                <span className="ln">
                  <span>Cobalto.</span>
                </span>
              </h2>
              <p className="sub">
                <span className="ln">
                  <span>Flujo húmedo que nunca falla al arrancar.</span>
                </span>
              </p>
              <div className="ln">
                <span>
                  <a href="#analisis-visuales" className="more">
                    Ver estilográficas estrella
                  </a>
                </span>
              </div>
            </div>
          </div>

          {/* Overlay s2: 14k Gold Beat */}
          <div ref={s2Ref} className="ravel-say">
            <div
              className="ravel-say-s2"
              style={{ position: "absolute", left: "var(--pad)", top: "13%" }}
            >
              <h2 className="big" style={{ color: "var(--ochre)" }}>
                <span className="ln">
                  <span>Oro 14k.</span>
                </span>
              </h2>
              <p className="sub">
                <span className="ln">
                  <span>Equilibrio, precisión y carácter para toda la vida.</span>
                </span>
              </p>
            </div>
          </div>

          {/* Overlay s3: Wait Beat */}
          <div ref={s3Ref} className="ravel-say">
            <div
              className="ravel-say-s3"
              style={{
                position: "absolute",
                left: "62%",
                top: "60%",
                color: "#ffffff",
                fontWeight: 900,
                letterSpacing: "-0.055em",
                lineHeight: 0.88,
                fontSize: "clamp(34px, 4.6vw, 84px)",
                textShadow: "0 6px 26px rgba(16,13,12,0.45)",
              }}
            >
              <span className="ln">
                <span>Espera.</span>
              </span>
            </div>
          </div>

          {/* Overlay s4: Full Writing Desk Reveal */}
          <div ref={s4Ref} className="ravel-say">
            <h2
              className="ravel-h ravel-say-s4-h2"
              style={{
                position: "absolute",
                left: "var(--pad)",
                right: "calc(var(--pad) + 36px)",
                top: "11%",
                fontSize: "clamp(54px, 11vw, 200px)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <span className="ln">
                <span>Un solo</span>
              </span>
              <span className="ln">
                <span>trazo.</span>
              </span>
            </h2>

            <p
              className="sub ravel-say-s4-sub"
              style={{
                position: "absolute",
                left: "var(--pad)",
                bottom: "36px",
                maxWidth: "15em",
                margin: 0,
              }}
            >
              <span className="ln">
                <span>Tu pluma, tu tinta y su recambio exacto, sin errores.</span>
              </span>
            </p>

            <div
              className="ravel-say-s4-btn"
              data-fade-btn=""
              style={{
                position: "absolute",
                right: "calc(var(--pad) + 36px)",
                bottom: "32px",
              }}
            >
              <a href="#compatibilidad" className="btn">
                Buscar compatibilidad
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

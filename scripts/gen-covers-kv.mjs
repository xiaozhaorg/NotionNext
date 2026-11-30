import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { createElement as e } from "react";
import satori from "satori";
import sharp from "sharp";
import { SITE_TITLE } from "./site-meta.mjs";

const ROOT = process.cwd();
const FONTDIR = path.join(process.env.SystemRoot || "C:/Windows", "Fonts");
const BOLD = path.join(FONTDIR, "Noto Sans SC Bold (TrueType).otf");
// 900 字重字体不入库：固定放仓库外，可用环境变量 / CLI 参数覆盖
const BLACK_DEFAULT = "F:/AppData/Temp/covers-sample/fonts/NotoSansSC-Black.otf";
const ARGS = process.argv.slice(2);
const FONT_ARG = (ARGS.find((a) => a.startsWith("--font=")) || "").split("=")[1];
const BLACK = FONT_ARG || process.env.COVER_FONT_BLACK || BLACK_DEFAULT;

const SRC = path.join(ROOT, "src", "content");
const OUT = process.env.COVER_OUT ? path.resolve(process.env.COVER_OUT) : path.join(ROOT, "public", "images");
const REPORT = process.env.COVER_REPORT || "F:/AppData/Temp/covers-sample/cover-report.json";
fs.mkdirSync(OUT, { recursive: true });

const SITE_NAME = SITE_TITLE;
const YELLOW = "#ffd23f";
const CYAN = "#35e0f0";
const BASE = "#030917";

// AI 提炼的大小标题：{ [outSlug]: { headline, subhead } }
let TEXT = {};
try { TEXT = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts", "_covers-text.json"), "utf8")); } catch {}

const hasBlack = fs.existsSync(BLACK);
const fontBold = fs.readFileSync(BOLD);
const fontBlack = hasBlack ? fs.readFileSync(BLACK) : null;
const WEIGHT = hasBlack ? 900 : 700;
const FONT_FILES = hasBlack ? [BOLD, BLACK] : [BOLD];
const FONTS = hasBlack
  ? [{ name: "Noto Sans SC", data: fontBold, weight: 700, style: "normal" }, { name: "Noto Sans SC", data: fontBlack, weight: 900, style: "normal" }]
  : [{ name: "Noto Sans SC", data: fontBold, weight: 700, style: "normal" }];

const ACCENT = {
  code: "#3b82f6", server: "#10b981", cloud: "#0ea5e9", ai: "#a855f7",
  security: "#f43f5e", image: "#f59e0b", default: "#6366f1",
};
function kindOf(cat, tags) {
  const s = (cat + " " + tags.join(" ")).toLowerCase();
  if (/cloudflare|cdn|云|cloud|边缘|dns|pages|workers|vercel/.test(s)) return "cloud";
  if (/ai|gpt|claude|gemini|大模型|机器|神经|智能|llm|agi|deepseek|kimi|agent|代理/.test(s)) return "ai";
  if (/自托管|self|host|服务器|server|nas|部署|deploy|docker|k8s|运维|r2|tunnel/.test(s)) return "server";
  if (/安全|锁|隐私|密码|security|privacy|vpn|防护|盾|backup|邮箱|email/.test(s)) return "security";
  if (/图|image|设计|design|视频|video|摄影|photo|媒/.test(s)) return "image";
  if (/开发|工具|code|编程|ide|编辑器|框架|前端|后端|教程|tutorial|程序|cursor|vscode|trae|rust|go\b/.test(s)) return "code";
  return "default";
}

function parseFrontmatter(file) {
  const raw = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const block = raw.split("---")[1] ?? "";
  const get = (k) => {
    const m = new RegExp(`^${k}:\\s*["']?([^"'\\n]+)`, "m").exec(block);
    return m ? m[1].trim().replace(/^["']|["']$/g, "") : "";
  };
  let tags = [];
  const tb = /^tags:\n((?:[ \t]*-[ \t]*.+\n?)+)/m.exec(block);
  if (tb) tags = tb[1].split("\n").filter(Boolean).map((l) => l.replace(/^\s*-\s*/, "").trim()).filter(Boolean);
  else {
    const tf = /^tags:\s*\[([^\]]*)\]/m.exec(block);
    if (tf) tags = tf[1].split(",").map((s) => s.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
  }
  return { title: get("title"), category: get("category"), tags };
}

/* ---------- 精确字宽（直接读入字体的字距）+ 断行 ---------- */
// 字宽直接取字体真实字距（opentype.js 是 satori 自带的传递依赖，未新增依赖）
let measureFont = null, UPM = 1000;
try {
  const opentype = createRequire(import.meta.url)("@shuding/opentype.js");
  const buf = fs.readFileSync(hasBlack ? BLACK : BOLD);
  measureFont = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
  UPM = measureFont.unitsPerEm;
} catch { measureFont = null; }
const ADV = new Map();
const FALLBACK_W = (ch) => (/[\u2e80-\u9fff\uff00-\uffef\u3000-\u303f]/.test(ch) ? 1 : ch === " " ? 0.3 : /[A-Z]/.test(ch) ? 0.68 : /[a-z]/.test(ch) ? 0.55 : /[0-9]/.test(ch) ? 0.6 : 0.4);
function emOf(s) {
  let adv = 0;
  for (const ch of s) {
    let a = ADV.get(ch);
    if (a === undefined) {
      a = measureFont ? (measureFont.charToGlyph(ch).advanceWidth || UPM * 0.5) / UPM : FALLBACK_W(ch);
      ADV.set(ch, a);
    }
    adv += a;
  }
  return adv;
}
function measure(s, size) { return emOf(s) * size * 1.02; } // 2% 安全余量，避免贴着站徽

/** 逐字切分（仅极端兜底用：单个词宽于整行时才允许拆字） */
function tokenizeChars(text) {
  const tokens = [];
  let buf = "";
  for (const ch of text) {
    if (/[A-Za-z0-9+.#/–-]/.test(ch)) buf += ch;
    else {
      if (buf) { tokens.push(buf); buf = ""; }
      tokens.push(ch === " " ? " " : ch);
    }
  }
  if (buf) tokens.push(buf);
  return tokens;
}

// 断行单位按 ICU 分词（Node 自带 Intl.Segmenter，中文词典切分，不新增依赖）：
// 拉丁词、数字、中文词各自成块，只在词与词之间换行，避免「Ollama 本 / 地跑大模型」这类拆词。
const SEG = typeof Intl !== "undefined" && Intl.Segmenter ? new Intl.Segmenter("zh", { granularity: "word" }) : null;
const PUNCT_ONLY = /^[，,、；;：:｜|。！？!?]+$/;

function tokenize(text) {
  if (!SEG) return tokenizeChars(text);
  const tokens = [];
  const attach = (s) => {
    // 标点粘到前一个词（跳过空格），避免行首出现标点
    if (tokens.length && tokens[tokens.length - 1] === " " && tokens.length >= 2) {
      tokens[tokens.length - 2] += s;
      tokens.pop();
    } else if (tokens.length) tokens[tokens.length - 1] += s;
    else tokens.push(s);
  };
  for (const part of SEG.segment(text)) {
    const s = part.segment;
    if (!s) continue;
    if (/^\s+$/.test(s)) { tokens.push(" "); continue; }
    if (PUNCT_ONLY.test(s)) { attach(s); continue; }
    // 「.COM」这类前导点：并入后面的拉丁词，保留点号
    if (tokens.length && tokens[tokens.length - 1] === ".") { tokens[tokens.length - 1] += s; continue; }
    tokens.push(s);
  }
  return tokens;
}

function partition(tokens, avail, size, N) {
  const n = tokens.length;
  const w = (i, j) => measure(tokens.slice(i, j).join("").trim(), size);
  const cost = [], prev = [];
  for (let k = 0; k <= N; k++) { cost.push(new Array(n + 1).fill(Infinity)); prev.push(new Array(n + 1).fill(-1)); }
  cost[0][0] = 0;
  for (let k = 1; k <= N; k++) {
    for (let j = 1; j <= n; j++) {
      for (let i = k - 1; i < j; i++) {
        if (cost[k - 1][i] === Infinity) continue;
        const width = w(i, j);
        if (width > avail) continue;
        const c = cost[k - 1][i] + width * width;
        if (c < cost[k][j]) { cost[k][j] = c; prev[k][j] = i; }
      }
    }
  }
  if (cost[N][n] === Infinity) return null;
  const lines = [];
  let j = n;
  for (let k = N; k > 0; k--) { const i = prev[k][j]; lines.unshift(tokens.slice(i, j).join("").trim()); j = i; }
  return lines;
}

// 行首只去中文标点与逗号/感叹号，保留 ASCII 句点（如 「.COM 域名」）
function stripEdge(l) { return l.replace(/^[，。、；：）】」』｜|,!?]+/, "").replace(/[｜|]+$/, ""); }

function scanFit(tokens, avail, maxSize, minSize, N) {
  for (let size = maxSize; size >= minSize; size--) {
    const lines = partition(tokens, avail, size, N)?.map(stripEdge);
    if (!lines) continue;
    const widths = lines.map((l) => measure(l, size));
    if (!widths.every((w) => w <= avail)) continue;
    if (N > 1 && widths.at(-1) < avail * 0.3) continue;
    return { size, lines, N };
  }
  return null;
}

function fitOne(text, avail, maxSize, minSize) {
  const size = Math.min(maxSize, Math.floor(avail / measure(text, 1)));
  return size >= minSize ? { size, lines: [text], N: 1 } : null;
}

/** 多个候选取字号最大者；行数更多但涨幅不足 25% 时保留行数少的 */
function pickBest(cands) {
  let best = null;
  for (const c of cands) {
    if (!c) continue;
    if (!best) { best = c; continue; }
    if (c.size > best.size && (c.N <= best.N || c.size >= best.size * 1.25)) best = c;
    else if (c.size === best.size && c.N < best.N) best = c;
  }
  return best;
}

/**
 * 字号分档（上限，再按可用宽度自适应收缩）：
 * 短标题给足气势，长标题保可读；任意长度最多 3 行。
 */
function tierMax(units, hero) {
  const t = units <= 10 ? 96 : units <= 16 ? 90 : units <= 24 ? 80 : units <= 34 ? 70 : units <= 46 ? 60 : units <= 60 ? 54 : 46;
  return hero ? t : Math.round(t * 0.65);
}

function bestFit(text, avail, maxSize, minSize, maxLines = 3) {
  // 1) 按中文标点断句，避免把词劈开
  const phrases = text.split(/([，,：:；;｜|、])/).reduce((arr, s) => {
    if (!s) return arr;
    if (/^[，,：:；;｜|、]$/.test(s) && arr.length) arr[arr.length - 1] += s;
    else arr.push(s);
    return arr;
  }, []).map((s) => s.trim()).filter(Boolean).map((p) => p.replace(/[｜|]+$/, ""));

  let phrase = null;
  if (phrases.length >= 2 && phrases.length <= maxLines) {
    for (let size = maxSize; size >= minSize; size--) {
      const ws = phrases.map((p) => measure(p, size));
      const wide = Math.max(...ws);
      if (ws.every((w) => w <= avail) && ws.every((w) => w >= avail * 0.18 && w >= wide * 0.38)) {
        phrase = { size, lines: phrases, N: phrases.length };
        break;
      }
    }
  }

  // 2) 单行 / 多行候选：取字号最大者（行数多但提升不足 25% 时不换）
  const tokens = tokenize(text);
  const cands = [fitOne(text, avail, maxSize, minSize)];
  for (let n = 2; n <= maxLines; n++) cands.push(scanFit(tokens, avail, maxSize, minSize, n));
  const dp = pickBest(cands);
  // 标点断句只有在字号不明显吃亏时才采用（保住自然断句）
  if (phrase && (!dp || phrase.size >= dp.size * 0.78)) return phrase;
  if (dp) return dp;
  // 兜底：继续缩小直到能塞进 maxLines 行（极端长标题）
  for (let size = minSize - 1; size >= 10; size--) {
    const lines = partition(tokens, avail, size, maxLines);
    if (lines) return { size, lines: lines.map(stripEdge), N: maxLines };
  }
  // 最后兜底：单个词比整行还宽时，才退回逐字切分（正常 headline 不会走到这里）
  const chars = tokenizeChars(text);
  for (let size = minSize - 1; size >= 10; size--) {
    const lines = partition(chars, avail, size, maxLines);
    if (lines) return { size, lines: lines.map(stripEdge), N: maxLines, splitWord: true };
  }
  return { size: 10, lines: partition(chars, avail, 10, maxLines) || [text], N: maxLines, overflow: true };
}

/* ---------- 关键词跳色 ---------- */
const KW = /(免费|开源|部署|教程|指南|实测|评测|对比|完全|一键|专属|搭建|必看|零成本|本地|自托管)/;
function colorize(line, state) {
  const segs = [];
  let rest = line;
  const push = (t, c) => { if (t) segs.push({ t, c }); };
  if (!state.kwUsed) {
    const m = KW.exec(rest);
    if (m) { push(rest.slice(0, m.index), "#ffffff"); push(m[0], YELLOW); state.kwUsed = true; rest = rest.slice(m.index + m[0].length); }
  }
  if (rest && !state.latinUsed) {
    const m = /[A-Za-z][A-Za-z0-9+.#:/-]*/.exec(rest);
    if (m) {
      push(rest.slice(0, m.index), "#ffffff");
      let word = m[0];
      let after = rest.slice(m.index + word.length);
      // 相邻两个拉丁词之间的空格并入前一个 span，避免 satori 吞掉边界空格
      const sp = /^ +/.exec(after);
      if (sp && /^[A-Za-z]/.test(after.slice(sp[0].length))) { word += "\u00A0".repeat(sp[0].length); after = after.slice(sp[0].length); }
      push(word, CYAN); state.latinUsed = true; rest = after;
    }
  }
  if (rest && !state.numUsed) {
    const m = /[0-9]+[+A-Za-z%]*/.exec(rest);
    if (m) { push(rest.slice(0, m.index), "#ffffff"); push(m[0], YELLOW); state.numUsed = true; rest = rest.slice(m.index + m[0].length); }
  }
  push(rest, "#ffffff");
  return segs.length ? segs : [{ t: line, c: "#ffffff" }];
}

/* ---------- 背景与站徽 ---------- */
function glow(size, color, a, top, left) {
  return e("div", { style: { position: "absolute", top, left, width: size, height: size, borderRadius: 999, background: `radial-gradient(circle, ${color} 0%, transparent 68%)`, opacity: a } });
}
function grid(W, H) {
  const out = [];
  const step = Math.round(W / 26);
  for (let x = 0; x < W; x += step) out.push(e("div", { style: { position: "absolute", left: Math.round(x), top: 0, width: 1, height: H, background: "rgba(88,166,255,0.06)" } }));
  for (let y = 0; y < H; y += step) out.push(e("div", { style: { position: "absolute", left: 0, top: y, width: W, height: 1, background: "rgba(88,166,255,0.05)" } }));
  [[0.12, 0.22], [0.26, 0.78], [0.74, 0.16], [0.88, 0.62], [0.6, 0.88]].forEach(([x, y]) => {
    out.push(e("div", { style: { position: "absolute", left: Math.round(W * x), top: Math.round(H * y), width: 4, height: 4, borderRadius: 999, background: "rgba(53,224,240,0.35)" } }));
  });
  return out;
}
function emblem(kind, accent, s) {
  const ring = (d, w, op) => e("div", { style: { position: "absolute", left: (s - d) / 2, top: (s - d) / 2, width: d, height: d, borderRadius: 999, border: `${w}px solid ${accent}`, opacity: op } });
  const base = { position: "relative", width: s, height: s, opacity: 0.9 };
  if (kind === "ai" || kind === "default") {
    return e("div", { style: base },
      ring(s * 0.86, 3, 0.75), ring(s * 0.6, 2, 0.5),
      e("div", { style: { position: "absolute", left: s * 0.42, top: s * 0.42, width: s * 0.16, height: s * 0.16, borderRadius: 999, border: `3px solid ${accent}`, opacity: 0.9 } }),
      e("div", { style: { position: "absolute", left: s * 0.15, top: s * 0.15, width: s * 0.05, height: s * 0.05, borderRadius: 999, background: "#fff" } }),
      e("div", { style: { position: "absolute", left: s * 0.79, top: s * 0.4, width: s * 0.04, height: s * 0.04, borderRadius: 999, background: YELLOW } }));
  }
  if (kind === "cloud") {
    return e("div", { style: base }, ring(s * 0.8, 3, 0.6),
      e("div", { style: { position: "absolute", left: s * 0.32, top: s * 0.32, width: s * 0.36, height: s * 0.36, borderRadius: 999, background: "rgba(255,255,255,0.85)" } }),
      e("div", { style: { position: "absolute", left: s * 0.2, top: s * 0.2, width: s * 0.23, height: s * 0.23, borderRadius: 999, background: "rgba(191,233,255,0.7)" } }),
      e("div", { style: { position: "absolute", left: s * 0.6, top: s * 0.6, width: s * 0.19, height: s * 0.19, borderRadius: 999, background: `${accent}88` } }));
  }
  if (kind === "server") {
    const bar = (t) => e("div", { style: { position: "absolute", left: s * 0.1, top: s * t, width: s * 0.8, height: s * 0.13, borderRadius: 10, background: "rgba(255,255,255,0.06)", border: `2px solid ${accent}`, display: "flex", alignItems: "center", padding: "0 12px", gap: 10 } },
      e("div", { style: { width: 12, height: 12, borderRadius: 999, background: accent } }),
      e("div", { style: { flex: "1 1 auto", height: 8, borderRadius: 4, background: "rgba(255,255,255,0.28)" } }));
    return e("div", { style: base }, ring(s * 0.9, 2, 0.4), bar(0.37), bar(0.55), bar(0.73));
  }
  if (kind === "security") {
    return e("div", { style: base }, ring(s * 0.84, 3, 0.6),
      e("div", { style: { position: "absolute", left: s * 0.37, top: s * 0.24, width: s * 0.27, height: s * 0.27, borderRadius: 999, border: `${Math.round(s * 0.05)}px solid ${accent}` } }),
      e("div", { style: { position: "absolute", left: s * 0.45, top: s * 0.47, width: s * 0.1, height: s * 0.1, borderRadius: 999, background: "rgba(255,255,255,0.9)" } }));
  }
  if (kind === "code") {
    return e("div", { style: base }, ring(s * 0.9, 2, 0.4),
      e("div", { style: { position: "absolute", left: s * 0.13, top: s * 0.27, width: s * 0.74, height: s * 0.5, borderRadius: 16, background: "#0b1020", border: `2px solid ${accent}`, display: "flex", flexDirection: "column", padding: "16px 18px", gap: 12 } },
        e("div", { style: { display: "flex", gap: 8 } },
          e("div", { style: { width: 12, height: 12, borderRadius: 999, background: "#ff5f57" } }),
          e("div", { style: { width: 12, height: 12, borderRadius: 999, background: "#febc2e" } }),
          e("div", { style: { width: 12, height: 12, borderRadius: 999, background: "#28c840" } })),
        e("div", { style: { marginTop: 6, height: 9, width: "80%", borderRadius: 5, background: `${accent}b3` } }),
        e("div", { style: { height: 9, width: "92%", borderRadius: 5, background: "rgba(255,255,255,0.28)" } }),
        e("div", { style: { height: 9, width: "70%", borderRadius: 5, background: "rgba(255,255,255,0.22)" } })));
  }
  if (kind === "image") {
    return e("div", { style: base }, ring(s * 0.84, 3, 0.6),
      e("div", { style: { position: "absolute", left: s * 0.27, top: s * 0.3, width: s * 0.46, height: s * 0.37, borderRadius: 16, border: `3px solid ${accent}`, background: "rgba(255,255,255,0.05)" } }),
      e("div", { style: { position: "absolute", left: s * 0.6, top: s * 0.2, width: s * 0.17, height: s * 0.17, borderRadius: 999, background: YELLOW } }));
  }
  return e("div", { style: base }, ring(s * 0.8, 3, 0.6));
}

/* ---------- 标签：按可用宽度降字号，再缩写，绝不省略号截断 ---------- */
function abbreviate(t) {
  if (/^[A-Za-z0-9 .#+-]+$/.test(t)) {
    const words = t.split(/\s+/).filter(Boolean);
    if (words.length > 1) {
      const acr = words.map((w) => (w.length <= 4 ? w : w[0].toUpperCase())).join(" ");
      return acr.length <= 12 ? acr : words.map((w) => w[0].toUpperCase()).join("");
    }
    return t.length <= 12 ? t : t.slice(0, 12);
  }
  return t.length <= 12 ? t : t.slice(0, 12);
}
function layoutChips(labels, areaW, baseFs, padX, dot) {
  const out = [];
  let remaining = areaW;
  labels.forEach((label, idx) => {
    const slots = labels.length - idx;
    const alloc = remaining / slots;
    let text = label, fs = baseFs;
    const width = () => measure(text, fs) + padX * 2 + (dot ? 18 : 0);
    while (width() > alloc && fs > 10) fs -= 1;
    if (width() > alloc) { text = abbreviate(text); }
    const finalW = Math.min(width(), alloc);
    remaining -= finalW + 10;
    out.push({ text, fs, w: finalW });
  });
  return out;
}

/* ---------- 版面 ---------- */
function buildCover({ title, sub, cat, tags, kind, accent, W, H, variant }) {
  const hero = variant === "hero";
  // 参考图版式：全幅居中构图 —— 顶部左侧小站徽 + 顶部居中分类 pill，
  // 中部竖排「黄色短横条 → 居中标题（最多 2 行）→ 金色副标题」，底部居中描边 chip。
  const pad = Math.round(W * 0.055);
  const textW = W - pad * 2;
  const lineH = 1.14;
  const stroke = (hasBlack ? (hero ? 2 : 1.5) : (hero ? 3 : 2.2));

  const siteFs = Math.max(12, Math.round(W * 0.022));
  const siteTop = Math.round(H * 0.045);
  const siteBot = siteTop + Math.round(siteFs * 1.35);

  const pillFs = Math.max(14, Math.round(W * 0.025));
  const pillPadX = Math.round(pillFs * 0.95);
  const pillPadY = Math.round(pillFs * 0.42);
  const pillH = Math.round(pillFs * 1.15) + pillPadY * 2;
  const pillTop = Math.round(H * 0.05);
  const pillBot = pillTop + pillH;

  const chipFs = Math.max(13, Math.round(W * 0.022));
  const chipPadX = Math.round(chipFs * 0.8);
  const chipPadY = Math.round(chipFs * 0.45);
  const chipH = Math.round(chipFs * 1.2) + chipPadY * 2;
  const chipsBottom = H - Math.round(H * 0.085);
  const chipsTop = chipsBottom - chipH;

  const gap = Math.max(24, Math.round(H * 0.055));
  const areaTop = Math.max(pillBot, siteBot) + gap;
  const areaBot = chipsTop - gap;

  // 分档字号上限 + 宽度自适应（用“视觉宽度单位”而非字符数，中英一致）
  const units = Math.round(measure(title, 1));
  const maxSize = tierMax(units, hero);
  const minSize = Math.max(14, Math.round(maxSize * 0.38));
  let t = bestFit(title, textW, maxSize, minSize, 2);

  const barW = Math.round(W * 0.062);
  const barH = hero ? 6 : 5;
  const barGap = Math.round(H * 0.035);
  const subSizeBase = Math.max(13, Math.round(W * 0.0305));
  const subGap = Math.round(W * 0.015);
  const subSize = sub ? Math.max(12, Math.min(subSizeBase, Math.floor(textW / measure(sub, 1)))) : subSizeBase;
  const blockH = (f) => barH + barGap + f.lines.length * f.size * lineH + (sub ? subGap + subSize * 1.4 : 0);

  // 纵向兜底：整块既要避开顶部 pill/站徽，也要避开底部 chip
  for (let guard = 0; guard < 20 && blockH(t) > areaBot - areaTop; guard++) {
    const next = bestFit(title, textW, t.size - 1, 10, 2);
    if (next.size < t.size) t = next; else break;
  }
  const bH = blockH(t);
  const titleTop = Math.max(areaTop, Math.round(areaTop + (areaBot - areaTop - bH) / 2));
  const blockCenter = titleTop + bH / 2;

  const overflow = t.lines.length > 2 || t.lines.some((l) => measure(l, t.size) > textW + 1) || bH > areaBot - areaTop;

  const colorState = { kwUsed: false, latinUsed: false, numUsed: false };
  const titleNodes = t.lines.map((line) => {
    const segs = colorize(line, colorState);
    return e("div", {
      style: {
        display: "flex", whiteSpace: "nowrap", fontSize: t.size, fontWeight: WEIGHT,
        lineHeight: lineH, color: "#ffffff", fontFamily: "Noto Sans SC",
        "-webkit-text-stroke": `${stroke}px #000000`,
        textShadow: "0 6px 30px rgba(0,0,0,0.55)",
      },
    }, ...segs.map((s) => e("span", { style: { color: s.c } }, s.t)));
  });

  const chipLabels = [cat, ...tags.filter((x) => x !== cat).slice(0, 2)];
  const chips = layoutChips(chipLabels, textW, chipFs, chipPadX, true);
  const chipTotalW = chips.reduce((s, c) => s + c.w, 0) + 10 * (chips.length - 1);
  const chipLeft = Math.round((W - chipTotalW) / 2);

  const empSize = Math.round(W * (hero ? 0.42 : 0.46));
  const empLeft = Math.round((W - empSize) / 2);
  const empTop = Math.round(blockCenter - empSize / 2);

  const maxLine = Math.max(...t.lines.map((l) => measure(l, t.size)));
  const metrics = {
    titleLen: title.length, font: t.size, lines: t.lines.length, maxLine: Math.round(maxLine),
    avail: textW, edgeGap: Math.round((W - maxLine) / 2),
    topGap: Math.round(titleTop - Math.max(pillBot, siteBot)),
    badgeGap: Math.round(titleTop - siteBot),
    blockH: Math.round(bH), overflow, splitWord: !!t.splitWord,
    chips: chips.map((c) => c.text), weight: WEIGHT,
  };

  return {
    metrics,
    el: e("div", {
      style: {
        display: "flex", width: W, height: H, position: "relative", overflow: "hidden",
        fontFamily: "Noto Sans SC", color: "#fff",
        background: `linear-gradient(135deg, ${BASE} 0%, #061226 58%, #040c1c 100%)`,
      },
    },
      glow(Math.round(W * 0.62), accent, 0.3, -Math.round(H * 0.38), -Math.round(W * 0.08)),
      glow(Math.round(W * 0.46), "#22d3ee", 0.15, Math.round(H * 0.5), -Math.round(W * 0.16)),
      glow(Math.round(W * 0.46), "#7c3aed", 0.22, Math.round(H * 0.16), Math.round(W * 0.42)),
      ...grid(W, H),
      e("div", { style: { position: "absolute", left: empLeft, top: empTop, width: empSize, height: empSize, opacity: 0.2, zIndex: 1 } }, emblem(kind, accent, empSize)),
      e("div", { style: { position: "absolute", left: pad, top: siteTop, display: "flex", alignItems: "center", gap: Math.round(siteFs * 0.5), opacity: 0.55 } },
        e("div", { style: { width: Math.round(siteFs * 0.42), height: Math.round(siteFs * 0.42), borderRadius: 999, background: YELLOW } }),
        e("div", { style: { fontSize: siteFs, fontWeight: 700, letterSpacing: 1 } }, SITE_NAME)),
      e("div", { style: { position: "absolute", left: 0, top: pillTop, width: W, display: "flex", justifyContent: "center" } },
        e("div", {
          style: {
            display: "flex", alignItems: "center", fontSize: pillFs, fontWeight: 700, lineHeight: 1.15,
            letterSpacing: 1, color: "#ffffff", background: accent,
            padding: `${pillPadY}px ${pillPadX}px`, borderRadius: 999,
            boxShadow: `0 8px 26px ${accent}55`,
          },
        }, cat)),
      e("div", { style: { position: "absolute", left: pad, top: titleTop, width: textW, display: "flex", flexDirection: "column", alignItems: "center" } },
        e("div", { style: { width: barW, height: barH, borderRadius: 3, background: YELLOW, marginBottom: barGap } }),
        ...titleNodes,
        sub ? e("div", {
          style: {
            marginTop: subGap, fontSize: subSize, fontWeight: 700, lineHeight: 1.4,
            color: YELLOW, maxWidth: textW, textAlign: "center",
            "-webkit-text-stroke": `${Math.max(1, stroke * 0.6)}px rgba(0,0,0,0.9)`,
            textShadow: "0 3px 18px rgba(0,0,0,0.5)",
          },
        }, sub) : null),
      e("div", { style: { position: "absolute", left: chipLeft, top: chipsTop, display: "flex", alignItems: "center", gap: 10 } },
        ...chips.map((c, i) => e("div", {
          style: {
            display: "flex", alignItems: "center", gap: Math.round(chipFs * 0.42), fontSize: c.fs, fontWeight: 700,
            padding: `${chipPadY}px ${chipPadX}px`, borderRadius: 999,
            border: `1px solid ${i === 0 ? accent : "rgba(255,255,255,0.26)"}`,
            color: "rgba(255,255,255,0.9)", background: i === 0 ? `${accent}1f` : "rgba(255,255,255,0.03)",
          },
        }, e("div", { style: { width: Math.round(chipFs * 0.38), height: Math.round(chipFs * 0.38), borderRadius: 999, background: [accent, CYAN, YELLOW][i] || CYAN } }), c.text))),
    ),
  };
}

async function render(el, W, H) {
  const svg = await satori(el, { width: W, height: H, fonts: FONTS });
  const { Resvg } = await import("@resvg/resvg-js");
  return new Resvg(svg, {
    fitTo: { mode: "width", value: W },
    font: { fontFiles: FONT_FILES, loadSystemFonts: false, defaultFontFamily: "Noto Sans SC" },
  }).render().asPng();
}

const records = [];
async function genOne(dir, slug, fm, outSlug) {
  if (!fm.title) return false;
  const kind = kindOf(fm.category, fm.tags);
  const accent = ACCENT[kind] || ACCENT.default;
  const ct = TEXT[outSlug] || {};
  // 封面标题：优先用 _covers-text.json 的精简 headline（中英一致），缺失时回退 frontmatter 原标题。
  // 仅影响生图；页面 <title>/h1/canonical/JSON-LD 仍读 frontmatter title，SEO 不受影响。
  const title = ct.headline || fm.title;
  const sub = ct.subhead || "";
  const cat = fm.category || fm.tags[0] || "技术";

  for (const [variant, W, H] of [["hero", 1200, 675], ["thumb", 640, 400]]) {
    const built = buildCover({ title, sub, cat, tags: fm.tags || [], kind, accent, W, H, variant });
    const png = await render(built.el, W, H);
    const buf = await sharp(png).webp({ quality: variant === "hero" ? 86 : 80 }).toBuffer();
    const name = `${outSlug}-${variant === "hero" ? "real" : "real-thumb"}.webp`;
    fs.writeFileSync(path.join(OUT, name), buf);
    const meta = await sharp(buf).metadata();
    const rec = { dir, slug, outSlug, variant, file: name, w: meta.width, h: meta.height, bytes: buf.length, ...built.metrics };
    records.push(rec);
    if (built.metrics.overflow || meta.width !== W || meta.height !== H) {
      console.error(`CHECK-FAIL ${name} ${meta.width}x${meta.height} font=${built.metrics.font} lines=${built.metrics.lines} max=${built.metrics.maxLine}/${built.metrics.avail}`);
    }
  }
  return true;
}

async function checkAll() {
  const fails = [];
  let expected = 0;
  for (const d of ["posts", "posts-en"]) {
    const base = path.join(SRC, d);
    if (fs.existsSync(base)) expected += fs.readdirSync(base).filter((f) => f.endsWith(".md")).length * 2;
  }
  for (const r of records) {
    const p = path.join(OUT, r.file);
    if (!fs.existsSync(p)) { fails.push(`${r.file}: missing`); continue; }
    const st = fs.statSync(p);
    if (!st.size) fails.push(`${r.file}: empty`);
    const meta = await sharp(p).metadata();
    const wantW = r.variant === "hero" ? 1200 : 640;
    const wantH = r.variant === "hero" ? 675 : 400;
    if (meta.width !== wantW || meta.height !== wantH) fails.push(`${r.file}: ${meta.width}x${meta.height} != ${wantW}x${wantH}`);
    if (r.overflow || r.splitWord || r.lines > 2 || r.maxLine > r.avail + 1 || r.edgeGap < 24) fails.push(`${r.file}: text overflow/splitWord=${!!r.splitWord}/font=${r.font}/lines=${r.lines}/max=${r.maxLine}/${r.avail}/edge=${r.edgeGap}`);
  }
  if (!ARGS.some((a) => !a.startsWith("--")) && records.length !== expected) fails.push(`generated=${records.length} expected=${expected}`);
  return fails;
}

async function main() {
  const flags = ARGS.filter((a) => a.startsWith("--"));
  const only = ARGS.find((a) => !a.startsWith("--"));
  const mode = flags.includes("--check") ? "check" : "gen";
  let made = 0, failed = [], skipped = 0;

  if (mode === "check") {
    // 只读校验：复用上次生成报告里的量测结果，逐张核对磁盘产物
    if (!fs.existsSync(REPORT)) { console.error(`缺少 ${REPORT}，先跑一次生成`); process.exit(1); }
    records.push(...JSON.parse(fs.readFileSync(REPORT, "utf8")).records);
  } else {
    for (const [dir, suffixed] of [["posts", false], ["posts-en", true]]) {
      const base = path.join(SRC, dir);
      if (!fs.existsSync(base)) continue;
      for (const f of fs.readdirSync(base)) {
        if (!f.endsWith(".md")) continue;
        const slug = f.replace(/\.md$/, "");
        if (only && slug !== only && `${slug}-en` !== only) continue;
        const outSlug = suffixed ? `${slug}-en` : slug;
        try {
          const ok = await genOne(dir, slug, parseFrontmatter(path.join(base, f)), outSlug);
          ok ? made++ : skipped++;
        } catch (err) {
          failed.push(`${dir}/${slug}`);
          console.error(`FAIL ${dir}/${slug}:`, err && err.message ? err.message : err);
        }
      }
    }
  }

  const checks = await checkAll();
  if (checks.length) failed.push(...checks);
  fs.mkdirSync(path.dirname(REPORT), { recursive: true });
  fs.writeFileSync(REPORT, JSON.stringify({ font: hasBlack ? "Black(900)" : "Bold(700)+stroke", generated: made, failed, records }, null, 2));

  const font = hasBlack ? `Black(900) ${path.basename(BLACK)}` : `Bold(700) fallback (+stroke)`;
  console.log(`covers: made=${made} skipped=${skipped} failed=${checks.length} font=${font}`);
  const worst = records.slice().sort((a, b) => b.titleLen - a.titleLen).slice(0, 6);
  for (const r of worst) console.log(`  long: ${r.file} len=${r.titleLen} font=${r.font} lines=${r.lines} ${r.maxLine}/${r.avail} edge=${r.edgeGap} split=${r.splitWord ? "YES" : "no"}`);
  if (failed.length) { console.log("FAILED:", failed.slice(0, 20).join(", ")); process.exit(1); }
}

main().catch((err) => { console.error(err); process.exit(1); });

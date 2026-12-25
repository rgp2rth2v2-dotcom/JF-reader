// JoeyFlip Reader View helper (runs on Vercel, not on GitHub Pages).
// GET /api/read?url=<article url>
// Fetches one article JoeyFlip or DeanFlip links to, keeps only the story (Mozilla Readability),
// cleans the HTML (DOMPurify) and returns it as JSON. Nothing is stored.
// It only fetches URLs that appear in JoeyFlip's own data files or DeanFlip's published ones, so it can't be used as an open proxy.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { JSDOM } from "jsdom";
import { Readability } from "@mozilla/readability";
import createDOMPurify from "dompurify";

import { readdirSync } from "node:fs";
// every data file counts (art.js, repair.js and any new section), plus the weekly daily.json
function dataFiles(){ let f = []; try { f = readdirSync(join(process.cwd(), "data")).filter(n => n.endsWith(".js")).map(n => "data/" + n); } catch {} return f.concat(["daily.json"]); }
let known = null;
function knownText(){
  if (known != null) return known;
  known = dataFiles().map(f => { try { return readFileSync(join(process.cwd(), f), "utf8"); } catch { return ""; } }).join("\n");
  return known;
}
export function allowed(url){
  let u; try { u = new URL(url); } catch { return false; }
  if (u.protocol !== "https:") return false;
  const t = knownText();
  return t.includes('"' + url + '"') || t.includes("'" + url + "'");
}

// DeanFlip (repo DF-reader) lives on GitHub Pages; read its live link lists so its weekly update never needs a redeploy here.
const DEANFLIP = ["https://rgp2rth2v2-dotcom.github.io/DF-reader/data/links.js", "https://rgp2rth2v2-dotcom.github.io/DF-reader/daily.json"];
const DF_FRESH = 10 * 60 * 1000;
let df = { at: 0, text: "" };
async function deanflipText(){
  if (Date.now() - df.at < DF_FRESH) return df.text;
  try {
    const parts = await Promise.all(DEANFLIP.map(async u => {
      const r = await fetch(u, { signal: AbortSignal.timeout(5000) });
      if (!r.ok) throw new Error("http-" + r.status);
      return r.text();
    }));
    df = { at: Date.now(), text: parts.join("\n") };
  } catch {} // keep the last good copy and try again next time
  return df.text;
}
export async function allowedDeanflip(url){
  let u; try { u = new URL(url); } catch { return false; }
  if (u.protocol !== "https:" || /["'\s\\]/.test(url)) return false;
  const t = await deanflipText();
  return t.includes('"' + url + '"') || t.includes("'" + url + "'");
}

const MIN_CHARS = 900; // shorter than this usually means a paywall, cookie wall or teaser page

const YT = /(?:youtube(?:-nocookie)?\.com\/embed\/|youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/;
export function extract(html, url, video){
  const dom = new JSDOM(html, { url });
  const doc = dom.window.document;
  // lazy-loaded images: promote data-src style attributes so pictures survive
  doc.querySelectorAll("img").forEach(img => {
    const lazy = img.getAttribute("data-src") || img.getAttribute("data-lazy-src") || img.getAttribute("data-original");
    if (lazy && (!img.getAttribute("src") || img.getAttribute("src").startsWith("data:"))) img.setAttribute("src", lazy);
  });
  // DeanFlip plays an article's YouTube videos in the app: leave a marker where each one was
  if (video) doc.querySelectorAll("iframe, lite-youtube[videoid]").forEach(el => {
    const src = ["src", "data-src", "data-lazy-src", "data-litespeed-src"].map(a => el.getAttribute(a) || "").join(" ");
    const id = el.getAttribute("videoid") || (YT.exec(src) || [])[1];
    if (!/^[\w-]{11}$/.test(id || "")) return;
    const p = doc.createElement("p"); p.textContent = "[[ytvideo:" + id + "]]"; el.replaceWith(p);
  });
  // strip page furniture Readability sometimes keeps: forms, newsletter and promo boxes, "next article" blocks
  doc.querySelectorAll("form, nav, aside, iframe, [aria-label*='newsletter' i]").forEach(el => el.remove());
  const JUNK = /(^|[\s_-])(newsletter|subscribe|subscription|signup|sign-up|promo|promotion|related|recommend|more-stories|next-article|also-in|share|social|advert|ads?|sponsor|outbrain|taboola|paywall|comments?|jpass|banner)([\s_-]|$)/i;
  // cookie notices are never the story
  doc.querySelectorAll("[class*='cookie' i],[id*='cookie' i],[class*='gdpr' i],[id*='gdpr' i]").forEach(el => {
    if (el !== doc.body && el !== doc.documentElement && (el.textContent || "").length < 3000) el.remove();
  });
  // some sites wrap the whole story in a block with a "junk" name: never drop a block holding much of the page's text
  const paraText = root => [...root.querySelectorAll("p")].reduce((n, p) => n + (p.textContent || "").trim().length, 0);
  const pageText = paraText(doc);
  doc.querySelectorAll("[class],[id]").forEach(el => {
    if (el === doc.body || el === doc.documentElement || el.tagName === "ARTICLE" || el.tagName === "MAIN") return;
    if (!JUNK.test((el.getAttribute("class") || "") + " " + (el.getAttribute("id") || ""))) return;
    if (pageText > 1500 && paraText(el) > pageText * 0.35) return;
    if (JUNK.test((el.getAttribute("class") || "") + " " + (el.getAttribute("id") || ""))) el.remove();
  });
  const art = new Readability(doc, { charThreshold: 400 }).parse();
  if (!art || !art.content || (art.textContent || "").trim().length < MIN_CHARS) return { ok: false, reason: "no-article" };
  const purify = createDOMPurify(new JSDOM("").window);
  const content = purify.sanitize(art.content, {
    ALLOWED_TAGS: ["p","br","a","em","i","strong","b","h2","h3","h4","h5","blockquote","ul","ol","li","figure","figcaption","img","picture","source","hr","sup","sub","table","thead","tbody","tr","td","th","pre","code"],
    ALLOWED_ATTR: ["href","src","srcset","sizes","alt","title"],
    ALLOW_DATA_ATTR: false
  });
  // last pass: drop short leftover blocks that are clearly sign-up or navigation prompts
  const clean = new JSDOM("<div id=x>" + content + "</div>").window.document;
  const PROMPT = /(newsletter|sign up|subscribe|get highlights|comment on this article|next article|also in |discover more|read more:|related:|jpass|follow us|donat|support our|free for everyone|play our |icon indicates free access)/i;
  clean.querySelectorAll("#x a[href], #x img").forEach(el => {
    const v = (el.getAttribute("href") || "") + " " + (el.getAttribute("src") || "") + " " + (el.getAttribute("alt") || "");
    if (/jpass|utm_campaign=[^&]*(newsletter|promo)|\/subscribe|doubleclick|adservice/i.test(v)) (el.closest("figure,p") && (el.closest("figure,p").textContent || "").trim().length < 80 ? el.closest("figure,p") : el).remove();
  });
  clean.querySelectorAll("#x p, #x h2, #x h3, #x h4, #x h5, #x ul, #x li, #x div, #x section").forEach(el => {
    const t = (el.textContent || "").trim();
    if (t.length < 220 && PROMPT.test(t)) el.remove();
  });
  clean.querySelectorAll("#x figure").forEach(f => { if (!f.querySelector("img") && !(f.textContent || "").trim()) f.remove(); });
  return { ok: true, title: art.title || "", byline: art.byline || "", site: art.siteName || "", content: clean.getElementById("x").innerHTML.replace(/\[\[ytvideo:([\w-]{11})\]\]/g, '<a href="https://www.youtube.com/watch?v=$1">Watch the video</a>') };
}

export default async function handler(req, res){
  res.setHeader("Access-Control-Allow-Origin", "*");
  const url = String((req.query && req.query.url) || "");
  if (!allowed(url) && !(await allowedDeanflip(url))) { res.status(403).json({ ok: false, reason: "not-a-known-link" }); return; }
  try {
    const ctl = new AbortController(); const timer = setTimeout(() => ctl.abort(), 12000);
    const r = await fetch(url, { signal: ctl.signal, redirect: "follow", headers: {
      "User-Agent": "Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
      "Accept": "text/html,application/xhtml+xml", "Accept-Language": "en-US,en;q=0.9" } });
    clearTimeout(timer);
    if (!r.ok) { res.status(200).json({ ok: false, reason: "http-" + r.status }); return; }
    const out = extract(await r.text(), r.url || url, String(req.query.video || "") === "1");
    res.setHeader("Cache-Control", out.ok ? "public, s-maxage=86400, stale-while-revalidate=604800" : "public, s-maxage=3600");
    res.status(200).json(out);
  } catch (e) {
    res.status(200).json({ ok: false, reason: "fetch-failed" });
  }
}

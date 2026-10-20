/** WordPress REST access for the blog (ISR, 1h). All fetches fail soft. */

const API = "https://naturalinstincthealing.com/wp-json/wp/v2/posts";

type WPRaw = {
  id: number;
  slug: string;
  date: string;
  link: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  _embedded?: { "wp:featuredmedia"?: { source_url?: string; alt_text?: string }[] };
};

export type Post = {
  id: number;
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  image: string | null;
  imageAlt: string;
  /** Sanitised HTML. */
  html: string;
};

const NAMED: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", hellip: "…", ndash: "–", mdash: "—",
  lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", copy: "©", reg: "®", trade: "™",
};

export function decodeEntities(s: string): string {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => NAMED[n.toLowerCase()] ?? m);
}

/** The live database has some characters stored as U+FFFD; restore the most likely punctuation. */
export function repairMojibake(s: string): string {
  if (!s.includes("�")) return s;
  let open = false;
  const word = /[A-Za-z0-9À-ɏ]/;
  return s.replace(/(.?)�(.?)/g, (_m, a: string, b: string) => {
    const wa = word.test(a);
    const wb = word.test(b);
    if (wa && wb) return `${a}’${b}`;
    if (!wa && wb) { open = true; return `${a}“${b}`; }
    if (wa && open) { open = false; return `${a}”${b}`; }
    if (wa && b === " ") return `${a}…${b}`;
    return `${a}${b}`;
  });
}

const stripTags = (s: string) => s.replace(/<[^>]*>/g, "");

export const cleanText = (s: string) => repairMojibake(decodeEntities(stripTags(s))).replace(/\s+/g, " ").trim();

/** Hosts whose links we keep. Everything else is unwrapped to plain text (the live site carries injected spam links). */
const ALLOWED_LINK_HOSTS = [
  "naturalinstincthealing.com",
  "mykajabi.com",
  "youtube.com",
  "youtu.be",
  "vimeo.com",
  "podcasts.apple.com",
  "itunes.apple.com",
  "spotify.com",
  "libsyn.com",
  "instagram.com",
  "facebook.com",
  "twitter.com",
  "x.com",
  "linkedin.com",
  "wikipedia.org",
];
const IFRAME_HOSTS = ["youtube.com", "youtube-nocookie.com", "player.vimeo.com", "open.spotify.com"];

function hostOk(url: string, list: string[]): boolean {
  try {
    const h = new URL(url.startsWith("//") ? `https:${url}` : url).hostname.toLowerCase();
    return list.some((d) => h === d || h.endsWith(`.${d}`));
  } catch {
    return false;
  }
}

export function sanitize(html: string): string {
  let h = html;
  // Divi shortcodes leaked into post bodies: keep image modules as <img>, drop the rest.
  h = h.replace(/\[et_pb_image[^\]]*?src=(?:&#8221;|&#8243;|"|”)([^&"”\]]+)[^\]]*\]/g, '<img src="$1" alt="" />');
  h = h.replace(/\[\/?(?:et_pb_[a-z_]+|divider|caption|embed)[^\]]*\]/g, "");
  h = h.replace(/<p>\s*<\/p>/g, "");
  // Dangerous / irrelevant elements.
  h = h.replace(/<!--[\s\S]*?-->/g, "");
  h = h.replace(/<(script|style|noscript|form|object|embed|svg|template)\b[\s\S]*?<\/\1\s*>/gi, "");
  h = h.replace(/<\/?(script|style|form|input|button|select|textarea|object|embed|link|meta|base)\b[^>]*>/gi, "");
  // Iframes: allow only video/podcast players (kept aside so later attribute stripping can't touch them).
  const embeds: string[] = [];
  h = h.replace(/<iframe\b([^>]*)>([\s\S]*?)<\/iframe>/gi, (_m, attrs: string) => {
    const src = attrs.match(/\ssrc=["']([^"']+)["']/i)?.[1];
    if (!src || !hostOk(src, IFRAME_HOSTS)) return "";
    const safe = src.startsWith("//") ? `https:${src}` : src;
    embeds.push(`<div class="embed"><iframe src="${safe.replace(/"/g, "&quot;")}" loading="lazy" allow="encrypted-media; fullscreen; picture-in-picture" title="Embedded player"></iframe></div>`);
    return `%%EMBED${embeds.length - 1}%%`;
  });
  h = h.replace(/<iframe\b[^>]*\/?>/gi, "");
  // Attributes: no inline handlers, styles, or javascript: URLs.
  h = h.replace(/\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "");
  h = h.replace(/\s+(style|class|id|srcset|sizes|width|height|data-[\w-]+)\s*=\s*("[^"]*"|'[^']*')/gi, "");
  h = h.replace(/(href|src)\s*=\s*(["'])\s*(?:javascript|vbscript|data):[^"']*\2/gi, '$1="#"');
  // Links: keep trusted hosts, unwrap the rest.
  h = h.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (_m, attrs: string, inner: string) => {
    const href = attrs.match(/href=["']([^"']+)["']/i)?.[1];
    if (!href) return inner;
    if (href.startsWith("#") || href.startsWith("mailto:")) return `<a href="${href}">${inner}</a>`;
    if (!/^https?:\/\//i.test(href) || !hostOk(href, ALLOWED_LINK_HOSTS)) return inner;
    if (hostOk(href, ["naturalinstincthealing.com"]) && !/\.(mp3|pdf)(\?|$)/i.test(href)) return `<a href="${href}">${inner}</a>`;
    return `<a href="${href}" target="_blank" rel="noopener noreferrer nofollow">${inner}</a>`;
  });
  // Images: lazy, decoded async.
  h = h.replace(/<img\b([^>]*?)\/?>/gi, (_m, attrs: string) => {
    const src = attrs.match(/src=["']([^"']+)["']/i)?.[1];
    if (!src || !/^https?:\/\//i.test(src)) return "";
    const alt = attrs.match(/alt=["']([^"']*)["']/i)?.[1] ?? "";
    return `<img src="${src}" alt="${alt}" loading="lazy" decoding="async" />`;
  });
  h = h.replace(/<p>\s*(?:&nbsp;|\s)*<\/p>/g, "");
  h = h.replace(/%%EMBED(\d+)%%/g, (_m, i: string) => embeds[Number(i)] ?? "");
  return repairMojibake(h);
}

function firstImage(html: string): string | null {
  return html.match(/<img\b[^>]*src=["'](https?:\/\/[^"']+)["']/i)?.[1] ?? null;
}

const SHORTCODE = /\[\/?(?:et_pb_|divider|caption|embed)[^\]]*(?:\]|$)/g;

/** WP excerpts here often contain raw Divi shortcodes; fall back to the article text. */
function makeExcerpt(raw: string, html: string): string {
  const clean = (s: string) => cleanText(s).replace(SHORTCODE, " ").replace(/\s+/g, " ").trim();
  let e = clean(raw).replace(/\s*\[(?:…|\.\.\.)\]\s*$/, "…");
  if (e.length < 40) e = clean(html.replace(/<(audio|figure)[\s\S]*?<\/>/gi, ""));
  if (e.length > 180) e = `${e.slice(0, 180).replace(/\s+\S*$/, "")}…`;
  return e;
}

function toPost(p: WPRaw): Post {
  const fm = p._embedded?.["wp:featuredmedia"]?.[0];
  let html = sanitize(p.content.rendered);
  let image = fm?.source_url ?? null;
  if (!image) {
    image = firstImage(html);
    // The first in-body image becomes the hero, so drop it from the article.
    if (image) html = html.replace(/<img\b[^>]*>/i, "").replace(/<p>\s*<\/p>/g, "");
  }
  return {
    id: p.id,
    slug: p.slug,
    date: p.date,
    title: cleanText(p.title.rendered),
    excerpt: makeExcerpt(p.excerpt.rendered, html),
    image,
    imageAlt: fm?.alt_text || "",
    html,
  };
}

export async function getPosts(perPage = 24): Promise<Post[]> {
  try {
    const res = await fetch(`${API}?_embed&per_page=${perPage}`, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const data = (await res.json()) as WPRaw[];
    return Array.isArray(data) ? data.map(toPost) : [];
  } catch {
    return [];
  }
}

export async function getPost(slug: string): Promise<Post | null> {
  if (!/^[a-z0-9-]+$/i.test(slug)) return null;
  try {
    const res = await fetch(`${API}?slug=${encodeURIComponent(slug)}&_embed`, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const data = (await res.json()) as WPRaw[];
    return Array.isArray(data) && data[0] ? toPost(data[0]) : null;
  } catch {
    return null;
  }
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });

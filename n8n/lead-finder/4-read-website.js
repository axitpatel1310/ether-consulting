// Read the company's website: homepage + up to 3 useful subpages (Impressum, contact, about, services).
// Mode: "Run Once for Each Item".
const p = $input.item.json;
const MAX_CHARS = 9000;
const SUBPAGE = /(impressum|imprint|kontakt|contact|about|ueber-uns|uber-uns|über-uns|team|leistungen|services|angebot)/i;

const toText = (html) => String(html)
  .replace(/<(script|style|noscript|svg|iframe)[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<br\s*\/?>|<\/(p|div|li|h\d|tr)>/gi, '\n')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&auml;/g, 'ä').replace(/&ouml;/g, 'ö').replace(/&uuml;/g, 'ü').replace(/&szlig;/g, 'ß')
  .replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();

// (n8n's Code sandbox has no URL class, so links are resolved by hand)
const originOf = (u) => (String(u).match(/^(https?:\/\/[^/?#]+)/i) || [])[1] || '';
const hostOf = (u) => originOf(u).replace(/^https?:\/\//i, '').toLowerCase().replace(/^www\./, '');
const resolve = (href, base) => {
  href = href.trim();
  if (/^(mailto|tel|javascript|data):/i.test(href)) return null;
  if (/^https?:\/\//i.test(href)) return href;
  if (href.startsWith('//')) return (base.match(/^https?:/i) || ['https:'])[0] + href;
  if (href.startsWith('/')) return originOf(base) + href;
  return base.replace(/[?#].*$/, '').replace(/[^/]*$/, '') + href;
};

const get = async (url) => {
  try {
    const r = await this.helpers.httpRequest({
      url, timeout: 15000, returnFullResponse: true, encoding: 'text',
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; research-bot; one-time visit)', 'Accept-Language': 'de,en;q=0.8' },
    });
    return r.statusCode < 400 ? String(r.body) : null;
  } catch { return null; }
};

const research = { website_ok: false, pages_read: [], emails: [], website_text: '' };
if (p.website) {
  const home = await get(p.website);
  if (home) {
    research.website_ok = true;
    research.pages_read.push(p.website);
    const base = p.website;
    const links = [...home.matchAll(/<a\b[^>]*href=["']([^"'#]+)["'][^>]*>([\s\S]*?)<\/a>/gi)]
      .map(([, href, label]) => { const url = resolve(href, base); return url ? { url, label: toText(label) } : null; })
      .filter((l) => l && hostOf(l.url) === hostOf(base) && l.url.replace(/\/$/, '') !== base.replace(/\/$/, '') && (SUBPAGE.test(l.url) || SUBPAGE.test(l.label)));
    const sub = [...new Map(links.map((l) => [l.url.replace(/\/$/, ''), l])).values()]
      .sort((a, b) => (/impressum|imprint/i.test(b.url + b.label) ? 1 : 0) - (/impressum|imprint/i.test(a.url + a.label) ? 1 : 0))
      .slice(0, 3);
    let html = home;
    const parts = [`[HOMEPAGE]\n${toText(home)}`];
    for (const l of sub) {
      const h = await get(l.url);
      if (h) { html += h; research.pages_read.push(l.url); parts.push(`[${(l.label || l.url).slice(0, 40)}]\n${toText(h)}`); }
    }
    const title = (home.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1];
    const desc = (home.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)/i) || [])[1];
    research.website_text = [title && `TITLE: ${toText(title)}`, desc && `DESCRIPTION: ${desc}`, ...parts].filter(Boolean).join('\n\n').slice(0, MAX_CHARS);
    const emails = [...html.matchAll(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi)].map((m) => m[0].toLowerCase())
      .filter((e) => !/\.(png|jpe?g|gif|svg|webp)$/.test(e) && !/(example\.com|sentry|wixpress|domain\.)/.test(e));
    research.emails = [...new Set(emails)].slice(0, 5);
  }
}
return { json: { ...p, ...research } };

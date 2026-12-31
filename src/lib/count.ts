// Anonymous daily totals only: no cookies, no visitor ids, no IP addresses stored by us. See migration 0006.
export type CountEvent = "visit" | "try" | "signup_page" | "signup_sent";
export const SOURCES = ["ig", "tiktok", "x", "reddit", "bp", "email", "search"] as const;
const REF: [RegExp, string][] = [[/(^|\.)instagram\.com$/, "ig"], [/(^|\.)tiktok\.com$/, "tiktok"], [/(^|\.)(x|twitter)\.com$|^t\.co$/, "x"], [/(^|\.)reddit\.com$/, "reddit"], [/(^|\.)biggerpockets\.com$/, "bp"], [/(^|\.)(google|bing|duckduckgo)\.[a-z.]+$/, "search"]];
// Tag links as ramblnyc.com/?s=ig. Without a tag we fall back to the site the visitor came from.
export function sourceOf(search: string, referrer: string, ownHost = ""): string {
  const s = (new URLSearchParams(search).get("s") ?? "").toLowerCase();
  if ((SOURCES as readonly string[]).includes(s)) return s;
  if (!referrer) return "direct";
  let host = ""; try { host = new URL(referrer).hostname; } catch { return "direct"; }
  if (host === ownHost) return "direct";
  return REF.find(([re]) => re.test(host))?.[1] ?? "other";
}
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;
// Counts each event once per browser tab. Never blocks or breaks the page.
export function count(event: CountEvent) {
  if (!url || !key) return;
  try {
    const k = "rambl-counted-" + event; if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, "1");
    const source = sessionStorage.getItem("rambl-source") ?? sourceOf(location.search, document.referrer, location.hostname); sessionStorage.setItem("rambl-source", source);
    void fetch(url + "/rest/v1/rpc/count_event", { method: "POST", keepalive: true, headers: { apikey: key, "Content-Type": "application/json" }, body: JSON.stringify({ p_event: event, p_source: source }) }).catch(() => {});
  } catch { /* counting is optional */ }
}

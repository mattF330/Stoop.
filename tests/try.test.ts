import { describe, it, expect } from "vitest";
import { samplePortfolio } from "../src/lib/sample";
import { sourceOf } from "../src/lib/count";
describe("sample portfolio", () => {
  const s = samplePortfolio(Date.UTC(2027, 0, 1));
  it("links every row to a sample property", () => { const ids = s.properties.map(p => p.id); for (const t of ["loans", "expenses", "units", "reminders", "maintenance_log"]) for (const r of s[t]) expect(ids).toContain(r.property_id); });
  it("is labeled as sample data", () => { for (const p of s.properties) { expect(p.nickname).toMatch(/sample/); expect(p.address).toMatch(/Example/); } });
  it("has a lease ending soon", () => expect(s.units[0].lease_end).toBe("2027-02-11"));
});
describe("visit source", () => {
  it("uses the link tag first", () => expect(sourceOf("?s=ig", "https://www.reddit.com/")).toBe("ig"));
  it("ignores unknown tags", () => expect(sourceOf("?s=<b>", "")).toBe("direct"));
  it("falls back to the referrer", () => { expect(sourceOf("", "https://t.co/abc")).toBe("x"); expect(sourceOf("", "https://www.google.com/")).toBe("search"); expect(sourceOf("", "https://notreddit.com/")).toBe("other"); });
  it("treats our own pages as direct", () => expect(sourceOf("", "https://ramblnyc.com/", "ramblnyc.com")).toBe("direct"));
});

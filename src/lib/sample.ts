// Fictional portfolio for "Try it with sample data". Every address, tenant and number is made up.
type Row = Record<string, any>;
const U = "demo-user";
export function samplePortfolio(now = Date.now()): Record<string, Row[]> {
  const day = (n: number) => new Date(now + n * 864e5).toISOString().slice(0, 10);
  const at = (n: number) => new Date(now + n * 864e5).toISOString();
  const prop = (id: string, i: number, r: Row) => ({ id, user_id: U, bbl: null, bin: null, is_condo_coop: false, vacancy_pct: 5, current_value_note: "Sample value", notes: null, created_at: at(-100 + i), ...r });
  const loan = (id: string, property_id: string, principal: number, rate_pct: number, start_date: string) => ({ id, user_id: U, property_id, lender: "Sample Bank", principal, rate_pct, term_years: 30, start_date, created_at: at(-90) });
  const costs = (property_id: string, list: [string, number][]) => list.map(([category, annual_amount], i) => ({ id: `${property_id}-e${i}`, user_id: U, property_id, category, annual_amount, is_estimate: false, created_at: at(-80) }));
  const units = (property_id: string, list: [string, number, number, boolean][]) => list.map(([label, monthly_rent, days, is_stabilized], i) => ({ id: `${property_id}-u${i}`, user_id: U, property_id, label, tenant_name: `Sample tenant ${i + 1}`, monthly_rent, lease_end: day(days), is_stabilized, created_at: at(-80) }));
  return {
    properties: [
      prop("s1", 0, { nickname: "Bed-Stuy 3-family (sample)", address: "100 Example St, Brooklyn, NY", borough: "Brooklyn", property_type: "3-family", units_residential: 3, year_built: 1910, purchase_price: 1150000, purchase_date: "2019-05-15", current_value: 1480000, cash_invested: 310000, lat: 40.684, lng: -73.945 }),
      prop("s2", 1, { nickname: "Astoria 2-family (sample)", address: "200 Example Ave, Queens, NY", borough: "Queens", property_type: "2-family", units_residential: 2, year_built: 1931, purchase_price: 920000, purchase_date: "2021-09-01", current_value: 1090000, cash_invested: 260000, lat: 40.768, lng: -73.921 }),
    ],
    loans: [loan("s1-l", "s1", 862500, 4.1, "2019-05-15"), loan("s2-l", "s2", 690000, 3.2, "2021-09-01")],
    expenses: [
      ...costs("s1", [["Property tax", 7800], ["Insurance", 5200], ["Water & sewer", 3100], ["Heat / fuel", 4600], ["Repairs & maintenance", 5000]]),
      ...costs("s2", [["Property tax", 8900], ["Insurance", 3900], ["Water & sewer", 2200], ["Repairs & maintenance", 3500]]),
    ],
    units: [
      ...units("s1", [["Unit 1", 3100, 41, false], ["Unit 2", 2950, 160, false], ["Unit 3", 2800, 255, false]]),
      ...units("s2", [["Unit 1", 3000, 118, false], ["Unit 2", 2850, 300, false]]),
    ],
    reminders: [{ id: "s-r1", user_id: U, property_id: "s1", kind: "insurance", title: "Renew building insurance", due_date: day(21), notes: null, done: false, repeat: "yearly", created_at: at(-10) }],
    maintenance_log: [{ id: "s-m1", user_id: U, property_id: "s1", logged_on: day(-35), title: "Boiler service", contractor: "Sample Heating Co.", category: "Heat", cost: 450, counts_in_costs: true, notes: null, created_at: at(-35) }],
  };
}

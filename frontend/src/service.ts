export type Row = {
  time: string;
  row: number;
  file: string;
  from: string;
  to: string;
  value: number;
  kind: string;
};
export const files = ["Calls.xlsx", "Bank.csv"];
function entry(t: string, row: number, from = "P", to = "Q", value = 0): Row {
  return {
    time: t,
    row,
    from,
    to,
    value,
    file: files[Number(!!value)],
    kind: value > 0 ? "Credit" : value < 0 ? "Debit" : "Call",
  };
}
export const records = [
  entry("10:00", 12),
  entry("10:10", 41, "Unknown", "A", 50000000),
  entry("10:12", 42, "A", "B", -30000000),
  entry("10:14", 43, "A", "C", -20000000),
  entry("10:15", 19),
  entry("10:21", 20),
];
export const anchor = records[1];
export const money = (n: number) =>
  "₹" + (Math.abs(n) / 100).toLocaleString("en-IN");
export const minute = (e: Row) =>
  Number(e.time.slice(0, 2)) * 60 + Number(e.time.slice(3));
export const delta = (e: Row) => minute(e) - minute(anchor);
export const nearby = (w: number) =>
  records.filter((e) => !e.value && Math.abs(delta(e)) <= w);
export const debits = records.filter(
  (e) => e.value < 0 && e.from === anchor.to && delta(e) > 0 && delta(e) <= 4,
);
export const total = (a: Row[]) =>
  a.reduce((sum, r) => sum + Math.abs(r.value), 0);
export const describe = (e: Row) =>
  e.value > 0
    ? "Account A received " + money(e.value)
    : e.value < 0
      ? "A sent " + money(e.value) + " to " + e.to
      : "P called Q";

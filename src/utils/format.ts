export function fmtDuration(seconds?: number | string): string {
  if (seconds == null) return "—";
  const mins = Math.round(Number(seconds) / 60);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h}h ${m}m`;
}

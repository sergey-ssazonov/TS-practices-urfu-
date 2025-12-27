export function formatHourLabel(time: string): string {
  const t = time.split(' ')[1] ?? '';
  const hh = t.split(':')[0];
  if (!hh) return time;
  return `${hh}:00`;
}

export function getHourFromLocaltime(localtime: string): number {
  const t = localtime.split(' ')[1] ?? '';
  const hh = Number(t.split(':')[0]);
  return Number.isFinite(hh) ? hh : 0;
}

const DAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

const pad = (n: number) => String(n).padStart(2, "0");

function dayAfter(from: Date, days: number): Date {
  return new Date(`${from.getUTCFullYear()}-${pad(from.getUTCMonth() + 1)}-${pad(from.getUTCDate() + days)}T00:00:00Z`);
}

// Turn "today", "tomorrow", "in 3 days" or "next friday" into a UTC date.
export function parseDue(text: string, from: Date): Date {
  const t = text.trim().toLowerCase();
  if (t === "today") return dayAfter(from, 0);
  if (t === "tomorrow") return dayAfter(from, 1);
  const inDays = /^in (\d+) days?$/.exec(t);
  if (inDays) return dayAfter(from, Number(inDays[1]));
  const next = /^next (\w+)$/.exec(t);
  if (next) {
    const target = DAYS.indexOf(next[1]);
    if (target < 0) throw new Error(`Unknown day: ${next[1]}`);
    const ahead = (target - from.getUTCDay() + 7) % 7 || 7;
    return dayAfter(from, ahead);
  }
  throw new Error(`Cannot read a date from "${text}"`);
}

export function dueLabel(text: string, from: Date): string {
  return parseDue(text, from).toISOString().slice(0, 10);
}

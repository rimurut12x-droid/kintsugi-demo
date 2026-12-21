export type Person = { name: string; shares: number };
export type Share = { name: string; amount: number };

// Split a bill (in cents) by shares. Any leftover cent goes to the first people.
export function splitBill(totalCents: number, people: Person[]): Share[] {
  const active = people.filter((p) => p.shares > 0);
  const totalShares = active.reduce((n, p) => n + p.shares, 0);
  if (totalShares === 0) return [];
  const shares = active.map((p) => ({ name: p.name, amount: Math.floor((totalCents * p.shares) / totalShares) }));
  let left = totalCents - shares.reduce((n, s) => n + s.amount, 0);
  for (let i = 0; left > 0; i = (i + 1) % shares.length, left--) shares[i].amount += 1;
  return shares;
}

export function shareOf(name: string, totalCents: number, people: Person[]): number {
  const i = people.findIndex((p) => p.name === name);
  if (i < 0) throw new Error(`No one called ${name}`);
  const shares = splitBill(totalCents, people);
  if (shares.length === 0) return 0;
  return shares[i].amount;
}

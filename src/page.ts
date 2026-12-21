import * as Sentry from "@sentry/browser";
import { formatAmount, receiptLine } from "./currency";
import { dueLabel } from "./dates";
import { shareOf, type Person } from "./split";

declare const __RELEASE__: string;

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  release: __RELEASE__,
  environment: import.meta.env.MODE,
});

const cents = (s: string) => Math.round(Number(s.replace(/[$,\s]/g, "")) * 100);

function people(s: string): Person[] {
  return s.split(",").map((part) => {
    const [name, shares] = part.split(":").map((x) => x.trim());
    return { name, shares: Number(shares ?? 1) };
  });
}

function wire(id: string, run: (f: FormData) => string) {
  const form = document.getElementById(id) as HTMLFormElement;
  const out = form.querySelector("output")!;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    try {
      out.className = "";
      out.textContent = run(new FormData(form));
    } catch (err) {
      out.className = "error";
      out.textContent = `${(err as Error).name}: ${(err as Error).message}. Reported.`;
      Sentry.captureException(err);
    }
  });
}

const from = document.querySelector<HTMLInputElement>('#due input[name="from"]')!;
from.value = new Date().toISOString().slice(0, 10);

wire("split", (f) => {
  const who = String(f.get("who"));
  return `${who} pays ${formatAmount(shareOf(who, cents(String(f.get("total"))), people(String(f.get("people")))))}`;
});

wire("due", (f) => `Due ${dueLabel(String(f.get("text")), new Date(`${f.get("from")}T12:00:00Z`))}`);

wire("receipt", (f) => receiptLine(String(f.get("label")), cents(String(f.get("amount")))));

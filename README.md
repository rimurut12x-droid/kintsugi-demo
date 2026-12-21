# Tally (Kintsugi demo)

A small page with three money helpers: split a bill by shares, turn "next friday" into a date, and print a receipt line.

It exists to feed [Kintsugi](https://github.com/rimurut12x-droid/kintsugi). Errors from the live page go to Sentry, tagged with release `kintsugi-demo@<git sha>`. Kintsugi then reproduces each one as a failing test, patches the source, and opens a pull request here only when that test goes from red to green and no test that passed before fails.

```bash
npm install
npm test
VITE_SENTRY_DSN=... npm run build
```

MIT licensed.

import { execSync } from "node:child_process";
import { defineConfig } from "vite";

function headSha(): string {
  try {
    return execSync("git rev-parse HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return "dev";
  }
}

const sha = process.env.DEMO_SHA ?? headSha();

export default defineConfig({
  base: "/demo/",
  define: { __RELEASE__: JSON.stringify(`kintsugi-demo@${sha}`) },
  // Readable stack traces in Sentry: keep names, ship source maps.
  build: { sourcemap: true, minify: false },
});

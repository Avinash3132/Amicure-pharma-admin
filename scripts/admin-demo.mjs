// Use the existing platform for the API and fixtures. Vite serves apps/admin from this checkout.
import { existsSync } from "node:fs";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const platform = resolve(process.env.AMICURE_PLATFORM_DIR || "../Amicure-pharma");
const entry = join(platform, "scripts/admin-v3-demo.ts");
const required = [entry, "server/src/modules/v2/admin/routes.ts", "shared/dist/index.js"];
if (!required.every(file => existsSync(resolve(platform, file)))) {
  throw new Error("Prepare the V4 platform checkout using the steps in README.md. Set AMICURE_PLATFORM_DIR if it is in another directory.");
}
const platformRequire = createRequire(join(platform, "package.json"));
await import(pathToFileURL(platformRequire.resolve("tsx")).href);
await import(pathToFileURL(entry).href);

import { spawn } from "node:child_process";
import { once } from "node:events";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
async function checkAdmin() {
  const child = spawn(
    process.execPath,
    ["scripts/admin-demo.mjs", "--community"],
    { stdio: ["ignore", "pipe", "pipe"] },
  );
  let output = "",
    diagnostics = "";
  child.stdout.on("data", (c) => (output = (output + c).slice(-12000)));
  child.stderr.on(
    "data",
    (c) => (diagnostics = (diagnostics + c).slice(-2400)),
  );
  async function match(pattern: RegExp) {
    for (let i = 0; i < 1200; i++) {
      const m = output.match(pattern);
      if (m) return m[1];
      if (child.exitCode !== null) break;
      await new Promise((r) => setTimeout(r, 100));
    }
    throw Error("Local demo did not reach the sign-in step. " + diagnostics);
  }
  let browser;
  try {
    const url = await match(/Open (http:\/\/localhost:\d+\/[a-z/]+)/);
    browser = await chromium.launch({
      executablePath:
        process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ??
        chromium.executablePath(),
      args: ["--no-sandbox"],
    });
    const page = await browser.newPage({
      viewport: { width: 1360, height: 900 },
    });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(url);
    await page
      .getByLabel("Work email")
      .fill(await match(/Training email: (\S+)/));
    await page
      .getByLabel("Password", { exact: true })
      .fill(await match(/Training password: (\S+)/));
    await page
      .getByLabel("Authenticator or recovery code")
      .fill(await match(/Training authenticator: (\d{6})/));
    await page.getByRole("button", { name: "Sign in securely" }).click();
    await page
      .getByRole("heading", { name: "Simulated responses" })
      .waitFor();
    await page.getByRole("button", { name: "Partners", exact: true }).click();
    const item = page
      .locator("details")
      .filter({
        has: page.getByText("Training transport unit", { exact: true }),
      });
    await item.locator("summary").click();
    await item.getByRole("button", { name: "Inspect evidence" }).click();
    await item.getByText("TRAIN-EMS-1").waitFor();
    await item
      .getByLabel("Operational reason")
      .fill("Reviewed synthetic evidence reference");
    await item.getByRole("button", { name: "Apply change" }).click();
    await item.getByText("verified", { exact: true }).waitFor();
    await page.getByRole("button", { name: "SOS dispatch" }).click();
    await page
      .getByText(/SOS [a-f0-9]{8}/)
      .first()
      .waitFor();
    await page.setViewportSize({ width: 390, height: 844 });
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
      "Mobile layout overflows",
    );
    assert.deepEqual(errors, []);
    console.log("Admin desktop and mobile workflow passed");
  } finally {
    await browser?.close();
    if (child.exitCode === null && child.signalCode === null) {
      const done = once(child, "exit");
      child.kill("SIGTERM");
      await done;
    }
  }
}
checkAdmin().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});

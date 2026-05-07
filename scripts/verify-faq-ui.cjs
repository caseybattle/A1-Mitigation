/* eslint-disable @typescript-eslint/no-require-imports */

const assert = require("node:assert/strict");
const { chromium } = require("playwright");

const url = process.env.SITE_URL || "http://localhost:3000";

async function run() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const consoleErrors = [];

  page.on("console", (message) => {
    if (message.type() === "error") {
      consoleErrors.push(message.text());
    }
  });
  page.on("pageerror", (error) => consoleErrors.push(error.message));

  await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });

  await assertVisibleText(page, "Frequently Asked Questions");
  await assertVisibleText(page, "Do you work with insurance claims?");
  await assertVisibleText(page, "Ask A1");

  await page.getByRole("button", { name: "Ask A1" }).click();
  await assertVisibleText(page, "A1 FAQ Assistant");
  await page.getByRole("button", { name: "Do you work with insurance claims?" }).click();
  await page
    .locator('section[aria-label="A1 Mitigation FAQ chat"]')
    .getByText("documents damage", { exact: false })
    .waitFor({ state: "visible", timeout: 10000 });

  await page.getByLabel("Ask A1 Mitigation a question").fill("do you paint cabinets?");
  await page.getByRole("button", { name: "Send FAQ question" }).click();
  await assertVisibleText(page, "call A1 Mitigation at 470-772-0717");

  await page.evaluate(() => {
    window.scrollTo(0, window.innerHeight * 1.5);
    window.dispatchEvent(new Event("scroll"));
  });
  await page.waitForTimeout(1000);

  const spacing = await page.evaluate(() => {
    const sticky = document.querySelector('[data-polish="sticky-mobile-cta"]');
    const chatButton = Array.from(document.querySelectorAll("button")).find((button) =>
      button.textContent?.includes("Ask A1"),
    );
    const stickyRect = sticky?.getBoundingClientRect();
    const chatRect = chatButton?.getBoundingClientRect();

    return {
      stickyVisible: !!stickyRect && getComputedStyle(sticky).opacity === "1",
      chatAboveSticky: !!stickyRect && !!chatRect && chatRect.bottom < stickyRect.top,
    };
  });

  assert.equal(spacing.stickyVisible, true);
  assert.equal(spacing.chatAboveSticky, true);
  assert.deepEqual(consoleErrors, []);

  await browser.close();
  console.log("FAQ UI verified");
}

async function assertVisibleText(page, text) {
  await page.getByText(text, { exact: false }).first().waitFor({
    state: "visible",
    timeout: 10000,
  });
}

run().catch(async (error) => {
  console.error(error);
  process.exit(1);
});

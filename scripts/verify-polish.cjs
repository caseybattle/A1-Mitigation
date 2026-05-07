/* eslint-disable @typescript-eslint/no-require-imports */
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
  await page.evaluate(() => {
    window.scrollTo(0, window.innerHeight * 1.5);
    window.dispatchEvent(new Event("scroll"));
  });
  await page.waitForTimeout(1000);

  const result = await page.evaluate(() => {
    const text = document.body.innerText;
    const stickyCta = document.querySelector('[data-polish="sticky-mobile-cta"]');
    const stickyRect = stickyCta?.getBoundingClientRect();
    const stickyStyle = stickyCta ? getComputedStyle(stickyCta) : null;
    const serviceArea = document.querySelector('[data-polish="service-area-strip"]');
    const trust = document.querySelector('[data-polish="premium-trust"]');
    const insurance = document.querySelector('[data-polish="insurance-support"]');
    const heroFrame = document.querySelector('[data-polish="hero-frame"]');
    const refinedServiceCard = document.querySelector('[data-polish="service-card"]');

    return {
      hasUrgentCta: text.includes("Call Now for 24/7 Emergency Mitigation"),
      hasStickyMobileCta: !!stickyCta,
      stickyMobileVisible:
        !!stickyRect &&
        stickyRect.bottom <= window.innerHeight + 2 &&
        stickyRect.top >= window.innerHeight - 120 &&
        stickyStyle?.opacity === "1",
      hasServiceAreaStrip:
        !!serviceArea &&
        text.includes("Atlanta") &&
        text.includes("Decatur") &&
        text.includes("Marietta") &&
        text.includes("Sandy Springs"),
      hasPremiumTrust: !!trust && text.includes("Certified. Veteran-led. Metro Atlanta. 24/7."),
      hasInsuranceSupport:
        !!insurance &&
        text.includes("We document damage and can coordinate with your insurance claim."),
      hasHeroFrame: !!heroFrame,
      hasRefinedServiceCard: !!refinedServiceCard,
    };
  });

  await browser.close();

  console.log(JSON.stringify({ consoleErrors, result }, null, 2));

  const failed =
    consoleErrors.length > 0 ||
    !Object.values(result).every((value) => value === true);

  if (failed) {
    process.exit(1);
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});

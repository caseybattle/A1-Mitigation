/* eslint-disable @typescript-eslint/no-require-imports */

const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { mkdirSync, rmSync } = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const outDir = path.join(root, ".tmp", "faq-chat-test");

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

execFileSync(
  process.execPath,
  [
    path.join(root, "node_modules", "typescript", "bin", "tsc"),
    "src/lib/faq-chat.ts",
    "--target",
    "ES2020",
    "--module",
    "commonjs",
    "--moduleResolution",
    "node",
    "--outDir",
    outDir,
    "--skipLibCheck",
    "--esModuleInterop",
  ],
  { cwd: root, stdio: "inherit" },
);

const { findFaqAnswer } = require(path.join(outDir, "faq-chat.js"));

const faqs = [
  {
    question: "Do you work with insurance claims?",
    answer:
      "Yes. We document damage and can coordinate with your insurance claim.",
    keywords: ["insurance", "claim", "claims", "documentation"],
  },
  {
    question: "Do you handle mold?",
    answer:
      "Yes. We provide containment-minded mold remediation support for moisture issues.",
    keywords: ["mold", "remediation"],
  },
];

assert.equal(
  findFaqAnswer("can you help with my insurance?", faqs, "Call 470-772-0717")
    .question,
  "Do you work with insurance claims?",
);

assert.match(
  findFaqAnswer("what about mold in my wall?", faqs, "Call 470-772-0717")
    .answer,
  /mold remediation/i,
);

assert.deepEqual(
  findFaqAnswer("do you paint kitchen cabinets?", faqs, "Call 470-772-0717"),
  {
    question: "Call A1 Mitigation",
    answer: "Call 470-772-0717",
  },
);

rmSync(outDir, { recursive: true, force: true });
console.log("FAQ chat behavior verified");

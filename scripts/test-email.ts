/**
 * Test SMTP / thank-you email. Run from website/:
 *   npx tsx scripts/test-email.ts you@gmail.com
 *
 * Loads .env.local automatically.
 */
import fs from "fs";
import path from "path";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) {
    console.error("Missing .env.local — copy from .env.example and fill in Gmail credentials.");
    process.exit(1);
  }
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = value;
  }
}

async function main() {
  loadEnvLocal();
  const to = process.argv[2];
  if (!to) {
    console.error("Usage: npx tsx scripts/test-email.ts recipient@example.com");
    process.exit(1);
  }

  const { getEmailConfigStatus, sendThankYouEmail } = await import("../src/lib/email");

  const status = getEmailConfigStatus();
  if (!status.configured) {
    console.error("SMTP not configured in .env.local:");
    console.error(`  SMTP_USER: ${status.userSet ? "OK" : "MISSING — add your Gmail address"}`);
    console.error(`  SMTP_PASS: ${status.passSet ? "OK" : "MISSING — add 16-char app password from https://myaccount.google.com/apppasswords"}`);
    process.exit(1);
  }

  console.log(`Sending test thank-you email to ${to}…`);
  const result = await sendThankYouEmail(to, "zh");
  if (result.ok) {
    console.log("Success! Check the inbox (and spam folder).");
  } else {
    console.error("Failed:", result.reason);
    console.error("Check: 2FA on, app password (not login password), restart dev server after .env changes.");
    process.exit(1);
  }
}

main();

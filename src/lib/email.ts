import fs from "fs";
import path from "path";
import nodemailer from "nodemailer";
import type SMTPTransport from "nodemailer/lib/smtp-transport";
import type { Locale } from "@/i18n/config";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let envLoaded = false;

function loadEnvLocalIfNeeded() {
  if (envLoaded) return;
  envLoaded = true;

  if (process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim()) return;

  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;

  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (key.startsWith("SMTP_") || key === "EMAIL_FROM") {
      process.env[key] = value;
    }
  }
}

export function getEmailConfigStatus(): {
  configured: boolean;
  userSet: boolean;
  passSet: boolean;
} {
  loadEnvLocalIfNeeded();
  const user = process.env.SMTP_USER?.trim() ?? "";
  const pass = process.env.SMTP_PASS?.trim() ?? "";
  const userSet = Boolean(user) && !looksLikePlaceholder(user);
  const passSet = Boolean(pass) && !looksLikePlaceholder(pass);
  return {
    configured: userSet && passSet,
    userSet,
    passSet,
  };
}

export function isValidEmail(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}

function normalizePassword(value: string): string {
  return value.replace(/\s/g, "");
}

function getSmtpUser(): string | null {
  loadEnvLocalIfNeeded();
  return process.env.SMTP_USER?.trim() || null;
}

function getFromAddress(): string {
  const configured = process.env.EMAIL_FROM?.trim();
  const user = getSmtpUser();
  if (configured && !looksLikePlaceholder(configured)) {
    return configured;
  }
  if (user && !looksLikePlaceholder(user)) {
    return `Stormlands <${user}>`;
  }
  return configured ?? "";
}

function looksLikePlaceholder(value: string): boolean {
  return (
    value.includes("你的") ||
    value.includes("在这里填") ||
    value.includes("your@") ||
    value.includes("example.com") ||
    value.includes("your-") ||
    value.includes("your@gmail") ||
    value.length < 8
  );
}

export function isEmailConfigured(): boolean {
  return getEmailConfigStatus().configured;
}

function createTransporter(): nodemailer.Transporter<SMTPTransport.SentMessageInfo> | null {
  loadEnvLocalIfNeeded();
  const user = getSmtpUser();
  const pass = process.env.SMTP_PASS?.trim();
  if (!user || !pass) return null;

  const normalizedPass = normalizePassword(pass);
  const host = process.env.SMTP_HOST?.trim().toLowerCase();

  if (!host || host === "smtp.gmail.com" || host.includes("gmail")) {
    return nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass: normalizedPass },
    });
  }

  const port = Number(process.env.SMTP_PORT ?? 587);
  const secure =
    process.env.SMTP_SECURE === "true" || port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass: normalizedPass },
    ...(port === 587 && !secure ? { requireTLS: true } : {}),
  });
}

function thankYouContent(locale: Locale) {
  if (locale === "en") {
    return {
      subject: "Thanks for subscribing to Stormlands",
      text: [
        "Hi there,",
        "",
        "Thanks for subscribing to the Stormlands newsletter!",
        "",
        "Each week we'll send you one weird science story — physics, biology, logic, psychology, and seriously unserious what-ifs.",
        "",
        "See you in your inbox.",
        "— Stormlands",
      ].join("\n"),
      html: `
        <p>Hi there,</p>
        <p>Thanks for subscribing to the <strong>Stormlands</strong> newsletter!</p>
        <p>Each week we'll send you one weird science story — physics, biology, logic, psychology, and seriously unserious what-ifs.</p>
        <p>See you in your inbox.<br/>— Stormlands</p>
      `.trim(),
    };
  }

  return {
    subject: "感谢订阅 Stormlands 科普通讯",
    text: [
      "你好，",
      "",
      "感谢订阅 Stormlands 科普通讯！",
      "",
      "每周我们会给你推送一篇怪问题科普——物理、生物、逻辑、心理，还有一堆离谱但认真的 what if。",
      "",
      "期待在邮箱里见到你。",
      "— Stormlands",
    ].join("\n"),
    html: `
      <p>你好，</p>
      <p>感谢订阅 <strong>Stormlands</strong> 科普通讯！</p>
      <p>每周我们会给你推送一篇怪问题科普——物理、生物、逻辑、心理，还有一堆离谱但认真的 what if。</p>
      <p>期待在邮箱里见到你。<br/>— Stormlands</p>
    `.trim(),
  };
}

export async function sendThankYouEmail(
  to: string,
  locale: Locale
): Promise<{ ok: true } | { ok: false; reason: "not_configured" | "send_failed" }> {
  if (!isEmailConfigured()) {
    return { ok: false, reason: "not_configured" };
  }

  const from = getFromAddress();
  const transporter = createTransporter();
  if (!from || !transporter) {
    return { ok: false, reason: "not_configured" };
  }

  const content = thankYouContent(locale);

  try {
    await transporter.verify();
    await transporter.sendMail({
      from,
      to,
      subject: content.subject,
      text: content.text,
      html: content.html,
    });
    return { ok: true };
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.error("[email] send failed:", error);
    }
    return { ok: false, reason: "send_failed" };
  }
}

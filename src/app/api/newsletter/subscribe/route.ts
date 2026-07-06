import { NextResponse } from "next/server";
import { isValidLocale, type Locale } from "@/i18n/config";
import { subscribeNewsletter } from "@/lib/newsletter";

export async function POST(request: Request) {
  let body: { email?: string; locale?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const email = body.email ?? "";
  const localeParam = body.locale ?? "zh";
  if (!isValidLocale(localeParam)) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const locale = localeParam as Locale;
  const result = await subscribeNewsletter(email, locale);

  if (!result.ok) {
    const status =
      result.error === "email_not_configured" ? 503 : 400;
    const body: {
      error: string;
      hint?: string;
      config?: { userSet: boolean; passSet: boolean };
    } = { error: result.error };

    if (result.error === "email_not_configured") {
      const { getEmailConfigStatus } = await import("@/lib/email");
      const config = getEmailConfigStatus();
      if (process.env.NODE_ENV === "development") {
        body.config = { userSet: config.userSet, passSet: config.passSet };
        if (!config.userSet && !config.passSet) {
          body.hint =
            "请在 website/.env.local 填写 SMTP_USER（Gmail 地址）和 SMTP_PASS（应用专用密码），然后重启 npm run dev。";
        } else if (!config.passSet) {
          body.hint =
            "SMTP_PASS 未填写。请填入 Gmail 应用专用密码（https://myaccount.google.com/apppasswords），然后重启 dev server。";
        } else if (!config.userSet) {
          body.hint = "SMTP_USER 未填写。请在 .env.local 填入 Gmail 地址，然后重启 dev server。";
        }
      }
    }

    return NextResponse.json(body, { status });
  }

  return NextResponse.json({
    ok: true,
    alreadySubscribed: result.alreadySubscribed,
  });
}

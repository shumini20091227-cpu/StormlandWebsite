import { NextResponse } from "next/server";
import {
  createSessionToken,
  registerUser,
  sessionCookieOptions,
} from "@/lib/auth";

export async function POST(request: Request) {
  let body: { username?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const username = body.username ?? "";
  const password = body.password ?? "";

  const result = await registerUser(username, password);
  if ("error" in result) {
    const status = result.error === "username_taken" ? 409 : 400;
    return NextResponse.json({ error: result.error }, { status });
  }

  const token = await createSessionToken(result.user);
  const response = NextResponse.json({ user: result.user });
  response.cookies.set(sessionCookieOptions(token));
  return response;
}

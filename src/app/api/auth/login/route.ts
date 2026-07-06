import { NextResponse } from "next/server";
import {
  createSessionToken,
  loginUser,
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

  const result = await loginUser(username, password);
  if ("error" in result) {
    return NextResponse.json({ error: result.error }, { status: 401 });
  }

  const token = await createSessionToken(result.user);
  const response = NextResponse.json({ user: result.user });
  response.cookies.set(sessionCookieOptions(token));
  return response;
}

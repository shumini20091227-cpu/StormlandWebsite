import { NextResponse } from "next/server";
import {
  completeCeremony,
  createSessionToken,
  getSessionUser,
  sessionCookieOptions,
} from "@/lib/auth";
import {
  CEREMONY_QUESTION_COUNT,
  isCeremonyChoice,
  scoreCeremonyAnswers,
  type CeremonyChoice,
} from "@/data/sorting-ceremony";

export async function POST(request: Request) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  if (session.ceremonyCompleted) {
    return NextResponse.json({ error: "ceremony_already_done" }, { status: 409 });
  }

  let body: { answers?: string[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const answers = body.answers ?? [];
  if (
    answers.length !== CEREMONY_QUESTION_COUNT ||
    !answers.every((answer) => isCeremonyChoice(answer))
  ) {
    return NextResponse.json({ error: "invalid_answers" }, { status: 400 });
  }

  const collegeId = scoreCeremonyAnswers(answers as CeremonyChoice[]);
  if (!collegeId) {
    return NextResponse.json({ error: "invalid_answers" }, { status: 400 });
  }

  const user = completeCeremony(session.id, collegeId);
  if (!user) {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const token = await createSessionToken(user);
  const response = NextResponse.json({ user, collegeId });
  response.cookies.set(sessionCookieOptions(token));
  return response;
}

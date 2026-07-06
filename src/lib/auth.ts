import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { type CollegeId, isCollegeId, normalizeCollegeId } from "@/data/colleges";
import { getDb, type UserRow } from "./db";

export const SESSION_COOKIE = "stromlands_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

const USERNAME_PATTERN = /^[a-zA-Z0-9_\u4e00-\u9fff]{3,24}$/;
const MIN_PASSWORD_LENGTH = 6;

export type SessionUser = {
  id: number;
  username: string;
  collegeId: CollegeId | null;
  ceremonyCompleted: boolean;
};

export type AuthErrorCode =
  | "invalid_username"
  | "invalid_password"
  | "username_taken"
  | "invalid_credentials"
  | "invalid_college"
  | "ceremony_incomplete"
  | "ceremony_already_done"
  | "invalid_answers";

function sessionSecret() {
  const secret = process.env.SESSION_SECRET;
  if (secret) return new TextEncoder().encode(secret);
  if (process.env.NODE_ENV === "production") {
    throw new Error("SESSION_SECRET is required in production");
  }
  return new TextEncoder().encode("stromlands-dev-session-secret");
}

export function validateUsername(username: string): string | null {
  const trimmed = username.trim();
  if (!USERNAME_PATTERN.test(trimmed)) {
    return null;
  }
  return trimmed;
}

export function validatePassword(password: string): boolean {
  return password.length >= MIN_PASSWORD_LENGTH;
}

export function validateCollegeId(collegeId: string): CollegeId | null {
  return normalizeCollegeId(collegeId);
}

function toSessionUser(user: UserRow): SessionUser {
  const ceremonyCompleted = Boolean(user.ceremony_completed);
  const collegeId = ceremonyCompleted
    ? validateCollegeId(user.college_id ?? "")
    : null;
  return {
    id: user.id,
    username: user.username,
    collegeId,
    ceremonyCompleted,
  };
}

export function findUserByUsername(username: string): UserRow | undefined {
  const db = getDb();
  return db
    .prepare("SELECT * FROM users WHERE username = ? COLLATE NOCASE")
    .get(username) as UserRow | undefined;
}

export function findUserById(id: number): UserRow | undefined {
  const db = getDb();
  return db.prepare("SELECT * FROM users WHERE id = ?").get(id) as
    | UserRow
    | undefined;
}

export async function registerUser(
  username: string,
  password: string
): Promise<{ user: SessionUser } | { error: AuthErrorCode }> {
  const validUsername = validateUsername(username);
  if (!validUsername) {
    return { error: "invalid_username" };
  }
  if (!validatePassword(password)) {
    return { error: "invalid_password" };
  }
  if (findUserByUsername(validUsername)) {
    return { error: "username_taken" };
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const db = getDb();

  try {
    const result = db
      .prepare(
        `INSERT INTO users (username, password_hash, college_id, ceremony_completed)
         VALUES (?, ?, NULL, 0)`
      )
      .run(validUsername, passwordHash);

    return {
      user: {
        id: Number(result.lastInsertRowid),
        username: validUsername,
        collegeId: null,
        ceremonyCompleted: false,
      },
    };
  } catch {
    return { error: "username_taken" };
  }
}

export async function loginUser(
  username: string,
  password: string
): Promise<{ user: SessionUser } | { error: AuthErrorCode }> {
  const validUsername = validateUsername(username);
  if (!validUsername || !validatePassword(password)) {
    return { error: "invalid_credentials" };
  }

  const user = findUserByUsername(validUsername);
  if (!user) {
    return { error: "invalid_credentials" };
  }

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) {
    return { error: "invalid_credentials" };
  }

  return { user: toSessionUser(user) };
}

export function completeCeremony(
  userId: number,
  collegeId: CollegeId
): SessionUser | null {
  const db = getDb();
  const user = findUserById(userId);
  if (!user) return null;
  if (user.ceremony_completed) {
    return toSessionUser(user);
  }

  db.prepare(
    `UPDATE users
     SET college_id = ?, ceremony_completed = 1
     WHERE id = ?`
  ).run(collegeId, userId);

  const updated = findUserById(userId);
  return updated ? toSessionUser(updated) : null;
}

export async function createSessionToken(user: SessionUser): Promise<string> {
  return new SignJWT({
    sub: String(user.id),
    username: user.username,
    collegeId: user.collegeId,
    ceremonyCompleted: user.ceremonyCompleted,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(sessionSecret());
}

export async function verifySessionToken(
  token: string
): Promise<SessionUser | null> {
  try {
    const { payload } = await jwtVerify(token, sessionSecret());
    const id = Number(payload.sub);
    const username = payload.username;
    if (!id || typeof username !== "string") return null;

    // Prefer live DB state so ceremony completion is reflected immediately
    const row = findUserById(id);
    if (row) return toSessionUser(row);

    const ceremonyCompleted = Boolean(payload.ceremonyCompleted);
    const collegeId =
      ceremonyCompleted &&
      typeof payload.collegeId === "string" &&
      isCollegeId(payload.collegeId)
        ? payload.collegeId
        : null;

    return { id, username, collegeId, ceremonyCompleted };
  } catch {
    return null;
  }
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export function sessionCookieOptions(token: string) {
  return {
    name: SESSION_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  };
}

export function clearSessionCookieOptions() {
  return {
    name: SESSION_COOKIE,
    value: "",
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  };
}

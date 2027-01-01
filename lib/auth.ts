import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

// Sign-in is configured only through environment variables (see docs/ops-sign-in.md).
// Nothing secret belongs in this file: the repository is public. Anything missing means "locked", never "open".
const SESSION_SECRET = "OPS_SESSION_SECRET";

function key(): Uint8Array {
  const secret = process.env[SESSION_SECRET];
  if (!secret || secret.length < 32) throw new Error(`${SESSION_SECRET} is not set`);
  return new TextEncoder().encode(secret);
}

const cookieName = "sasha_ops";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  aliases: string[];
  title: string;
  role: "admin" | "ops";
  /** Environment variable holding this person's password hash. */
  hashVar: string;
};

const OPERATOR_ACCOUNTS: AuthUser[] = [
  {
    id: "admin-sasha",
    name: "Operations Administrator",
    email: "info@sashagc.com",
    aliases: ["info@sashagc.com", "admin", "administrator"],
    title: "Central Operations Desk",
    role: "admin",
    hashVar: "OPS_ADMIN_HASH",
  },
  {
    id: "amzad-ali",
    name: "Amzad Ali",
    email: "amzad@sashagc.com",
    aliases: ["amzad@sashagc.com", "amzad", "amzad.ali", "amzad ali", "amjad", "amjad ali"],
    title: "Director – Indian Operations & Mobilization",
    role: "ops",
    hashVar: "OPS_AMZAD_HASH",
  },
  {
    id: "mohammad-naushad",
    name: "Mohammad Naushad",
    email: "naushad@sashagc.com",
    aliases: ["naushad@sashagc.com", "naushad", "m.naushad", "mohammad naushad", "muhammad naushad"],
    title: "Managing Director (MD)",
    role: "ops",
    hashVar: "OPS_NAUSHAD_HASH",
  },
];

/** Hashes are stored base64-encoded, so the "$" signs in bcrypt survive .env files and dashboards. */
function readHash(name: string): string | null {
  const hash = Buffer.from(process.env[name] || "", "base64").toString("utf8");
  return /^\$2[aby]\$\d\d\$.{53}$/.test(hash) ? hash : null;
}

/** False until the session secret and at least one password are set. */
export function signInConfigured(): boolean {
  return (process.env[SESSION_SECRET]?.length ?? 0) >= 32 && OPERATOR_ACCOUNTS.some((a) => readHash(a.hashVar));
}

export async function signIn(identifier: string, password: string): Promise<boolean> {
  const cleanId = (identifier || "").trim().toLowerCase();
  if (!cleanId || !password || !signInConfigured()) return false;

  // Find matching account by email or alias
  const account = OPERATOR_ACCOUNTS.find(
    (u) => u.email.toLowerCase() === cleanId || u.aliases.map((a) => a.toLowerCase()).includes(cleanId)
  );

  if (!account) return false;

  const hash = readHash(account.hashVar);
  if (!hash || !(await bcrypt.compare(password, hash))) return false;

  const token = await new SignJWT({
    role: account.role,
    userId: account.id,
    name: account.name,
    email: account.email,
    title: account.title,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("12h")
    .sign(key());

  (await cookies()).set(cookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 12,
  });

  return true;
}

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  title: string;
  role: string;
};

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key());
    return {
      id: (payload.userId as string) || "ops-user",
      name: (payload.name as string) || "Operations Officer",
      email: (payload.email as string) || "info@sashagc.com",
      title: (payload.title as string) || "Operations Desk",
      role: (payload.role as string) || "ops",
    };
  } catch {
    return null;
  }
}

export async function isAuthed(): Promise<boolean> {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return false;
  try {
    await jwtVerify(token, key());
    return true;
  } catch {
    return false;
  }
}

export async function signOut() {
  (await cookies()).delete(cookieName);
}

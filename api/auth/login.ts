import bcrypt from "bcryptjs";
import { users } from "../../server/db.js";
import { error, json, notConfigured, readJson, sessionCookie } from "../../server/auth.js";

export async function POST(req: Request) {
  const off = notConfigured();
  if (off) return off;

  const body = await readJson<{ email?: string; password?: string }>(req, 5_000);
  const email = String(body?.email ?? "").trim().toLowerCase();
  const password = String(body?.password ?? "");
  if (!email || !password) return error("invalid_credential", 400);

  const user = await (await users()).findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) return error("invalid_credential", 401);

  return json({ user: { name: user.name, email: user.email }, progress: user.progress }, 200, {
    "set-cookie": await sessionCookie(user._id.toHexString()),
  });
}

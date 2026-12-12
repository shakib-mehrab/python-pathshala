import bcrypt from "bcryptjs";
import { users } from "../../server/db.js";
import { EMAIL_RE, error, json, notConfigured, readJson, sessionCookie } from "../../server/auth.js";

export async function POST(req: Request) {
  const off = notConfigured();
  if (off) return off;

  const body = await readJson<{ name?: string; email?: string; password?: string }>(req, 5_000);
  const name = String(body?.name ?? "").trim().slice(0, 60);
  const email = String(body?.email ?? "").trim().toLowerCase();
  const password = String(body?.password ?? "");

  if (!name) return error("missing_name", 400);
  if (!EMAIL_RE.test(email)) return error("invalid_email", 400);
  if (password.length < 6) return error("weak_password", 400);
  if (password.length > 200) return error("invalid_password", 400);

  const col = await users();
  if (await col.findOne({ email }, { projection: { _id: 1 } })) return error("email_in_use", 409);

  const now = new Date();
  try {
    const { insertedId } = await col.insertOne({
      email,
      name,
      passwordHash: await bcrypt.hash(password, 10),
      progress: null,
      createdAt: now,
      updatedAt: now,
    } as never);
    return json({ user: { name, email }, progress: null }, 201, {
      "set-cookie": await sessionCookie(insertedId.toHexString()),
    });
  } catch (e) {
    if ((e as { code?: number }).code === 11000) return error("email_in_use", 409);
    throw e;
  }
}

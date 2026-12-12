import { ObjectId, users } from "../server/db.js";
import { error, json, notConfigured, readJson, userIdFrom } from "../server/auth.js";

type Incoming = {
  name?: unknown;
  nameEn?: unknown;
  done?: unknown;
  code?: unknown;
  streak?: unknown;
};

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

/** Saves the logged-in student's progress. */
export async function PUT(req: Request) {
  const off = notConfigured();
  if (off) return off;

  const id = await userIdFrom(req);
  if (!id || !ObjectId.isValid(id)) return error("signed_out", 401);

  const p = await readJson<Incoming>(req);
  if (!p || !isObj(p.done) || !isObj(p.code) || !isObj(p.streak)) return error("bad_progress", 400);

  const progress = {
    name: String(p.name ?? "").slice(0, 60),
    nameEn: String(p.nameEn ?? "").slice(0, 80),
    done: p.done,
    code: p.code,
    streak: p.streak,
  };
  await (await users()).updateOne({ _id: new ObjectId(id) }, { $set: { progress, updatedAt: new Date() } });
  return json({ ok: true });
}

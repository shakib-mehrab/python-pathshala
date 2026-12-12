import { ObjectId, users } from "../server/db.js";
import { error, json, notConfigured, userIdFrom } from "../server/auth.js";

/** Who is logged in, plus their saved progress. */
export async function GET(req: Request) {
  const off = notConfigured();
  if (off) return off;

  const id = await userIdFrom(req);
  if (!id || !ObjectId.isValid(id)) return error("signed_out", 401);
  const user = await (await users()).findOne(
    { _id: new ObjectId(id) },
    { projection: { name: 1, email: 1, progress: 1 } },
  );
  if (!user) return error("signed_out", 401);
  return json({ user: { name: user.name, email: user.email }, progress: user.progress });
}

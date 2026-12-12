import { clearCookie, json } from "../../server/auth.js";

export async function POST() {
  return json({ ok: true }, 200, { "set-cookie": clearCookie() });
}

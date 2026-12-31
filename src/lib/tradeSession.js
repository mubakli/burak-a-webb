import "server-only";

import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import TradeSession from "../models/TradeSession";

const COOKIE_NAME = "trade_session";
const SESSION_HOURS = 24;

const hash = (token) => createHash("sha256").update(token).digest("hex");

/** Signs the user in on this browser. Only the token's hash is stored. */
export async function createTradeSession(userId) {
  const token = randomBytes(32).toString("base64url");
  const now = Date.now();

  await TradeSession.deleteMany({ userId, expiresAt: { $lte: new Date(now) } });
  await TradeSession.create({
    tokenHash: hash(token),
    userId,
    expiresAt: new Date(now + SESSION_HOURS * 60 * 60 * 1000),
  });

  // No maxAge: like the page itself, the sign-in ends with the browser session.
  (await cookies()).set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/portfolio",
  });
}

/** The signed-in user's id, or null. Needs an open database connection. */
export async function getTradeUserId() {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return null;

  const session = await TradeSession.findOne({
    tokenHash: hash(token),
    expiresAt: { $gt: new Date() },
  }).lean();
  return session?.userId ?? null;
}

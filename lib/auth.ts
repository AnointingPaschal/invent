import { createHmac, timingSafeEqual } from "node:crypto";

const encoder = new TextEncoder();

function getSecret() {
  return process.env.AUTH_TOKEN_SECRET ?? "development-only-token-secret";
}

function base64Url(input: string | Uint8Array) {
  const buffer = typeof input === "string" ? Buffer.from(input) : Buffer.from(input);
  return buffer.toString("base64url");
}

export function signSession(payload: Record<string, string>) {
  const body = base64Url(JSON.stringify({ ...payload, exp: Date.now() + 1000 * 60 * 60 * 12 }));
  const signature = createHmac("sha256", getSecret()).update(body).digest("base64url");
  return `${body}.${signature}`;
}

export function verifySession(token: string) {
  const [body, signature] = token.split(".");
  if (!body || !signature) {
    return null;
  }

  const expected = createHmac("sha256", getSecret()).update(body).digest("base64url");
  const providedBytes = encoder.encode(signature);
  const expectedBytes = encoder.encode(expected);

  if (providedBytes.length !== expectedBytes.length || !timingSafeEqual(providedBytes, expectedBytes)) {
    return null;
  }

  const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as { exp: number };
  if (payload.exp < Date.now()) {
    return null;
  }

  return payload;
}

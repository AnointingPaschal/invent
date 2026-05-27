import { verifySession } from "@/lib/auth";

export function getBearerSession(request: Request) {
  const header = request.headers.get("authorization");
  const token = header?.startsWith("Bearer ") ? header.slice("Bearer ".length) : null;

  if (!token) {
    return null;
  }

  return verifySession(token);
}

import { NextRequest } from "next/server";

export function isAuthorized(req: NextRequest): boolean {
  const token = req.cookies.get("admin_token")?.value;
  if (!token) return false;
  try {
    const [password] = Buffer.from(token, "base64").toString().split(":");
    return password === process.env.ADMIN_PASSWORD;
  } catch {
    return false;
  }
}

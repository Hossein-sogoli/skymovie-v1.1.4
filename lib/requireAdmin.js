import { getServerSession } from "next-auth/next";
import { authOptions } from "@/auth";

export async function requireAdmin(req, res) {
  const session = await getServerSession(req, res, authOptions);

  if (!session) {
    res.status(401).json({ error: "احراز هویت نشده. لطفاً وارد شوید." });
    return null;
  }

  if (session.user?.role !== "admin") {
    res.status(403).json({ error: "دسترسی غیرمجاز. فقط ادمین." });
    return null;
  }

  return session;
}
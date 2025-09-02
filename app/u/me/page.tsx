// ---------- File: apps/app/app/u/me/page.tsx ----------
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function MeRedirect() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");
  const handle = (session.user as any).handle || "me";
  redirect(`/u/${handle}`);
}

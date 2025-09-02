// ---------- File: apps/app/app/u/[handle]/page.tsx ----------
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Image from "next/image";
import Link from "next/link";
import ProfileClient from "./profile-client";

export default async function ProfilePage({ params }: { params: { handle: string } }) {
  const session = await getServerSession(authOptions);
  const me = session?.user as any | undefined;

  return (
    <main className="min-h-screen bg-white text-black">
      <div className="h-1 w-full bg-black" />

      <section className="mx-auto max-w-5xl px-4 py-10">
        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 overflow-hidden rounded-full border border-black/10">
            {me?.image ? (
              // next/image for caching; fallback circle if missing
              <Image src={me.image} alt="avatar" fill sizes="64px" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-black/5 text-sm">{params.handle[0]?.toUpperCase() || "U"}</div>
            )}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{params.handle}</h1>
            <p className="text-sm text-black/60">Public profile preview (mock)</p>
          </div>
          <div className="ml-auto">
            <Link href="/login" className="rounded-full border border-black px-4 py-2 text-sm font-semibold hover:bg-black hover:text-white">Switch account</Link>
          </div>
        </div>

        {/* Client block renders build state + mock metrics */}
        <ProfileClient handle={params.handle} isMe={me?.handle === params.handle} avatarUrl={me?.image} />
      </section>
    </main>
  );
}

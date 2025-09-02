// ---------- File: apps/app/app/login/page.tsx ----------
"use client";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <div className="h-1 w-full bg-black" />
      <section className="mx-auto max-w-md px-4 py-16">
        <h1 className="text-3xl font-extrabold">Sign in to preview your profile</h1>
        <p className="mt-2 text-sm text-black/70">
          This is a mock flow: we’ll use your GitHub to seed a profile and show a simulated build status.
        </p>
        <button
          onClick={() => signIn("github", { callbackUrl: "/u/me" })}
          className="mt-6 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white hover:translate-y-0.5 active:translate-y-1"
        >
          Continue with GitHub
        </button>
      </section>
    </main>
  );
}

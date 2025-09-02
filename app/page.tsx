// ---------- File: apps/app/app/page.tsx ----------
import { redirect } from "next/navigation";
export default function Home() {
  // For the mock, just redirect to login
  redirect("/login");
}





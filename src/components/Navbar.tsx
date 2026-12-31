
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "@/lib/auth-client";

const Navbar = () => {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const handleLogout = async () => {
    await signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-green-100 bg-[#1B5E35]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-3xl">🌱</span>
          <span className="text-2xl font-extrabold tracking-tight text-white">
            Farm<span className="text-[#F5C842]">ora</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-sm font-semibold text-[#F5C842]">
            Home
          </Link>

          <Link
            href="/batches"
            className="text-sm font-medium text-white transition hover:text-[#F5C842]"
          >
            Explore Batches
          </Link>

          <Link
            href="/ai-assistant"
            className="text-sm font-medium text-white transition hover:text-[#F5C842]"
          >
            🤖 AI Assistant
          </Link>

          <Link
            href="/about"
            className="text-sm font-medium text-white transition hover:text-[#F5C842]"
          >
            About Us
          </Link>

          <Link
            href="/contact"
            className="text-sm font-medium text-white transition hover:text-[#F5C842]"
          >
            Contact
          </Link>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          {isPending ? (
            <span className="text-sm text-white">Loading...</span>
          ) : session?.user ? (
            <>
              <Link
                href="/profile"
                className="rounded-full border border-white/50 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-[#1B5E35]"
              >
                My Profile
              </Link>

              <button
                onClick={handleLogout}
                className="rounded-full bg-[#F5C842] px-5 py-2.5 text-sm font-bold text-[#1B5E35] transition hover:bg-[#ffda62]"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden rounded-full border border-white/50 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-[#1B5E35] sm:inline-flex"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-full bg-[#F5C842] px-5 py-2.5 text-sm font-bold text-[#1B5E35] transition hover:bg-[#ffda62]"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

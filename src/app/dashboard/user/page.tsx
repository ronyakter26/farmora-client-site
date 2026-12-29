
"use client";

import Link from "next/link";
import { useSession } from "@/lib/auth-client";

export default function UserDashboard() {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-green-700">Loading dashboard...</p>
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Link href="/login" className="rounded-lg bg-green-700 px-6 py-3 text-white">
          Please Login
        </Link>
      </div>
    );
  }

  if ((session.user.role || "user") !== "user") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <h2 className="text-xl font-bold text-red-700">
          Access Denied
        </h2>
        <p>You are not authorized to access this dashboard.</p>
        <Link href="/" className="text-green-700 underline">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFFDF3] px-5 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 rounded-2xl bg-[#1B5E35] p-8 text-white">
          <p className="text-green-100">User Dashboard</p>
          <h1 className="mt-2 text-3xl font-bold">
            Welcome, {session.user.name}!
          </h1>
          <p className="mt-3 text-green-100">
            Manage your Farmora account, orders and payments.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/dashboard/user/orders"
            className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="text-3xl">📦</div>
            <h2 className="mt-4 text-xl font-bold text-green-800">
              My Orders
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              View and manage your batch orders.
            </p>
            <p className="mt-4 font-semibold text-green-700">
              View Orders →
            </p>
          </Link>

          <Link
            href="/dashboard/user/payments"
            className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="text-3xl">💳</div>
            <h2 className="mt-4 text-xl font-bold text-green-800">
              My Payments
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Check your payment history.
            </p>
            <p className="mt-4 font-semibold text-green-700">
              View Payments →
            </p>
          </Link>

          <Link
            href="/dashboard/profile"
            className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="text-3xl">👤</div>
            <h2 className="mt-4 text-xl font-bold text-green-800">
              My Profile
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              View and update your account information.
            </p>
            <p className="mt-4 font-semibold text-green-700">
              View Profile →
            </p>
          </Link>
        </div>

        <div className="mt-8 rounded-2xl border border-green-100 bg-white p-6">
          <h2 className="text-xl font-bold text-green-800">
            Explore Farmora
          </h2>
          <p className="mt-2 text-gray-600">
            Discover fresh agricultural products directly from farmers.
          </p>
          <Link
            href="/batches"
            className="mt-5 inline-block rounded-full bg-[#1B5E35] px-6 py-3 font-semibold text-white transition hover:bg-[#65A843]"
          >
            Explore Batches
          </Link>
        </div>
      </div>
    </main>
  );
}

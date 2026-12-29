
"use client";

import Link from "next/link";
import { useSession } from "@/lib/auth-client";

export default function OperatorDashboard() {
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
        <Link
          href="/login"
          className="rounded-lg bg-green-700 px-6 py-3 text-white"
        >
          Please Login
        </Link>
      </div>
    );
  }

  if (session.user.role !== "operator") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <h2 className="text-xl font-bold text-red-700">Access Denied</h2>
        <p>You are not authorized to access this dashboard.</p>
        <Link href="/" className="text-green-700 underline">
          Back to Home
        </Link>
      </div>
    );
  }

  const isVerified = session.user.isVerified === true;

  return (
    <main className="min-h-screen bg-[#FFFDF3] px-5 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 rounded-2xl bg-[#1B5E35] p-8 text-white">
          <p className="text-green-100">Operator Dashboard</p>

          <h1 className="mt-2 text-3xl font-bold">
            Welcome, {session.user.name}!
          </h1>

          <p className="mt-3 text-green-100">
            Manage your farm, batches and orders with Farmora.
          </p>
        </div>

        {!isVerified && (
          <div className="mb-8 rounded-xl border border-yellow-300 bg-yellow-50 p-5">
            <h2 className="text-lg font-bold text-yellow-800">
              Waiting for Admin Verification
            </h2>
            <p className="mt-2 text-sm text-yellow-700">
              Your operator account is waiting for admin approval.
              You can access your dashboard, but you cannot add new
              batches until your account is verified.
            </p>
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/dashboard/operator/my-batches"
            className="rounded-xl border border-green-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-4 text-3xl">🌾</div>
            <h2 className="text-xl font-bold text-green-900">
              My Batches
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              View and manage your agricultural batches.
            </p>
            <p className="mt-5 font-semibold text-green-700">
              View Batches →
            </p>
          </Link>

          {isVerified ? (
            <Link
              href="/dashboard/operator/add-batch"
              className="rounded-xl border border-green-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 text-3xl">➕</div>
              <h2 className="text-xl font-bold text-green-900">
                Add New Batch
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Add your fresh agricultural products.
              </p>
              <p className="mt-5 font-semibold text-green-700">
                Add Batch →
              </p>
            </Link>
          ) : (
            <div className="cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 p-6 opacity-70">
              <div className="mb-4 text-3xl">🔒</div>
              <h2 className="text-xl font-bold text-gray-600">
                Add New Batch
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Available after admin verification.
              </p>
            </div>
          )}

          <Link
            href="/dashboard/profile"
            className="rounded-xl border border-green-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-4 text-3xl">👤</div>
            <h2 className="text-xl font-bold text-green-900">
              My Profile
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              View and update your account information.
            </p>
            <p className="mt-5 font-semibold text-green-700">
              View Profile →
            </p>
          </Link>
        </div>

        <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-green-900">
            Grow with Farmora 🌱
          </h2>
          <p className="mt-2 text-gray-600">
            Connect with customers and share your fresh harvest
            directly through Farmora.
          </p>
          <Link
            href="/batches"
            className="mt-5 inline-block rounded-lg bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800"
          >
            Explore All Batches
          </Link>
        </div>
      </div>
    </main>
  );
}


"use client";

import { useSession } from "@/lib/auth-client";
import Link from "next/link";

export default function ProfilePage() {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-lg text-green-700">Loading profile...</p>
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">
          Please Login First
        </h2>
        <Link
          href="/login"
          className="rounded-lg bg-green-700 px-6 py-3 font-semibold text-white"
        >
          Go to Login
        </Link>
      </div>
    );
  }

  const user = session.user;
  const role = user.role || "user";

  return (
    <main className="min-h-screen bg-green-50 px-5 py-12">
      <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl">
            👤
          </div>

          <h1 className="text-3xl font-bold text-green-800">
            My Profile
          </h1>
          <p className="mt-2 text-gray-500">
            Welcome to your Farmora account
          </p>
        </div>

        <div className="space-y-4">
          <div className="rounded-lg bg-green-50 p-4">
            <p className="text-sm text-gray-500">Full Name</p>
            <p className="mt-1 font-semibold text-gray-800">
              {user.name || "Not available"}
            </p>
          </div>

          <div className="rounded-lg bg-green-50 p-4">
            <p className="text-sm text-gray-500">Email Address</p>
            <p className="mt-1 font-semibold text-gray-800">
              {user.email}
            </p>
          </div>

          <div className="rounded-lg bg-green-50 p-4">
            <p className="text-sm text-gray-500">Account Type</p>
            <p className="mt-1 font-semibold capitalize text-green-800">
              {role}
            </p>
          </div>

          <div className="rounded-lg bg-green-50 p-4">
            <p className="text-sm text-gray-500">Phone Number</p>
            <p className="mt-1 font-semibold text-gray-800">
              {user.phone || "Not available"}
            </p>
          </div>

          <div className="rounded-lg bg-green-50 p-4">
            <p className="text-sm text-gray-500">District</p>
            <p className="mt-1 font-semibold text-gray-800">
              {user.district || "Not available"}
            </p>
          </div>

          {role === "operator" && (
            <>
              <div className="rounded-lg bg-green-50 p-4">
                <p className="text-sm text-gray-500">Farm/Group Name</p>
                <p className="mt-1 font-semibold text-gray-800">
                  {user.farmName || "Not available"}
                </p>
              </div>

              <div className="rounded-lg bg-green-50 p-4">
                <p className="text-sm text-gray-500">Verification Status</p>
                <p className="mt-1 font-semibold text-orange-600">
                  {user.isVerified ? "Verified" : "Waiting for Admin Verification"}
                </p>
              </div>
            </>
          )}

          <div className="rounded-lg bg-green-50 p-4">
            <p className="text-sm text-gray-500">Address</p>
            <p className="mt-1 font-semibold text-gray-800">
              {user.address || "Not available"}
            </p>
          </div>
        </div>

        <Link
          href="/batches"
          className="mt-8 block rounded-lg bg-green-700 py-3 text-center font-semibold text-white transition hover:bg-green-800"
        >
          Explore Batches
        </Link>
      </div>
    </main>
  );
}

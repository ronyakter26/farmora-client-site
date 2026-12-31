
"use client";

import Link from "next/link";
import { useSession } from "@/lib/auth-client";

export default function AdminDashboard() {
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

  if (session.user.role !== "admin") {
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

  const adminMenus = [
    {
      icon: "👥",
      title: "Manage Users",
      description: "View and manage registered users.",
      href: "/dashboard/admin/users",
    },
    {
      icon: "🚜",
      title: "Manage Operators",
      description: "Verify and manage farm operators.",
      href: "/dashboard/admin/operators",
    },
    {
      icon: "🌾",
      title: "Manage Crops",
      description: "Manage agricultural crop information.",
      href: "/dashboard/admin/crops",
    },
    {
      icon: "📦",
      title: "Manage Batches",
      description: "View and manage all agricultural batches.",
      href: "/dashboard/admin/batches",
    },
    {
      icon: "🛒",
      title: "Manage Orders",
      description: "Monitor and manage customer orders.",
      href: "/dashboard/admin/orders",
    },
    {
      icon: "💳",
      title: "Manage Payments",
      description: "View payment records and transactions.",
      href: "/dashboard/admin/payments",
    },
  ];

  return (
    <main className="min-h-screen bg-[#FFFDF3] px-5 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 rounded-2xl bg-[#1B5E35] p-8 text-white">
          <p className="text-green-100">Farmora Administration</p>

          <h1 className="mt-2 text-3xl font-bold">
            Welcome, {session.user.name}!
          </h1>

          <p className="mt-3 text-green-100">
            Manage users, operators, crops, batches, orders and payments.
          </p>

          <div className="mt-5 inline-block rounded-full bg-green-800 px-4 py-2 text-sm font-semibold">
            Administrator
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-green-900">
            Administration Panel
          </h2>
          <p className="mt-2 text-gray-600">
            Select a section to manage your Farmora platform.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {adminMenus.map((menu) => (
            <Link
              key={menu.href}
              href={menu.href}
              className="rounded-xl border border-green-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 text-3xl">{menu.icon}</div>

              <h3 className="text-xl font-bold text-green-900">
                {menu.title}
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                {menu.description}
              </p>

              <p className="mt-5 font-semibold text-green-700">
                Manage →
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-green-900">
            Farmora Admin 🌱
          </h2>
          <p className="mt-2 text-gray-600">
            Monitor platform activities and manage the agricultural
            marketplace from one place.
          </p>

          <Link
            href="/"
            className="mt-5 inline-block rounded-lg bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800"
          >
            Visit Website
          </Link>
        </div>
      </div>
    </main>
  );
}

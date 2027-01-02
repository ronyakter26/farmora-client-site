
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";

interface Order {
  _id: string;
  quantityKg: number;
  totalAmount: number;
  status: string;
  paymentStatus: string;
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function UserDashboard() {
  const { data: session, isPending } = useSession();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isPending || !session?.user) return;

    let cancelled = false;

    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL.replace(/\/$/, "")}/api/orders/my-orders`,
          {
            method: "GET",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to load orders");
        }

        if (!cancelled) {
          setOrders(Array.isArray(result.data) ? result.data : []);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong"
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchOrders();

    return () => {
      cancelled = true;
    };
  }, [isPending, session?.user?.id]);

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

  const totalOrders = orders.length;

  const activeOrders = orders.filter((order) =>
    ["confirmed", "dispatched"].includes(
      order.status?.toLowerCase()
    )
  ).length;

  const totalKg = orders.reduce(
    (sum, order) => sum + Number(order.quantityKg || 0),
    0
  );

  const totalSpent = orders.reduce((sum, order) => {
    return order.paymentStatus?.toLowerCase() === "paid"
      ? sum + Number(order.totalAmount || 0)
      : sum;
  }, 0);

  const stats = [
    {
      title: "Total Orders",
      value: totalOrders.toString(),
      icon: "📦",
      description: "All your orders",
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Active Orders",
      value: activeOrders.toString(),
      icon: "🚚",
      description: "Confirmed + Dispatched",
      color: "bg-orange-50 text-orange-700",
    },
    {
      title: "Total Kg Purchased",
      value: `${totalKg.toLocaleString()} kg`,
      icon: "🌾",
      description: "Total purchased quantity",
      color: "bg-green-50 text-green-700",
    },
    {
      title: "Total Spent",
      value: `৳${totalSpent.toLocaleString("en-BD")}`,
      icon: "💰",
      description: "Successfully paid amount",
      color: "bg-purple-50 text-purple-700",
    },
  ];

  return (
    <main className="min-h-screen bg-[#FFFDF3] px-5 py-10">
      <div className="mx-auto max-w-6xl">

        {/* Welcome Section */}
        <div className="mb-8 rounded-2xl bg-[#1B5E35] p-8 text-white">
          <p className="text-green-100">User Dashboard</p>

          <h1 className="mt-2 text-3xl font-bold">
            Welcome, {session.user.name}!
          </h1>

          <p className="mt-3 text-green-100">
            Manage your Farmora account, orders and payments.
          </p>
        </div>

        {/* Dashboard Statistics */}
        <div className="mb-8">
          <h2 className="mb-5 text-2xl font-bold text-green-900">
            Dashboard Overview
          </h2>

          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.title}
                className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-500">
                    {stat.title}
                  </p>

                  <span className="text-3xl">
                    {stat.icon}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold text-gray-900">
                  {loading ? "..." : stat.value}
                </h3>

                <p className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${stat.color}`}>
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Cards */}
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
            href="/profile"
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

        {/* Explore Farmora */}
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

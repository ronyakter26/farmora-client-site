"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface Order {
  _id: string;
  userName: string;
  userEmail: string;
  batchTitle: string;
  cropName: string;
  quantityKg: number;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  tranId: string;
  createdAt: string;
}

const orderStatuses = [
  "pending",
  "confirmed",
  "dispatched",
  "delivered",
  "cancelled",
  "failed",
];

export default function AdminOrdersPage() {
  const { data: session, isPending } = useSession();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [paymentStatus, setPaymentStatus] = useState("all");
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({
        search,
        status,
        paymentStatus,
      });

      const response = await fetch(
        `${apiUrl}/api/orders?${params.toString()}`,
        { credentials: "include" }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to load orders");
      }

      setOrders(data.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session?.user?.role === "admin") {
      fetchOrders();
    }
  }, [session, search, status, paymentStatus]);

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      setUpdatingId(orderId);

      const response = await fetch(
        `${apiUrl}/api/orders/${orderId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ status: newStatus }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to update order");
      }

      await fetchOrders();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Update failed");
    } finally {
      setUpdatingId("");
    }
  };

  if (isPending) {
    return <div className="p-8">Loading...</div>;
  }

  if (!session || session.user.role !== "admin") {
    return <div className="p-8 text-red-500">Access denied. Admin only.</div>;
  }

  return (
    <div className="space-y-6 p-4 md:p-8">
      <div>
        <h1 className="text-2xl font-bold">Manage Orders</h1>
        <p className="text-gray-500">
          View and manage all customer orders in Farmora.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border p-5">
          <p className="text-sm text-gray-500">Total Orders</p>
          <h2 className="mt-2 text-3xl font-bold">{orders.length}</h2>
        </div>

        <div className="rounded-xl border p-5">
          <p className="text-sm text-gray-500">Pending Orders</p>
          <h2 className="mt-2 text-3xl font-bold">
            {orders.filter((order) => order.status === "pending").length}
          </h2>
        </div>

        <div className="rounded-xl border p-5">
          <p className="text-sm text-gray-500">Delivered Orders</p>
          <h2 className="mt-2 text-3xl font-bold">
            {orders.filter((order) => order.status === "delivered").length}
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <input
          type="text"
          placeholder="Search customer, batch, email or transaction..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-lg border px-4 py-3"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border px-4 py-3"
        >
          <option value="all">All Order Status</option>
          {orderStatuses.map((item) => (
            <option key={item} value={item}>
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </option>
          ))}
        </select>

        <select
          value={paymentStatus}
          onChange={(e) => setPaymentStatus(e.target.value)}
          className="rounded-lg border px-4 py-3"
        >
          <option value="all">All Payment Status</option>
          <option value="unpaid">Unpaid</option>
          <option value="paid">Paid</option>
          <option value="refund_pending">Refund Pending</option>
          <option value="refunded">Refunded</option>
        </select>
      </div>

      {loading ? (
        <p className="py-8 text-center">Loading orders...</p>
      ) : error ? (
        <p className="rounded-lg bg-red-50 p-4 text-red-600">{error}</p>
      ) : orders.length === 0 ? (
        <p className="rounded-lg border p-8 text-center text-gray-500">
          No orders found.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4">#</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Batch / Crop</th>
                <th className="p-4">Quantity</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Transaction ID</th>
                <th className="p-4">Order Status</th>
                <th className="p-4">Date</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order, index) => (
                <tr key={order._id} className="border-t">
                  <td className="p-4">{index + 1}</td>

                  <td className="p-4">
                    <p className="font-semibold">{order.userName}</p>
                    <p className="text-gray-500">{order.userEmail}</p>
                  </td>

                  <td className="p-4">
                    <p className="font-semibold">{order.batchTitle}</p>
                    <p className="text-gray-500">{order.cropName}</p>
                  </td>

                  <td className="p-4">{order.quantityKg} kg</td>

                  <td className="p-4 font-semibold">
                    ৳{order.totalAmount}
                  </td>

                  <td className="p-4 capitalize">
                    {order.paymentStatus.replace("_", " ")}
                  </td>

                  <td className="p-4 text-xs">{order.tranId}</td>

                  <td className="p-4">
                    <select
                      value={order.status}
                      disabled={updatingId === order._id}
                      onChange={(e) =>
                        handleStatusChange(order._id, e.target.value)
                      }
                      className="rounded-lg border px-2 py-2 capitalize"
                    >
                      {orderStatuses.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    {updatingId === order._id && (
                      <p className="mt-1 text-xs text-gray-500">Updating...</p>
                    )}
                  </td>

                  <td className="p-4">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
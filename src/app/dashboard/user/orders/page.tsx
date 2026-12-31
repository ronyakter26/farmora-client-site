
"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";

interface Order {
  _id: string;
  batchTitle: string;
  cropName: string;
  quantityKg: number;
  pricePerKg: number;
  deliveryCharge: number;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  tranId: string;
  createdAt: string;
  batchId?: {
    image?: string;
    farmName?: string;
    harvestDate?: string;
  } | null;
}

const filters = [
  "All",
  "Confirmed",
  "Dispatched",
  "Delivered",
  "Cancelled",
  "Failed",
];

export default function UserOrdersPage() {
  const { data: session, isPending } = useSession();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [payingOrderId, setPayingOrderId] = useState("");

  useEffect(() => {
    if (isPending) return;

    if (!session) {
      setLoading(false);
      setError("Please login to view your orders.");
      return;
    }

    const fetchOrders = async () => {
      try {
        const apiUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

        const response = await fetch(
          `${apiUrl}/api/orders/my-orders`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to load orders");
        }

        setOrders(result.data || []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [session, isPending]);

  const handlePayment = async (orderId: string) => {
    try {
      setError("");
      setPayingOrderId(orderId);

      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

      const response = await fetch(`${apiUrl}/api/payments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ orderId }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Payment initialization failed");
      }

      const gatewayPageURL = result.data?.gatewayPageURL;

      if (!gatewayPageURL) {
        throw new Error("Payment gateway URL was not returned.");
      }

      window.location.assign(gatewayPageURL);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Payment failed. Please try again."
      );
      setPayingOrderId("");
    }
  };

  const filteredOrders =
    activeFilter === "All"
      ? orders
      : orders.filter(
          (order) =>
            order.status.toLowerCase() === activeFilter.toLowerCase()
        );

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "confirmed":
        return "bg-blue-100 text-blue-700";
      case "dispatched":
        return "bg-purple-100 text-purple-700";
      case "delivered":
        return "bg-green-100 text-green-700";
      case "cancelled":
      case "failed":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  if (isPending || loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-gray-500">Loading your orders...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
          My Orders
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Track and manage all your crop orders.
        </p>
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              activeFilter === filter
                ? "bg-green-700 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-green-50"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white px-5 py-16 text-center">
          <div className="mb-3 text-4xl">📦</div>
          <h2 className="text-lg font-semibold text-gray-700">
            No orders found
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            {orders.length === 0
              ? "You haven't placed any orders yet."
              : "No orders match this filter."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div
              key={order._id}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
            >
              <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                {order.batchId?.image ? (
                  <img
                    src={order.batchId.image}
                    alt={order.batchTitle}
                    className="h-24 w-full rounded-lg object-cover sm:w-32"
                  />
                ) : (
                  <div className="flex h-24 w-full items-center justify-center rounded-lg bg-green-50 text-3xl sm:w-32">
                    🌾
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {order.batchTitle}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {order.cropName}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Farm: {order.batchId?.farmName || "N/A"}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Harvest Date:{" "}
                    {order.batchId?.harvestDate
                      ? new Date(
                          order.batchId.harvestDate
                        ).toLocaleDateString("en-GB")
                      : "N/A"}
                  </p>
                  <p className="text-sm text-gray-500">
                    Quantity: {order.quantityKg} kg
                  </p>
                  <p className="text-xs text-gray-400">
                    Order ID: {order._id}
                  </p>
                </div>

                <div className="space-y-2 sm:text-right">
                  <p className="text-xl font-bold text-green-700">
                    ৳{order.totalAmount.toLocaleString("en-BD")}
                  </p>

                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>

                  <div>
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                        order.paymentStatus === "paid"
                          ? "bg-green-100 text-green-700"
                          : order.paymentStatus === "refund_pending"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {order.paymentStatus === "refund_pending"
                        ? "Refund Pending"
                        : order.paymentStatus === "paid"
                        ? "Paid"
                        : "Unpaid"}
                    </span>
                  </div>

                  {order.paymentStatus !== "paid" &&
                    order.status !== "cancelled" &&
                    order.status !== "failed" && (
                      <button
                        onClick={() => handlePayment(order._id)}
                        disabled={payingOrderId !== ""}
                        className="w-full rounded-lg bg-green-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                      >
                        {payingOrderId === order._id
                          ? "Redirecting..."
                          : "Pay Now"}
                      </button>
                    )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 border-t bg-gray-50 px-4 py-3 text-sm text-gray-600 sm:grid-cols-3">
                <p>Price: ৳{order.pricePerKg}/kg</p>
                <p>Delivery: ৳{order.deliveryCharge}</p>
                <p>
                  Date: {new Date(order.createdAt).toLocaleDateString("en-GB")}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

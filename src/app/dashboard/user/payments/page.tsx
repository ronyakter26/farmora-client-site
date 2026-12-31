
"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";

const apiUrl =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface Payment {
  _id: string;
  orderId?: {
    batchTitle?: string;
    cropName?: string;
  } | null;
  amount: number;
  currency: string;
  tranId: string;
  paymentMethod: string;
  status: string;
  createdAt: string;
}

export default function PaymentsPage() {
  const { data: session, isPending } = useSession();

  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [paymentMessage, setPaymentMessage] = useState("");
  const [paymentResult, setPaymentResult] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const status = params.get("status");
    const tranId = params.get("tranId");

    if (status === "success") {
      setPaymentResult("success");
      setPaymentMessage(
        `Payment successful! Transaction ID: ${tranId || "N/A"}`
      );
    } else if (status === "failed") {
      setPaymentResult("failed");
      setPaymentMessage(
        `Payment failed. Transaction ID: ${tranId || "N/A"}`
      );
    } else if (status === "cancelled") {
      setPaymentResult("cancelled");
      setPaymentMessage(
        `Payment was cancelled. Transaction ID: ${tranId || "N/A"}`
      );
    }
  }, []);

  useEffect(() => {
    if (isPending) return;

    if (!session?.user) {
      setLoading(false);
      return;
    }

    const fetchPayments = async () => {
      try {
        const response = await fetch(
          `${apiUrl}/api/payments/my-payments`,
          { credentials: "include" }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to load payments");
        }

        setPayments(result.data || []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, [session, isPending]);

  const getPaymentStatusStyle = (status: string) => {
    switch (status.toLowerCase()) {
      case "success":
        return "bg-green-100 text-green-700";
      case "failed":
        return "bg-red-100 text-red-700";
      case "cancelled":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  if (isPending || loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-gray-600">Loading payments...</p>
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="rounded-xl bg-white p-8 text-center shadow">
        <h2 className="text-xl font-semibold">Please Login</h2>
        <p className="mt-2 text-gray-500">
          Login to view your payment history.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          My Payments
        </h1>
        <p className="mt-1 text-gray-500">
          Track and manage all your payment transactions.
        </p>
      </div>

      {paymentMessage && (
        <div
          className={`rounded-xl border p-5 ${
            paymentResult === "success"
              ? "border-green-200 bg-green-50 text-green-800"
              : paymentResult === "failed"
                ? "border-red-200 bg-red-50 text-red-800"
                : "border-gray-200 bg-gray-50 text-gray-700"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">
              {paymentResult === "success"
                ? "✅"
                : paymentResult === "failed"
                  ? "❌"
                  : "⚠️"}
            </span>
            <div>
              <h2 className="font-bold">
                {paymentResult === "success"
                  ? "Payment Successful"
                  : paymentResult === "failed"
                    ? "Payment Failed"
                    : "Payment Cancelled"}
              </h2>
              <p className="mt-1 text-sm">{paymentMessage}</p>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-red-600">
          {error}
        </div>
      )}

      {!error && payments.length === 0 ? (
        <div className="rounded-xl border bg-white p-10 text-center">
          <h2 className="text-lg font-semibold text-gray-700">
            No Payments Found
          </h2>
          <p className="mt-2 text-gray-500">
            Your payment history will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-green-50 text-gray-700">
                <tr>
                  <th className="px-5 py-4">Order / Crop</th>
                  <th className="px-5 py-4">Transaction ID</th>
                  <th className="px-5 py-4">Amount</th>
                  <th className="px-5 py-4">Method</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Date</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {payments.map((payment) => (
                  <tr key={payment._id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-800">
                        {payment.orderId?.batchTitle || "Farmora Order"}
                      </p>
                      <p className="text-gray-500">
                        {payment.orderId?.cropName || "Crop"}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {payment.tranId || "N/A"}
                    </td>

                    <td className="px-5 py-4 font-semibold text-gray-800">
                      {payment.currency || "BDT"}{" "}
                      {payment.amount?.toLocaleString("en-BD")}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {payment.paymentMethod || "N/A"}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getPaymentStatusStyle(
                          payment.status
                        )}`}
                      >
                        {payment.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {payment.createdAt
                        ? new Date(payment.createdAt).toLocaleDateString(
                            "en-GB"
                          )
                        : "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

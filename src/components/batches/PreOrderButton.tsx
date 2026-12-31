
"use client";

import { useState } from "react";
import { useSession } from "@/lib/auth-client";

interface PreOrderButtonProps {
  batch: {
    _id: string;
    title: string;
    cropName: string;
    pricePerKg: number;
    availableKg: number;
    minOrderKg: number;
    deliveryCharge: number;
    district: string;
  };
}

export default function PreOrderButton({ batch }: PreOrderButtonProps) {
  const { data: session, isPending } = useSession();

  const [showForm, setShowForm] = useState(false);
  const [quantityKg, setQuantityKg] = useState(batch.minOrderKg);
  const [phone, setPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const totalAmount =
    quantityKg * batch.pricePerKg + batch.deliveryCharge;

  const handleOrder = async () => {
    if (!session) {
      setMessage("Please login before placing an order.");
      return;
    }

    if (quantityKg < batch.minOrderKg) {
      setMessage(`Minimum order is ${batch.minOrderKg} kg.`);
      return;
    }

    if (quantityKg > batch.availableKg) {
      setMessage("Requested quantity is not available.");
      return;
    }

    if (!phone.trim() || !deliveryAddress.trim()) {
      setMessage("Please provide your phone and delivery address.");
      return;
    }

    try {
      setSubmitting(true);
      setMessage("");

      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

      const response = await fetch(`${apiUrl}/api/orders`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          batchId: batch._id,
          userId: session.user.id,
          userName: session.user.name,
          userEmail: session.user.email,
          quantityKg,
          deliveryAddress,
          phone,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Order creation failed.");
      }

      setMessage("Order placed successfully!");
      setShowForm(false);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-8">
      <button
        type="button"
disabled={batch.availableKg <= 0}
        onClick={() => {
          if (!session) {
            setMessage("Please login before placing an order.");
            return;
          }
          setShowForm(!showForm);
          setMessage("");
        }}
        className="w-full rounded-full bg-[#1B5E35] px-6 py-4 font-bold text-white transition hover:bg-[#65A843] disabled:cursor-not-allowed disabled:bg-gray-400"
      >
        Pre-order Now
      </button>

      {message && (
        <p className="mt-3 rounded-lg bg-green-50 p-3 text-center text-sm text-green-700">
          {message}
        </p>
      )}

      {showForm && (
        <div className="mt-5 space-y-4 rounded-2xl border border-green-100 bg-[#FFFDF3] p-5">
          <h3 className="text-xl font-bold text-[#1B5E35]">
            Place Your Order
          </h3>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Quantity (kg)
            </label>
            <input
              type="number"
              min={batch.minOrderKg}
              max={batch.availableKg}
              value={quantityKg}
              onChange={(e) => setQuantityKg(Number(e.target.value))}
              className="w-full rounded-lg border border-gray-300 bg-white p-3 outline-none focus:border-green-600"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
              className="w-full rounded-lg border border-gray-300 bg-white p-3 outline-none focus:border-green-600"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Delivery Address
            </label>
            <textarea
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              placeholder="Enter your full delivery address"
              rows={3}
              className="w-full rounded-lg border border-gray-300 bg-white p-3 outline-none focus:border-green-600"
            />
          </div>

          <div className="rounded-lg bg-green-50 p-4 text-sm text-gray-700">
            <p>Product: {batch.title}</p>
            <p>Quantity: {quantityKg} kg</p>
            <p>Product Price: ৳{quantityKg * batch.pricePerKg}</p>
            <p>Delivery Charge: ৳{batch.deliveryCharge}</p>
            <p className="mt-2 text-lg font-bold text-[#1B5E35]">
              Total: ৳{totalAmount}
            </p>
          </div>

          <button
            type="button"
            onClick={handleOrder}
            disabled={submitting}
            className="w-full rounded-full bg-[#1B5E35] px-6 py-3 font-bold text-white hover:bg-[#65A843] disabled:bg-gray-400"
          >
            {submitting ? "Placing Order..." : "Confirm Order"}
          </button>

          <button
            type="button"
            onClick={() => setShowForm(false)}
            className="w-full rounded-full border border-gray-300 px-6 py-3 font-semibold text-gray-600"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface Batch {
  _id: string;
  title: string;
  cropName: string;
  category: string;
  district: string;
  farmName: string;
  operatorName: string;
  operatorEmail: string;
  totalKg: number;
  availableKg: number;
  pricePerKg: number;
  harvestDate: string;
  status: string;
}

export default function AdminBatchesPage() {
  const { data: session, isPending } = useSession();

  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [error, setError] = useState("");

  const fetchBatches = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${apiUrl}/api/batches/admin/all?search=${encodeURIComponent(search)}&status=${status}`,
        { credentials: "include" }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to load batches");
      }

      setBatches(data.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session?.user?.role === "admin") {
      fetchBatches();
    }
  }, [session, search, status]);

  if (isPending) {
    return <div className="p-8">Loading...</div>;
  }

  if (!session || session.user.role !== "admin") {
    return <div className="p-8 text-red-500">Access denied. Admin only.</div>;
  }

  return (
    <div className="space-y-6 p-4 md:p-8">
      <div>
        <h1 className="text-2xl font-bold">Manage Batches</h1>
        <p className="text-gray-500">
          View and monitor all batches in Farmora.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border p-5">
          <p className="text-sm text-gray-500">Total Batches</p>
          <h2 className="mt-2 text-3xl font-bold">{batches.length}</h2>
        </div>

        <div className="rounded-xl border p-5">
          <p className="text-sm text-gray-500">Open Batches</p>
          <h2 className="mt-2 text-3xl font-bold">
            {batches.filter((batch) => batch.status === "open").length}
          </h2>
        </div>

        <div className="rounded-xl border p-5">
          <p className="text-sm text-gray-500">Other Status</p>
          <h2 className="mt-2 text-3xl font-bold">
            {batches.filter((batch) => batch.status !== "open").length}
          </h2>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          placeholder="Search batch, crop, farm or district..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border px-4 py-3"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border px-4 py-3"
        >
          <option value="all">All Status</option>
          <option value="open">Open</option>
          <option value="dispatched">Dispatched</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {loading ? (
        <p className="py-8 text-center">Loading batches...</p>
      ) : error ? (
        <p className="rounded-lg bg-red-50 p-4 text-red-600">{error}</p>
      ) : batches.length === 0 ? (
        <p className="rounded-lg border p-8 text-center text-gray-500">
          No batches found.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4">#</th>
                <th className="p-4">Batch</th>
                <th className="p-4">Farm / Operator</th>
                <th className="p-4">District</th>
                <th className="p-4">Quantity</th>
                <th className="p-4">Price / Kg</th>
                <th className="p-4">Harvest Date</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {batches.map((batch, index) => (
                <tr key={batch._id} className="border-t">
                  <td className="p-4">{index + 1}</td>

                  <td className="p-4">
                    <p className="font-semibold">{batch.title}</p>
                    <p className="text-gray-500">{batch.cropName}</p>
                    <p className="text-xs text-gray-400">{batch.category}</p>
                  </td>

                  <td className="p-4">
                    <p>{batch.farmName}</p>
                    <p className="text-gray-500">{batch.operatorName}</p>
                    <p className="text-xs text-gray-400">
                      {batch.operatorEmail}
                    </p>
                  </td>

                  <td className="p-4">{batch.district}</td>

                  <td className="p-4">
                    <p>Total: {batch.totalKg} kg</p>
                    <p className="text-gray-500">
                      Available: {batch.availableKg} kg
                    </p>
                  </td>

                  <td className="p-4">৳{batch.pricePerKg}</td>

                  <td className="p-4">
                    {new Date(batch.harvestDate).toLocaleDateString()}
                  </td>

                  <td className="p-4">
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium capitalize">
                      {batch.status}
                    </span>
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
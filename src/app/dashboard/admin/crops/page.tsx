"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";

const apiUrl =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface Crop {
  _id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  season: string;
  isActive: boolean;
}

const initialForm = {
  name: "",
  description: "",
  image: "",
  category: "",
  season: "",
  isActive: true,
};

export default function AdminCropsPage() {
  const { data: session, isPending } = useSession();

  const [crops, setCrops] = useState<Crop[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(initialForm);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [message, setMessage] = useState("");

  const loadCrops = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${apiUrl}/api/crops/admin/all`,
        { credentials: "include" }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load crops");
      }

      setCrops(result.data || []);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isPending && session?.user?.role === "admin") {
      loadCrops();
    }
  }, [isPending, session]);

  const openCreateForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setMessage("");
    setShowForm(true);
  };

  const openEditForm = (crop: Crop) => {
    setEditingId(crop._id);
    setForm({
      name: crop.name,
      description: crop.description,
      image: crop.image,
      category: crop.category,
      season: crop.season,
      isActive: crop.isActive,
    });
    setMessage("");
    setShowForm(true);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const url = editingId
        ? `${apiUrl}/api/crops/${editingId}`
        : `${apiUrl}/api/crops`;

      const response = await fetch(url, {
        method: editingId ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to save crop");
      }

      setShowForm(false);
      setForm(initialForm);
      setEditingId(null);
      setMessage(
        editingId
          ? "Crop updated successfully!"
          : "Crop created successfully!"
      );

      await loadCrops();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeactivate = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to deactivate this crop?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${apiUrl}/api/crops/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to deactivate crop");
      }

      setMessage("Crop deactivated successfully!");
      await loadCrops();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  };

  const filteredCrops = crops.filter((crop) => {
    const matchesSearch =
      crop.name.toLowerCase().includes(search.toLowerCase()) ||
      crop.category.toLowerCase().includes(search.toLowerCase()) ||
      crop.season.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "active" && crop.isActive) ||
      (filter === "inactive" && !crop.isActive);

    return matchesSearch && matchesFilter;
  });

  if (isPending || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-lg font-medium text-green-700">
          Loading crops...
        </p>
      </div>
    );
  }

  if (session?.user?.role !== "admin") {
    return (
      <div className="p-8 text-center text-red-600">
        You are not authorized to access this page.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 md:text-3xl">
              Manage Crops
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Create, update and manage all farm crops.
            </p>
          </div>

          <button
            onClick={openCreateForm}
            className="rounded-lg bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800"
          >
            + Add New Crop
          </button>
        </div>

        {message && (
          <div className="mb-5 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
            {message}
          </div>
        )}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Crops</p>
            <h2 className="mt-2 text-3xl font-bold text-gray-800">
              {crops.length}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Active Crops</p>
            <h2 className="mt-2 text-3xl font-bold text-green-700">
              {crops.filter((crop) => crop.isActive).length}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Inactive Crops</p>
            <h2 className="mt-2 text-3xl font-bold text-red-600">
              {crops.filter((crop) => !crop.isActive).length}
            </h2>
          </div>
        </div>

        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            placeholder="Search by crop name, category or season..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border bg-white px-4 py-3 outline-none focus:border-green-600"
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-lg border bg-white px-4 py-3 outline-none focus:border-green-600"
          >
            <option value="all">All Crops</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-green-50 text-gray-700">
                <tr>
                  <th className="p-4">Image</th>
                  <th className="p-4">Crop Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Season</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {filteredCrops.map((crop) => (
                  <tr key={crop._id} className="hover:bg-gray-50">
                    <td className="p-4">
                      <img
                        src={crop.image}
                        alt={crop.name}
                        className="h-14 w-14 rounded-lg border object-cover"
                      />
                    </td>

                    <td className="p-4 font-semibold text-gray-800">
                      {crop.name}
                      <p className="mt-1 max-w-xs truncate text-xs font-normal text-gray-500">
                        {crop.description}
                      </p>
                    </td>

                    <td className="p-4 text-gray-600">
                      {crop.category}
                    </td>

                    <td className="p-4 text-gray-600">
                      {crop.season}
                    </td>

                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          crop.isActive
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {crop.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEditForm(crop)}
                          className="rounded-md bg-blue-100 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-200"
                        >
                          Edit
                        </button>

                        {crop.isActive && (
                          <button
                            onClick={() => handleDeactivate(crop._id)}
                            className="rounded-md bg-red-100 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-200"
                          >
                            Deactivate
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredCrops.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="p-10 text-center text-gray-500"
                    >
                      No crops found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
            <div className="my-8 w-full max-w-xl rounded-xl bg-white p-6 shadow-xl">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">
                  {editingId ? "Edit Crop" : "Add New Crop"}
                </h2>

                <button
                  onClick={() => setShowForm(false)}
                  className="text-2xl text-gray-500 hover:text-red-600"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Crop Name
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Rice"
                    className="w-full rounded-lg border px-4 py-3 outline-none focus:border-green-600"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    required
                    rows={3}
                    placeholder="Write crop description..."
                    className="w-full rounded-lg border px-4 py-3 outline-none focus:border-green-600"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Image URL
                  </label>
                  <input
                    name="image"
                    type="url"
                    value={form.image}
                    onChange={handleChange}
                    required
                    placeholder="https://example.com/image.jpg"
                    className="w-full rounded-lg border px-4 py-3 outline-none focus:border-green-600"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Category
                    </label>
                    <input
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Cereal"
                      className="w-full rounded-lg border px-4 py-3 outline-none focus:border-green-600"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Season
                    </label>
                    <input
                      name="season"
                      value={form.season}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Winter"
                      className="w-full rounded-lg border px-4 py-3 outline-none focus:border-green-600"
                    />
                  </div>
                </div>

                {editingId && (
                  <label className="flex items-center gap-2 text-sm text-gray-700">
                    <input
                      type="checkbox"
                      checked={form.isActive}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          isActive: e.target.checked,
                        }))
                      }
                      className="h-4 w-4 accent-green-700"
                    />
                    Crop is active
                  </label>
                )}

                <div className="flex justify-end gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="rounded-lg border px-5 py-2.5 text-gray-600 hover:bg-gray-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-lg bg-green-700 px-5 py-2.5 font-semibold text-white hover:bg-green-800 disabled:opacity-50"
                  >
                    {saving
                      ? "Saving..."
                      : editingId
                      ? "Update Crop"
                      : "Create Crop"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
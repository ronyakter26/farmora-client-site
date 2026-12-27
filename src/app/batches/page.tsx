
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

interface Batch {
  _id: string;
  title: string;
  cropName: string;
  category: string;
  image: string;
  district: string;
  availableKg: number;
  pricePerKg: number;
  harvestDate: string;
}

interface BatchResponse {
  success: boolean;
  data: {
    batches: Batch[];
  };
}

const categories = [
  "All Categories",
  "Fruit",
  "Vegetable",
  "Rice & Grain",
  "Fish",
  "Honey & Dairy",
  "Spice",
];

const BatchesPage = () => {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [district, setDistrict] = useState("All Districts");
  const [sort, setSort] = useState("default");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const itemsPerPage = 9;

  useEffect(() => {
    const fetchBatches = async () => {
      try {
        const apiUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

        const response = await fetch(
          `${apiUrl}/api/batches?status=open&limit=100`
        );

        if (!response.ok) {
          throw new Error("Failed to load batches.");
        }

        const result: BatchResponse = await response.json();

        if (result.success && Array.isArray(result.data?.batches)) {
          setBatches(
            result.data.batches.filter((batch) => batch.availableKg > 0)
          );
        } else {
          setBatches([]);
        }
      } catch (err) {
        setError("Unable to load batches. Please try again later.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBatches();
  }, []);

  const districts = useMemo(
    () => [
      "All Districts",
      ...Array.from(new Set(batches.map((batch) => batch.district))).filter(
        Boolean
      ),
    ],
    [batches]
  );

  const filteredBatches = useMemo(() => {
    let result = batches.filter((batch) => {
      const matchesSearch =
        batch.cropName.toLowerCase().includes(search.toLowerCase()) ||
        batch.title.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All Categories" || batch.category === category;

      const matchesDistrict =
        district === "All Districts" || batch.district === district;

      return matchesSearch && matchesCategory && matchesDistrict;
    });

    if (sort === "low-to-high") {
      result = [...result].sort((a, b) => a.pricePerKg - b.pricePerKg);
    } else if (sort === "high-to-low") {
      result = [...result].sort((a, b) => b.pricePerKg - a.pricePerKg);
    }

    return result;
  }, [batches, search, category, district, sort]);

  const totalPages = Math.ceil(filteredBatches.length / itemsPerPage);
  const currentBatches = filteredBatches.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const resetFilters = () => {
    setSearch("");
    setCategory("All Categories");
    setDistrict("All Districts");
    setSort("default");
    setPage(1);
  };

  return (
    <main className="min-h-screen bg-[#FFFDF3]">
      {/* Page Header */}
      <section className="bg-[#1B5E35] px-5 py-16 text-center">
        <p className="font-semibold text-[#F5C842]">
          Fresh From Our Farmers 🌱
        </p>
        <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
          Explore Fresh Batches
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/75">
          Discover fresh agricultural products directly from trusted farmers.
          Find your favorite harvest and pre-order today.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        {/* Search and Filters */}
        <div className="grid gap-4 rounded-2xl border border-green-100 bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
          <input
            type="text"
            placeholder="Search by crop or batch name..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#65A843]"
          />

          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#65A843]"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={district}
            onChange={(e) => {
              setDistrict(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#65A843]"
          >
            {districts.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#65A843]"
          >
            <option value="default">Sort by: Default</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
          </select>
        </div>

        {/* Results */}
        <div className="mt-8 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#1B5E35]">
            Available Batches
          </h2>
          <p className="text-sm text-gray-500">
            {filteredBatches.length} results found
          </p>
        </div>

        {loading ? (
          <div className="py-20 text-center text-[#1B5E35]">
            Loading fresh batches...
          </div>
        ) : error ? (
          <div className="mt-8 rounded-2xl bg-white py-16 text-center">
            <p className="text-red-500">{error}</p>
          </div>
        ) : currentBatches.length > 0 ? (
          <>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {currentBatches.map((batch) => (
                <article
                  key={batch._id}
                  className="overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative h-52 bg-[#EDF5E9]">
                    {batch.image ? (
                      <img
                        src={batch.image}
                        alt={batch.cropName}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-6xl">
                        🌾
                      </div>
                    )}

                    <span className="absolute left-4 top-4 rounded-full bg-[#F5C842] px-3 py-1 text-xs font-bold text-[#1B5E35]">
                      Available
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-[#1B5E35]">
                        {batch.category}
                      </span>
                      <span className="text-xs text-gray-500">
                        📍 {batch.district}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-[#1B5E35]">
                      {batch.title}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {batch.cropName}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
                      <div>
                        <p className="text-xs text-gray-400">Price per kg</p>
                        <p className="text-xl font-extrabold text-[#1B5E35]">
                          ৳{batch.pricePerKg}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-xs text-gray-400">Available</p>
                        <p className="font-bold text-[#65A843]">
                          {batch.availableKg} kg
                        </p>
                      </div>
                    </div>

                    <Link
                      href={`/batches/${batch._id}`}
                      className="mt-5 block rounded-full bg-[#1B5E35] py-3 text-center text-sm font-bold text-white transition hover:bg-[#65A843]"
                    >
                      View Details →
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-3">
                <button
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                  disabled={page === 1}
                  className="rounded-lg border border-green-200 px-4 py-2 text-sm font-semibold text-[#1B5E35] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="text-sm font-semibold text-[#1B5E35]">
                  Page {page} of {totalPages}
                </span>

                <button
                  onClick={() =>
                    setPage((prev) => Math.min(totalPages, prev + 1))
                  }
                  disabled={page === totalPages}
                  className="rounded-lg border border-green-200 px-4 py-2 text-sm font-semibold text-[#1B5E35] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-8 rounded-2xl bg-white px-5 py-16 text-center">
            <p className="text-5xl">🌱</p>
            <h3 className="mt-4 text-xl font-bold text-[#1B5E35]">
              No Batches Found
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Try changing your search or filters.
            </p>
            <button
              onClick={resetFilters}
              className="mt-5 rounded-full bg-[#1B5E35] px-6 py-3 text-sm font-bold text-white hover:bg-[#65A843]"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
};

export default BatchesPage;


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

const FeaturedBatches = async () => {
  let batches: Batch[] = [];

  try {
    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

    const response = await fetch(
      `${apiUrl}/api/batches?status=open&limit=50`,
      { cache: "no-store" }
    );

    if (response.ok) {
      const result: BatchResponse = await response.json();

      if (result.success && Array.isArray(result.data?.batches)) {
        batches = result.data.batches
          .filter((batch) => batch.availableKg > 0)
          .slice(0, 6);
      }
    }
  } catch (error) {
    console.error("Failed to load batches:", error);
  }

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-[#65A843]">
              Fresh From Our Farmers
            </span>

            <h2 className="mt-2 text-3xl font-extrabold text-[#1B5E35]">
              Featured Batches
            </h2>

            <p className="mt-2 text-gray-500">
              Discover fresh harvests available for preorder.
            </p>
          </div>

          <Link
            href="/batches"
            className="font-bold text-[#1B5E35] transition hover:text-[#65A843]"
          >
            View All Batches →
          </Link>
        </div>

        {/* Batch Cards */}
        {batches.length > 0 ? (
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {batches.map((batch) => (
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
        ) : (
          <div className="mt-9 rounded-2xl bg-[#FFFDF3] py-16 text-center">
            <p className="text-5xl">🌱</p>
            <h3 className="mt-4 text-xl font-bold text-[#1B5E35]">
              No Batches Available Yet
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Fresh harvests will appear here soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedBatches;

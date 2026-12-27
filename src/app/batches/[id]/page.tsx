export const instant = false;
import Link from "next/link";
import { notFound } from "next/navigation";

interface Batch {
  _id: string;
  title: string;
  cropName: string;
  category: string;
  description: string;
  image: string;
  district: string;
  harvestDate: string;
  totalKg: number;
  availableKg: number;
  pricePerKg: number;
  minOrderKg: number;
  deliveryCharge: number;
  status: string;
  operatorName: string;
  operatorEmail: string;
  farmName: string;
}

interface BatchResponse {
  success: boolean;
  data: Batch;
}

const BatchDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  let batch: Batch | null = null;

  try {
    const response = await fetch(`${apiUrl}/api/batches/${id}`, {
      cache: "no-store",
    });

    if (response.ok) {
      const result: BatchResponse = await response.json();

      if (result.success) {
        batch = result.data;
      }
    }
  } catch (error) {
    console.error("Failed to load batch details:", error);
  }

  if (!batch) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#FFFDF3]">
      <section className="bg-[#1B5E35] px-5 py-12 text-center">
        <p className="font-semibold text-[#F5C842]">
          Fresh From Our Farmers 🌱
        </p>

        <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
          Batch Details
        </h1>

        <p className="mt-3 text-sm text-white/75">
          Discover more about this fresh harvest.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <Link
          href="/batches"
          className="font-semibold text-[#1B5E35] hover:text-[#65A843]"
        >
          ← Back to Batches
        </Link>

        <div className="mt-8 grid gap-10 rounded-3xl border border-green-100 bg-white p-5 shadow-sm md:grid-cols-2 md:p-8">
          <div className="overflow-hidden rounded-2xl bg-[#EDF5E9]">
            {batch.image ? (
              <img
                src={batch.image}
                alt={batch.cropName}
                className="h-full max-h-[500px] min-h-[300px] w-full object-cover"
              />
            ) : (
              <div className="flex min-h-[350px] items-center justify-center text-8xl">
                🌾
              </div>
            )}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-green-50 px-4 py-2 text-sm font-semibold text-[#1B5E35]">
                {batch.category}
              </span>

              <span className="rounded-full bg-[#F5C842]/30 px-4 py-2 text-sm font-semibold text-[#1B5E35]">
                {batch.status}
              </span>
            </div>

            <h2 className="mt-5 text-3xl font-extrabold text-[#1B5E35]">
              {batch.title}
            </h2>

            <p className="mt-2 text-lg font-semibold text-[#65A843]">
              {batch.cropName}
            </p>

            <p className="mt-5 leading-7 text-gray-600">
              {batch.description}
            </p>

            <div className="mt-7 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#FFFDF3] p-4">
                <p className="text-sm text-gray-500">Price per kg</p>
                <p className="mt-1 text-2xl font-extrabold text-[#1B5E35]">
                  ৳{batch.pricePerKg}
                </p>
              </div>

              <div className="rounded-xl bg-[#FFFDF3] p-4">
                <p className="text-sm text-gray-500">Available</p>
                <p className="mt-1 text-2xl font-extrabold text-[#65A843]">
                  {batch.availableKg} kg
                </p>
              </div>

              <div className="rounded-xl bg-[#FFFDF3] p-4">
                <p className="text-sm text-gray-500">Minimum Order</p>
                <p className="mt-1 text-xl font-bold text-[#1B5E35]">
                  {batch.minOrderKg} kg
                </p>
              </div>

              <div className="rounded-xl bg-[#FFFDF3] p-4">
                <p className="text-sm text-gray-500">Delivery Charge</p>
                <p className="mt-1 text-xl font-bold text-[#1B5E35]">
                  ৳{batch.deliveryCharge}
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-4 border-t border-gray-100 pt-6">
              <div className="flex justify-between gap-4">
                <span className="text-gray-500">📍 District</span>
                <span className="font-semibold text-[#1B5E35]">
                  {batch.district}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-gray-500">🌱 Harvest Date</span>
                <span className="font-semibold text-[#1B5E35]">
                  {new Date(batch.harvestDate).toLocaleDateString("en-GB")}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-gray-500">👨‍🌾 Farmer</span>
                <span className="font-semibold text-[#1B5E35]">
                  {batch.operatorName}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-gray-500">🏡 Farm</span>
                <span className="font-semibold text-[#1B5E35]">
                  {batch.farmName}
                </span>
              </div>
            </div>

            <button
              disabled={batch.status !== "open" || batch.availableKg <= 0}
              className="mt-8 w-full rounded-full bg-[#1B5E35] px-6 py-4 font-bold text-white transition hover:bg-[#65A843] disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              Pre-order Now
            </button>

            <p className="mt-3 text-center text-xs text-gray-400">
              Pre-order and payment options will be available after login.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default BatchDetailsPage;

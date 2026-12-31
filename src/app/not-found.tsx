
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[80vh] flex items-center justify-center bg-[#FFFDF3] px-4 py-16">
      <div className="max-w-xl w-full text-center">
        <div className="text-7xl mb-6">🌾</div>

        <h1 className="text-8xl sm:text-9xl font-extrabold text-[#1B5E35]">
          404
        </h1>

        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mt-5">
          Page Not Found!
        </h2>

        <p className="text-gray-600 mt-4 leading-7">
          Oops! The page you are looking for doesn't exist
          or may have been moved. Let's get you back to
          the Farmora marketplace.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Link
            href="/"
            className="bg-[#1B5E35] hover:bg-[#144829] text-white font-semibold px-7 py-3 rounded-lg transition"
          >
            Back to Home
          </Link>

          <Link
            href="/batches"
            className="border-2 border-[#1B5E35] text-[#1B5E35] hover:bg-[#1B5E35] hover:text-white font-semibold px-7 py-3 rounded-lg transition"
          >
            Explore Batches
          </Link>
        </div>

        <p className="text-sm text-gray-400 mt-12">
          © {new Date().getFullYear()} Farmora — Fresh from Farm to You.
        </p>
      </div>
    </main>
  );
}

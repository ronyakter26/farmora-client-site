
import Link from "next/link";

const Banner = () => {
  return (
    <section className="relative overflow-hidden bg-[#FFFDF3]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24 lg:px-8">

        {/* Left Content */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#65A843]/30 bg-[#65A843]/10 px-4 py-2 text-sm font-semibold text-[#1B5E35]">
            🌿 Freshness From Farm to Home
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-[#1B5E35] sm:text-5xl lg:text-6xl">
            Fresh From The Farm,
            <span className="mt-2 block text-[#65A843]">
              Straight To You.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-gray-600 sm:text-lg">
            Discover fresh agricultural products directly from trusted
            farmers. Support local growers and enjoy nature&apos;s goodness
            with Farmora.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/batches"
              className="rounded-full bg-[#1B5E35] px-7 py-3.5 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#144728]"
            >
              Explore Batches →
            </Link>

            <Link
              href="/register"
              className="rounded-full border-2 border-[#1B5E35] px-7 py-3.5 font-bold text-[#1B5E35] transition hover:bg-[#1B5E35] hover:text-white"
            >
              Join Farmora
            </Link>
          </div>

          {/* Highlights */}
          <div className="mt-12 flex flex-wrap gap-8">
            <div>
              <p className="text-2xl font-extrabold text-[#1B5E35]">100%</p>
              <p className="mt-1 text-sm text-gray-500">Farm Fresh</p>
            </div>

            <div>
              <p className="text-2xl font-extrabold text-[#1B5E35]">Direct</p>
              <p className="mt-1 text-sm text-gray-500">From Farmers</p>
            </div>

            <div>
              <p className="text-2xl font-extrabold text-[#1B5E35]">Easy</p>
              <p className="mt-1 text-sm text-gray-500">Pre-ordering</p>
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative">
          <div className="absolute -right-5 -top-5 h-36 w-36 rounded-full bg-[#F5C842]/40 blur-2xl" />
          <div className="absolute -bottom-5 -left-5 h-36 w-36 rounded-full bg-[#65A843]/30 blur-2xl" />

          <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#E6F0D9] via-[#CDE3B7] to-[#A8CB91] p-8 shadow-xl sm:min-h-[450px]">

            <div className="absolute left-8 top-8 h-20 w-20 rounded-full border-2 border-white/40" />
            <div className="absolute bottom-8 right-8 h-28 w-28 rounded-full border-2 border-white/40" />

            <div className="text-center">
              <div className="text-8xl sm:text-9xl">🥬</div>

              <div className="mt-6 rounded-2xl border border-white/70 bg-white/85 px-8 py-5 shadow-lg backdrop-blur">
                <p className="text-sm font-semibold text-[#65A843]">
                  Grown with Care
                </p>

                <h3 className="mt-1 text-2xl font-extrabold text-[#1B5E35]">
                  Naturally Fresh!
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Good Food, Good Life 🌱
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Banner;

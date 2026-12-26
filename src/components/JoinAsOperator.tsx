
import Link from "next/link";

const JoinAsOperator = () => {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#1B5E35] px-7 py-12 sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
          {/* Decorative Elements */}
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#65A843]/30 blur-2xl" />
          <div className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-[#F5C842]/10 blur-2xl" />

          {/* Content */}
          <div className="relative max-w-2xl">
            <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-[#F5C842]">
              🌱 Grow With Farmora
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Are You a Farmer?
              <span className="mt-2 block text-[#F5C842]">
                Join Farmora as an Operator!
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
              Connect directly with customers, showcase your fresh harvests,
              and grow your agricultural business with Farmora.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-white/90">
              <li>✓ Reach more customers</li>
              <li>✓ Showcase your agricultural products</li>
              <li>✓ Manage your batches and orders</li>
            </ul>

            <Link
              href="/register?role=operator"
              className="mt-8 inline-flex rounded-full bg-[#F5C842] px-7 py-3.5 text-sm font-bold text-[#1B5E35] transition hover:bg-[#ffda62]"
            >
              Join as an Operator →
            </Link>
          </div>

          {/* Illustration */}
          <div className="relative mt-10 flex justify-center lg:mt-0 lg:min-w-[280px]">
            <div className="flex h-52 w-52 items-center justify-center rounded-full border-8 border-white/10 bg-white/10 text-8xl shadow-xl">
              👨‍🌾
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinAsOperator;

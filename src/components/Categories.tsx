
import Link from "next/link";

const categories = [
  { name: "Fruits", icon: "🍎", color: "bg-[#FFF1E8]" },
  { name: "Vegetables", icon: "🥬", color: "bg-[#EAF5E5]" },
  { name: "Rice & Grains", icon: "🌾", color: "bg-[#FFF5D9]" },
  { name: "Fish", icon: "🐟", color: "bg-[#E8F3FA]" },
  { name: "Honey & Dairy", icon: "🍯", color: "bg-[#FFF3D1]" },
  { name: "Spices", icon: "🌶️", color: "bg-[#FCEBE5]" },
];

const Categories = () => {
  return (
    <section className="bg-[#FFFDF3] py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* Section Heading */}
        <div className="mb-10 text-center">
          <span className="rounded-full bg-[#65A843]/10 px-4 py-2 text-sm font-semibold text-[#1B5E35]">
            Explore Our Categories
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-[#1B5E35] sm:text-4xl">
            Shop By Category
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-500">
            Discover fresh and quality agricultural products from trusted
            farmers.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/batches?category=${encodeURIComponent(category.name)}`}
              className="group rounded-2xl border border-green-100 bg-white p-5 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#65A843] hover:shadow-lg"
            >
              <div
                className={`mx-auto flex h-20 w-20 items-center justify-center rounded-2xl ${category.color} transition duration-300 group-hover:scale-110`}
              >
                <span className="text-4xl">{category.icon}</span>
              </div>

              <h3 className="mt-4 text-sm font-bold text-[#1B5E35] transition group-hover:text-[#65A843]">
                {category.name}
              </h3>

              <p className="mt-2 text-xs text-gray-400">
                Explore Products →
              </p>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Categories;


const steps = [
  {
    number: "01",
    icon: "🔍",
    title: "Explore Fresh Batches",
    description:
      "Browse fresh agricultural products and discover available harvests from trusted farmers.",
  },
  {
    number: "02",
    icon: "🛒",
    title: "Place Your Pre-order",
    description:
      "Choose your desired batch, enter the quantity, and place your pre-order easily.",
  },
  {
    number: "03",
    icon: "💳",
    title: "Complete Payment",
    description:
      "Once your order is ready, complete your payment through our secure payment system.",
  },
  {
    number: "04",
    icon: "🚚",
    title: "Receive Fresh Products",
    description:
      "Get fresh agricultural products directly from farmers and enjoy farm-fresh quality.",
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-[#FFFDF3] py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 text-center">
          <span className="rounded-full bg-[#65A843]/10 px-4 py-2 text-sm font-semibold text-[#1B5E35]">
            Simple & Easy Process
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-[#1B5E35] sm:text-4xl">
            How Farmora Works
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-500">
            From exploring fresh harvests to receiving your products,
            enjoy a simple and convenient farming marketplace experience.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="group rounded-2xl border border-green-100 bg-white p-6 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm font-extrabold text-[#65A843]">
                  STEP {step.number}
                </span>
                <span className="text-3xl">{step.icon}</span>
              </div>

              <h3 className="text-lg font-bold text-[#1B5E35]">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

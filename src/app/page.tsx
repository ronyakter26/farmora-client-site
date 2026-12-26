
import { Suspense } from "react";
import Banner from "@/components/Banner";
import Categories from "@/components/Categories";
import FeaturedBatches from "@/components/FeaturedBatches";
import HowItWorks from "@/components/HowItWorks";
import JoinAsOperator from "@/components/JoinAsOperator";



export default function Home() {
  return (
    <main>
      <Banner />
      <Categories />

      <Suspense
        fallback={
          <div className="py-16 text-center text-[#1B5E35]">
            Loading fresh batches...
          </div>
        }
      >
        <FeaturedBatches />
      </Suspense>
            <HowItWorks />
<JoinAsOperator />
    </main>
  );
}

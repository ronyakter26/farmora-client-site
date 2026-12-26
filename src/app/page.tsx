import Image from "next/image";
import Banner from "@/components/Banner";
import Categories from "@/components/Categories";
import FeaturedBatches from "@/components/FeaturedBatches";









export default function Home() {
  return (
    <div >
      <Banner />
      <Categories />
      <FeaturedBatches />

    </div>
  );
}

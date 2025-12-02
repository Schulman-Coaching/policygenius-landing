import { Hero } from "@/components/sections/Hero";
import { WhyTrustUs } from "@/components/sections/WhyTrustUs";
import { InsuranceGuides } from "@/components/sections/InsuranceGuides";
import { Reviews } from "@/components/sections/Reviews";
import { Stats } from "@/components/sections/Stats";
import { FAQ } from "@/components/sections/FAQ";
import { Newsletter } from "@/components/sections/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyTrustUs />
      <InsuranceGuides />
      <Reviews />
      <Stats />
      <FAQ />
      <Newsletter />
    </>
  );
}

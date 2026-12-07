import { HomeHero } from "@/components/home/HomeHero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { RoleSection } from "@/components/home/RoleSection";

export default function Home() {
  return (
    <div>
      <HomeHero />
      <HowItWorks />
      <RoleSection />
    </div>
  );
}

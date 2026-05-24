import { FeelingsSection } from "@/components/FeelingsSection";
import { Footer } from "@/components/Footer";
import { HeroIntro } from "@/components/HeroIntro";
import { HomeSection } from "@/components/HomeSection";
import { MemoryBoxSection } from "@/components/MemoryBoxSection";
import { Navigation } from "@/components/Navigation";
import { TraditionsSection } from "@/components/TraditionsSection";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <HeroIntro />
        <HomeSection />
        <FeelingsSection />
        <TraditionsSection />
        <MemoryBoxSection />
      </main>
      <Footer />
    </>
  );
}

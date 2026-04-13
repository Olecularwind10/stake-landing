import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PriceProgression from "@/components/PriceProgression";

export default function Home() {
  return (
    <main className="min-h-screen bg-dark-DEFAULT">
      <Navbar />
      <HeroSection />
      <PriceProgression />
    </main>
  );
}

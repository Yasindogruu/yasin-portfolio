import { ConnectSection } from "@/components/ConnectSection";
import { HeroSection } from "@/components/HeroSection";
import { SiteNav } from "@/components/SiteNav";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-white">
      <SiteNav />
      <HeroSection />
      <ConnectSection />
    </main>
  );
}
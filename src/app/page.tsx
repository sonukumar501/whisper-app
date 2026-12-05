import Hero from "@/components/home/hero/hero";
import Features from "@/components/home/features/features";
import Navbar from "@/components/home/hero/layout/header";
export default function Home() {
  return (
    <div className="w-screen min-h-100">
      <Navbar />
      <Hero />
      <Features />
    </div>
  );
}

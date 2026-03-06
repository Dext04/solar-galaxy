import Hero from "@/components/Hero";
import SavingsCalculator from "@/components/SavingsCalculator";
import Features from "@/components/Features";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-midnight min-h-screen">
      <Hero />
      <SavingsCalculator />
      <Features />
      <CTA />
      <Footer />
    </main>
  );
}

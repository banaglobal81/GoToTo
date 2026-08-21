import { Header } from "@/components/gototo/Header";
import { Hero } from "@/components/gototo/Hero";
import { HowItWorks } from "@/components/gototo/HowItWorks";
import { ProofOfReserves } from "@/components/gototo/ProofOfReserves";
import { Comparison } from "@/components/gototo/Comparison";
import { RedemptionNetwork } from "@/components/gototo/RedemptionNetwork";
import { CtaBand } from "@/components/gototo/CtaBand";
import { Footer } from "@/components/gototo/Footer";

export default function Home() {
  return (
    <div className="mx-auto max-w-[1440px] overflow-x-hidden">
      <Header />
      <Hero />
      <HowItWorks />
      <ProofOfReserves />
      <Comparison />
      <RedemptionNetwork />
      <CtaBand />
      <Footer />
    </div>
  );
}

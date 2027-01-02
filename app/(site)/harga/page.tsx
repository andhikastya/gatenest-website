import type { Metadata } from "next";
import { RevealObserver } from "@/components/interactive/RevealObserver";
import { Compare } from "@/components/sections/harga/Compare";
import { EnterpriseCta } from "@/components/sections/harga/EnterpriseCta";
import { Payment } from "@/components/sections/harga/Payment";
import { Plans } from "@/components/sections/harga/Plans";
import { PricingFaq } from "@/components/sections/harga/PricingFaq";
import { PricingHero } from "@/components/sections/harga/PricingHero";

export const metadata: Metadata = {
  title: "Harga — GateNEST",
  description: "Mulai gratis. Bayar hanya saat butuh kapasitas dan fitur lebih. Bandingkan paket Gratis, Pro, dan Enterprise.",
};

export default function PricingPage() {
  return (
    <>
      <main className="page pricing">
        <PricingHero />
        <Plans />
        <Compare />
        <Payment />
        <PricingFaq />
        <EnterpriseCta />
      </main>
      <RevealObserver />
    </>
  );
}

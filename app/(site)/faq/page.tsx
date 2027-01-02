import type { Metadata } from "next";
import { RevealObserver } from "@/components/interactive/RevealObserver";
import { FaqBrowser } from "@/components/sections/faq/FaqBrowser";
import { HelpCard } from "@/components/sections/faq/HelpCard";

export const metadata: Metadata = {
  title: "FAQ — GateNEST",
  description: "Jawaban untuk pertanyaan yang sering diajukan soal registrasi, check-in, keamanan data, akun, dan pembatalan di GateNEST.",
};

export default function FaqPage() {
  return (
    <>
      <main className="page">
        <FaqBrowser>
          <HelpCard />
        </FaqBrowser>
      </main>
      <RevealObserver />
    </>
  );
}

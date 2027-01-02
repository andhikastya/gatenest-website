import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal/LegalPage";
import { TERMS } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan — GateNEST",
  description: "Syarat penggunaan GateNEST untuk panitia dan peserta event.",
};

export default function TermsPage() {
  return <LegalPage doc={TERMS} />;
}

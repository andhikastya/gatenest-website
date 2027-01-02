import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal/LegalPage";
import { PRIVACY } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Kebijakan Privasi — GateNEST",
  description: "Cara GateNEST mengumpulkan, menggunakan, dan melindungi data pribadi panitia dan peserta event.",
};

export default function PrivacyPage() {
  return <LegalPage doc={PRIVACY} />;
}

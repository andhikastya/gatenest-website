import type { Metadata } from "next";
import { RevealObserver } from "@/components/interactive/RevealObserver";
import { ContactChannels } from "@/components/sections/kontak/ContactChannels";
import { ContactForm } from "@/components/sections/kontak/ContactForm";
import { OfficeLocation } from "@/components/sections/kontak/OfficeLocation";
import { FORM_ID } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Kontak — GateNEST",
  description: "Hubungi tim GateNEST lewat WhatsApp, email, atau form pesan untuk pertanyaan, bantuan teknis, kemitraan, dan demo.",
};

export default function ContactPage() {
  return (
    <>
      <main className="page">
        <ContactChannels />
        <section className="contact-body" aria-label="Kirim pesan dan lokasi kantor">
          <div className="container contact-body__grid">
            {/* jangkar di pembungkus: form-nya bergeser saat animasi muncul */}
            <div id={FORM_ID}><ContactForm /></div>
            <OfficeLocation />
          </div>
        </section>
      </main>
      <RevealObserver />
    </>
  );
}

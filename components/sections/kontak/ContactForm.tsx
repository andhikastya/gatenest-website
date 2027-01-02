"use client";

import { type FormEvent, useState } from "react";
import { SubmitButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CONTACT_EMAIL, type ContactMessage, LIMITS, mailtoUrl, messageText, TOPIC_ID, TOPICS, TRAP_FIELD } from "@/lib/contact";

type Status = "idle" | "sending" | "sent" | "failed" | "email";

const emailLink = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<ContactMessage | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (name: string) => String(data.get(name) ?? "").trim();
    const next: ContactMessage = { nama: read("nama"), email: read("email"), topik: read("topik"), pesan: read("pesan") };

    // "required" bawaan browser meloloskan isian yang cuma spasi
    for (const name of ["nama", "pesan"] as const) {
      if (next[name]) continue;
      const field = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
      field.value = "";
      field.reportValidity();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/kontak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...next, [TRAP_FIELD]: read(TRAP_FIELD) }),
        signal: AbortSignal.timeout(40_000),
      });
      // Server belum punya akun email pengirim: buka aplikasi email pengunjung
      if (response.status === 503) {
        setMessage(next);
        setCopied(false);
        setStatus("email");
        window.location.href = mailtoUrl(next);
        return;
      }
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  async function copyMessage() {
    if (!message) return;
    try {
      await navigator.clipboard.writeText(messageText(message));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form
      className="contact-form reveal"
      aria-labelledby="contact-form-title"
      action={`mailto:${CONTACT_EMAIL}`}
      method="post"
      encType="text/plain"
      onSubmit={handleSubmit}
      onInput={() => setStatus((now) => (now === "sending" ? now : "idle"))}
    >
      <h2 className="display" id="contact-form-title">Kirim <em>pesan</em></h2>

      <div className="contact-form__row">
        <label>
          Nama
          <input name="nama" type="text" autoComplete="name" placeholder="Raka Pratama" maxLength={LIMITS.nama} required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" placeholder="raka@kampus.ac.id" maxLength={LIMITS.email} required />
        </label>
      </div>
      <label>
        Topik
        <span className="contact-form__select">
          <select name="topik" id={TOPIC_ID} defaultValue={TOPICS[0]}>
            {TOPICS.map((topic) => <option key={topic} value={topic}>{topic}</option>)}
          </select>
          <Icon name="arrow-down-s-line" size={20} />
        </span>
      </label>
      <label>
        Pesan
        <textarea
          name="pesan"
          placeholder="Halo, kami dari BEM Fakultas Teknik ingin mencoba GateNEST untuk seminar 500 peserta bulan depan."
          maxLength={LIMITS.pesan}
          required
        />
      </label>

      <input name={TRAP_FIELD} type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />

      <SubmitButton disabled={status === "sending"}>{status === "sending" ? "Mengirim…" : "Kirim pesan"}</SubmitButton>

      <div className="contact-form__status" role="status">
        {status === "sent" && (
          <p><Icon name="check-line" size={18} />Pesanmu terkirim! Kami balas dalam 1×24 jam kerja.</p>
        )}
        {status === "email" && (
          <p>
            <Icon name="information-line" size={18} />
            <span>
              Satu langkah lagi: tekan kirim di aplikasi emailmu. Aplikasinya nggak terbuka?{" "}
              <button type="button" onClick={copyMessage}>{copied ? "Pesan tersalin" : "Salin pesan"}</button>{" "}
              lalu kirim ke {emailLink}.
            </span>
          </p>
        )}
        {status === "failed" && (
          <p data-tone="error">
            <Icon name="error-warning-line" size={18} />
            <span>Pesanmu belum terkirim. Coba lagi, atau email langsung ke {emailLink}.</span>
          </p>
        )}
      </div>
    </form>
  );
}

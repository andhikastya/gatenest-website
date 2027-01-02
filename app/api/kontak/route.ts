import nodemailer from "nodemailer";
import { CONTACT_EMAIL, type ContactMessage, LIMITS, messageSubject, messageText, TOPICS, TRAP_FIELD } from "@/lib/contact";

const reply = (status: number, error?: string) => Response.json(error ? { error } : { ok: true }, { status });

/** Periksa ulang isi form di server; null kalau ada yang tidak sah. */
function parseMessage(input: unknown): ContactMessage | null {
  if (typeof input !== "object" || input === null) return null;
  const data = input as Record<string, unknown>;
  const read = (name: string) => (typeof data[name] === "string" ? data[name].trim() : "");
  const message = { nama: read("nama").replace(/\s+/g, " "), email: read("email"), topik: read("topik"), pesan: read("pesan") };

  const valid =
    !data[TRAP_FIELD] &&
    message.nama && message.nama.length <= LIMITS.nama &&
    message.email.length <= LIMITS.email && /^[^\s@<>,;:"]+@[^\s@<>,;:"]+$/.test(message.email) &&
    (TOPICS as readonly string[]).includes(message.topik) &&
    message.pesan && message.pesan.length <= LIMITS.pesan;
  return valid ? message : null;
}

/** Terima form halaman /kontak dan teruskan ke email tim lewat SMTP (pengaturannya di .env.example). */
export async function POST(request: Request) {
  // Browser selalu mengirim header ini; tolak form yang dikirim dari situs lain
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return reply(403, "forbidden");

  const message = parseMessage(await request.json().catch(() => null));
  if (!message) return reply(400, "invalid");

  const { SMTP_HOST, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  const port = Number(process.env.SMTP_PORT || 465);
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return reply(503, "not-configured");

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      requireTLS: true,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
    await transport.sendMail({
      from: { name: "Form Kontak GateNEST", address: SMTP_USER },
      to: CONTACT_TO || CONTACT_EMAIL,
      replyTo: { name: message.nama, address: message.email }, // tombol "Balas" langsung ke pengirim
      subject: messageSubject(message),
      text: messageText(message),
    });
    return reply(200);
  } catch (error) {
    // Catat penyebabnya saja, tanpa data pengirim
    const { code, responseCode } = error as { code?: string; responseCode?: number };
    console.error("Email form kontak gagal dikirim:", code ?? "UNKNOWN", responseCode ?? "");
    return reply(502, "send-failed");
  }
}

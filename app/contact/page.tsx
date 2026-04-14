import Link from "next/link";
import { ContactForm } from "./contact-form";

export default function ContactPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-12">
      <Link href="/" className="text-sm font-medium text-orange-600">
        ← Terug naar home
      </Link>

      <h1 className="mt-6 text-4xl font-bold text-slate-900">Contact</h1>
      <p className="mt-3 text-slate-700">Neem contact met ons op of kom langs in de werkplaats van MotoFix.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <ContactForm />

        <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-xl font-semibold">Locatie</h2>
          <p className="text-slate-700">
            MotoFix, Industrieweg 12, 1234 AB Amsterdam <br />
            Telefoon: 020-1234567
          </p>

          <iframe
            title="MotoFix locatie"
            src="https://www.google.com/maps?q=Amsterdam+Centraal&output=embed"
            className="h-72 w-full rounded-md border border-slate-300"
            loading="lazy"
          />
        </section>
      </div>
    </main>
  );
}

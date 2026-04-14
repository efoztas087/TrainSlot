import Link from "next/link";
import { AppointmentForm } from "./appointment-form";

export default function AppointmentPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-12">
      <Link href="/" className="text-sm font-medium text-orange-600">
        ← Terug naar home
      </Link>

      <h1 className="mt-6 text-4xl font-bold text-slate-900">Afspraak maken</h1>
      <p className="mt-3 text-slate-700">
        Plan je reparatie of onderhoud online. Na het invullen van het formulier word je doorgestuurd naar Mollie om
        veilig te betalen met iDEAL.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-[1fr_320px]">
        <AppointmentForm />

        <aside className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-semibold">Hoe werkt het?</h2>
          <ol className="mt-3 list-inside list-decimal space-y-2 text-sm text-slate-700">
            <li>Vul je afspraakgegevens in.</li>
            <li>Betaal eenvoudig via iDEAL (Mollie).</li>
            <li>Je ontvangt direct een bevestiging van je afspraak.</li>
          </ol>
        </aside>
      </div>
    </main>
  );
}

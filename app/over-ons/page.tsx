import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-6 py-12">
      <Link href="/" className="text-sm font-medium text-orange-600">
        ← Terug naar home
      </Link>

      <h1 className="mt-6 text-4xl font-bold text-slate-900">Over MotoFix</h1>
      <p className="mt-4 text-slate-700">
        MotoFix is een motorzaak waar techniek en service centraal staan. Wij voeren reparaties, onderhoud en diagnoses
        uit voor uiteenlopende motormerken. Daarnaast helpen wij motorrijders met kwalitatieve accessoires en advies op
        maat.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-xl font-semibold">Onze missie</h2>
          <p className="mt-2 text-slate-700">
            Motorrijders veilig en zorgeloos laten rijden met betrouwbare service, transparante communicatie en eerlijk
            vakwerk.
          </p>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-xl font-semibold">Onze werkplaats</h2>
          <p className="mt-2 text-slate-700">
            Van kettingsets en remmen tot grote onderhoudsbeurten en storingsdiagnose: MotoFix levert snelle service met
            aandacht voor detail.
          </p>
        </section>
      </div>
    </main>
  );
}

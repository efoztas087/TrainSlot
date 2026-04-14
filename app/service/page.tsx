import Link from "next/link";

const services = [
  {
    title: "Kleine & grote beurt",
    description: "Preventief onderhoud, vloeistoffen verversen, kettingcontrole en veiligheidscheck."
  },
  {
    title: "Storingsdiagnose",
    description: "Uitlezen van foutcodes en technische diagnose van motor, elektra en injectie."
  },
  {
    title: "Reparatie & vervanging",
    description: "Remmen, banden, vering, accu, verlichting en motorische reparaties met kwaliteitsonderdelen."
  },
  {
    title: "Accessoires montage",
    description: "Montage van koffers, valbeugels, navigatie, handkappen en comfort-upgrades."
  }
];

const processSteps = [
  {
    step: "1. Intake en controle",
    details: "We bespreken je klacht, controleren de motor en bepalen samen de gewenste service."
  },
  {
    step: "2. Diagnose en prijsopgave",
    details: "Je ontvangt een duidelijke prijsinschatting en planning voordat we starten met repareren."
  },
  {
    step: "3. Reparatie en kwaliteitscheck",
    details: "Onze monteur voert de werkzaamheden uit en doet een technische eindcontrole."
  },
  {
    step: "4. Oplevering en advies",
    details: "Bij ophalen leggen we uit wat is gedaan en krijg je onderhoudsadvies voor de volgende ritten."
  }
];

export default function ServicePage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-6 py-12">
      <Link href="/" className="text-sm font-medium text-orange-600">
        ← Terug naar home
      </Link>

      <h1 className="mt-6 text-4xl font-bold text-slate-900">Service & reparatie</h1>
      <p className="mt-3 text-slate-700">
        Bij MotoFix combineren we ervaren motoronderhoud met snelle reparaties. Hieronder zie je welke services we
        aanbieden en hoe onze reparatiebehandeling stap voor stap verloopt.
      </p>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold text-slate-900">Welke service leveren wij?</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.title} className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-lg font-semibold text-slate-900">{service.title}</h3>
              <p className="mt-2 text-sm text-slate-700">{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold text-slate-900">Hoe werkt de reparatiebehandeling?</h2>
        <div className="mt-4 space-y-3">
          {processSteps.map((item) => (
            <article key={item.step} className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-lg font-semibold text-slate-900">{item.step}</h3>
              <p className="mt-2 text-sm text-slate-700">{item.details}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

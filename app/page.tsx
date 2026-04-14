import Link from "next/link";

const services = [
  {
    title: "Onderhoud & Reparatie",
    description: "Van kleine beurt tot complexe motorproblemen: onze monteurs zorgen dat je veilig rijdt."
  },
  {
    title: "Motor Accessoires",
    description: "Helmen, koffers, valbeugels, navigatie en meer voor elke rijstijl en elk budget."
  },
  {
    title: "Afspraken op Maat",
    description: "Plan online je werkplaatsafspraak en reken direct af met iDEAL via Mollie."
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <p className="text-xl font-bold tracking-wide">MotoFix</p>
        <nav className="flex items-center gap-5 text-sm text-slate-200">
          <Link href="/">Home</Link>
          <Link href="/over-ons">Over ons</Link>
          <Link href="/service">Service</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/afspraak" className="rounded-md bg-orange-500 px-4 py-2 font-semibold text-white">
            Afspraak maken
          </Link>
        </nav>
      </header>

      <section className="mx-auto grid w-full max-w-6xl gap-8 px-6 pb-16 pt-10 md:grid-cols-2 md:items-center">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.2em] text-orange-400">Motorzaak & Werkplaats</p>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            MotoFix: jouw specialist in motoronderhoud en accessoires
          </h1>
          <p className="max-w-xl text-slate-300">
            MotoFix is de plek waar passie voor motoren en vakmanschap samenkomen. Van periodiek onderhoud tot
            reparaties en upgrades: wij helpen je snel en professioneel weer de weg op.
          </p>
          <div className="flex gap-3">
            <Link href="/afspraak" className="rounded-md bg-orange-500 px-5 py-3 font-semibold text-white">
              Plan reparatie
            </Link>
            <Link href="/contact" className="rounded-md border border-slate-600 px-5 py-3 font-semibold text-slate-100">
              Neem contact op
            </Link>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <p className="mb-3 text-sm font-semibold text-orange-400">Waarom MotoFix?</p>
          <ul className="space-y-3 text-slate-200">
            <li>✔ Ervaren motor monteurs</li>
            <li>✔ Snelle diagnose en heldere prijzen</li>
            <li>✔ Groot assortiment accessoires</li>
            <li>✔ Online afspraken & iDEAL betalingen</li>
          </ul>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-20">
        <h2 className="mb-6 text-2xl font-bold">Onze diensten</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="rounded-xl border border-slate-800 bg-slate-900 p-5">
              <h3 className="mb-2 text-lg font-semibold">{service.title}</h3>
              <p className="text-sm text-slate-300">{service.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

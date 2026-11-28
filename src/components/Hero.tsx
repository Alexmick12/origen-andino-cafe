import { ArrowRight, Clock3, Coffee, MapPin, Mountain } from "lucide-react";
import { heroContent } from "@/data/site";

const metricIcons = {
  mountain: Mountain,
  clock: Clock3,
  map: MapPin,
};

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-12 sm:pt-16 lg:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-terracota/10 blur-3xl"
      />

      <div className="container-andino relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-verde/20 bg-verde/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-verde">
              <span className="h-1.5 w-1.5 rounded-full bg-terracota" />
              {heroContent.eyebrow}
            </span>

            <h1 className="mt-6 max-w-2xl font-serif text-4xl leading-[1.08] tracking-tight text-cafe sm:text-5xl lg:text-6xl">
              {heroContent.title}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-cafe/70 sm:text-lg">
              {heroContent.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={heroContent.primaryCta.href}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-terracota-dark px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-terracota/20 transition-transform hover:-translate-y-0.5"
              >
                {heroContent.primaryCta.label}
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a
                href={heroContent.secondaryCta.href}
                className="inline-flex items-center justify-center rounded-full border border-cafe/20 px-6 py-3.5 text-sm font-semibold text-cafe transition-colors hover:border-verde hover:text-verde"
              >
                {heroContent.secondaryCta.label}
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-cafe/75 sm:text-sm">
              {heroContent.highlights.map((highlight) => (
                <li key={highlight} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-verde" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-auto w-full max-w-md">
            <div className="relative overflow-hidden rounded-[2rem] border border-cafe/10 bg-verde p-6 shadow-2xl shadow-verde/20 sm:p-8">
              <div
                aria-hidden="true"
                className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-terracota/30 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-crema/10 blur-2xl"
              />

              <div className="relative flex items-center justify-between text-crema/80">
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em]">
                  Lote Andino · 001
                </span>
                <Coffee size={22} aria-hidden="true" />
              </div>

              <div className="relative mt-9 grid place-items-center">
                <div className="grid h-48 w-48 place-items-center rounded-full border border-crema/20 bg-crema/10 sm:h-56 sm:w-56">
                  <Coffee
                    size={104}
                    strokeWidth={0.9}
                    className="text-crema/80"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="relative mt-9 text-crema">
                <p className="font-serif text-2xl sm:text-3xl">Cosechado a mano</p>
                <p className="mt-2 text-sm leading-relaxed text-crema/95">
                  Tostado en lotes cortos · Empacado cerca de la fecha de envío
                </p>
                <div className="my-5 h-px bg-crema/20" />
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-crema/95">
                  <span>Origen</span>
                  <span>Colombia</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-3 pb-14 sm:grid-cols-3 sm:gap-4">
          {heroContent.metrics.map((metric) => {
            const Icon = metricIcons[metric.icon];

            return (
              <div
                key={metric.label}
                className="flex min-w-0 items-center gap-4 rounded-2xl border border-cafe/10 bg-white/50 p-4"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-verde/10 text-verde">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xl font-semibold text-cafe">
                    {metric.value}
                    <span className="ml-1 text-xs font-medium text-verde">
                      {metric.unit}
                    </span>
                  </p>
                  <p className="truncate text-xs text-cafe/75">{metric.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

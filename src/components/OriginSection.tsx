import { Flame, Leaf, Sun } from "lucide-react";
import { fairTradeFacts, originSteps } from "@/data/site";
import type { OriginIconName } from "@/data/site";

const stepIcons: Record<OriginIconName, typeof Leaf> = {
  cosecha: Leaf,
  beneficio: Sun,
  tostion: Flame,
};

export default function OriginSection() {
  return (
    <section id="origen" className="border-y border-cafe/10 bg-white/40 py-20 sm:py-24">
      <div className="container-andino">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-terracota-dark">
            Trazabilidad
          </span>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-cafe sm:text-4xl">
            Cada grano cuenta quién lo cultivó.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-cafe/75 sm:text-base">
            Seguimos el café desde la finca hasta la bolsa. Tres etapas claras,
            sin atajos y con nombres propios detrás de cada lote.
          </p>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {originSteps.map((step) => {
            const Icon = stepIcons[step.icon];

            return (
              <li
                key={step.number}
                className="relative min-w-0 rounded-3xl border border-cafe/10 bg-crema p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-verde text-crema">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className="font-serif text-2xl text-terracota-dark">
                    {step.number}
                  </span>
                </div>
                <h3 className="mt-6 font-serif text-xl text-cafe">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cafe/75">
                  {step.description}
                </p>
                <p className="mt-5 border-t border-cafe/10 pt-4 text-xs font-semibold uppercase tracking-[0.12em] text-verde">
                  {step.detail}
                </p>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 grid gap-6 rounded-3xl bg-cafe p-6 text-crema sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h3 className="font-serif text-2xl">Comercio justo, en Colombia</h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-crema/65">
              Pagamos directamente al productor y mantenemos el lote identificable
              en cada etapa. Así el valor del café se reparte donde nace.
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-4">
            {fairTradeFacts.map((fact) => (
              <div key={fact.label} className="min-w-0">
                <dt className="sr-only">{fact.label}</dt>
                <dd>
                  <span className="block font-serif text-2xl text-terracota sm:text-3xl">
                    {fact.value}
                  </span>
                  <span className="mt-1 block text-[11px] leading-snug text-crema/95">
                    {fact.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

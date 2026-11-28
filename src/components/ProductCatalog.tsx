"use client";

import { useEffect, useState } from "react";
import { Coffee, MapPin, Plus } from "lucide-react";
import { useOrder } from "@/context/OrderContext";
import {
  coffees,
  grindFilters,
  roastFilters,
  weightOptions,
} from "@/data/coffees";
import {
  formatAltitude,
  formatCOP,
  getCatalogCount,
  getCoffeePrice,
} from "@/lib/coffee";
import type {
  GrindFilter,
  GrindType,
  RoastFilter,
  WeightOption,
} from "@/types/coffee";

const defaultWeight = weightOptions[0].value;

const cardTones = [
  {
    background: "linear-gradient(145deg, #E9D8B7 0%, #FAF6F0 100%)",
  },
  {
    background: "linear-gradient(145deg, #E8CFC3 0%, #FAF6F0 100%)",
  },
  {
    background: "linear-gradient(145deg, #D6C3AA 0%, #FAF6F0 100%)",
  },
  {
    background: "linear-gradient(145deg, #D8E1CE 0%, #FAF6F0 100%)",
  },
];

export default function ProductCatalog() {
  const [roastFilter, setRoastFilter] = useState<RoastFilter>("Todos");
  const [grindFilter, setGrindFilter] = useState<GrindFilter>("Todos");
  const [weights, setWeights] = useState<Record<string, WeightOption>>({});
  const [grinds, setGrinds] = useState<Record<string, GrindType>>({});
  const [addedId, setAddedId] = useState<string | null>(null);
  const { addItem } = useOrder();

  useEffect(() => {
    if (!addedId) return;

    const timer = window.setTimeout(() => setAddedId(null), 1600);
    return () => window.clearTimeout(timer);
  }, [addedId]);

  const visibleCoffees = coffees.filter((coffee) => {
    const matchesRoast =
      roastFilter === "Todos" || coffee.roastLevel === roastFilter;
    const matchesGrind =
      grindFilter === "Todos" || coffee.availableGrinds.includes(grindFilter);

    return matchesRoast && matchesGrind;
  });

  return (
    <section id="cafes" className="py-20 sm:py-24">
      <div className="container-andino">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-terracota-dark">
              Catálogo
            </span>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-cafe sm:text-4xl">
              Cuatro orígenes, cuatro maneras de empezar el día.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-cafe/75 sm:text-base">
              Elige la tostión y la molienda. Nosotros tostamos después de tu
              pedido para que recibas el café en su mejor momento.
            </p>
          </div>
          <p
            className="shrink-0 rounded-full bg-verde/10 px-4 py-2 text-xs font-semibold text-verde"
            role="status"
            aria-live="polite"
          >
            {visibleCoffees.length} de {getCatalogCount()} orígenes
          </p>
        </div>

        <div className="mt-10 grid gap-5 rounded-3xl border border-cafe/10 bg-white/50 p-5 sm:p-6 lg:grid-cols-2">
          <fieldset className="min-w-0">
            <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-cafe/75">
              Tostión
            </legend>
            <div className="flex flex-wrap gap-2">
              {roastFilters.map((filter) => {
                const active = roastFilter === filter.value;

                return (
                  <button
                    key={filter.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setRoastFilter(filter.value)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "border-cafe bg-cafe text-crema"
                        : "border-cafe/15 bg-crema text-cafe/70 hover:border-verde hover:text-verde"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="min-w-0">
            <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-cafe/75">
              Molienda
            </legend>
            <div className="flex flex-wrap gap-2">
              {grindFilters.map((filter) => {
                const active = grindFilter === filter.value;

                return (
                  <button
                    key={filter.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setGrindFilter(filter.value)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "border-verde bg-verde text-crema"
                        : "border-cafe/15 bg-crema text-cafe/70 hover:border-verde hover:text-verde"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        {visibleCoffees.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {visibleCoffees.map((coffee, index) => {
              const weight = weights[coffee.id] ?? defaultWeight;
              const grind = grinds[coffee.id] ?? coffee.availableGrinds[0];
              const price = getCoffeePrice(coffee, weight);
              const grindSelectId = `catalog-grind-${coffee.id}`;

              return (
                <article
                  key={coffee.id}
                  className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-cafe/10 bg-white/60 transition-shadow hover:shadow-xl hover:shadow-cafe/5"
                >
                  <div
                    className="relative flex h-40 items-start justify-between p-5"
                    style={cardTones[index % cardTones.length]}
                  >
                    <span className="rounded-full bg-crema/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-verde">
                      {coffee.roastLevel}
                    </span>
                    <Coffee
                      size={82}
                      strokeWidth={0.8}
                      className="absolute -bottom-5 right-2 text-cafe/15"
                      aria-hidden="true"
                    />
                    <span className="absolute bottom-4 left-5 inline-flex items-center gap-1 text-xs font-medium text-cafe/75">
                      <MapPin size={13} aria-hidden="true" />
                      {coffee.origin}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-2xl text-cafe">
                        {coffee.name}
                      </h3>
                      <span className="shrink-0 text-right text-[11px] font-semibold text-verde">
                        {formatAltitude(coffee.altitude)}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-cafe/75">
                      {coffee.description}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {coffee.notes.map((note) => (
                        <li
                          key={note}
                          className="rounded-md bg-crema px-2 py-1 text-[11px] font-medium text-cafe/70"
                        >
                          {note}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5">
                      <label
                        htmlFor={grindSelectId}
                        className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-cafe/75"
                      >
                        Molienda
                      </label>
                      <select
                        id={grindSelectId}
                        value={grind}
                        onChange={(event) =>
                          setGrinds((current) => ({
                            ...current,
                            [coffee.id]: event.target.value as GrindType,
                          }))
                        }
                        className="mt-1.5 w-full rounded-xl border border-cafe/15 bg-crema px-3 py-2 text-sm text-cafe"
                      >
                        {coffee.availableGrinds.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="mt-4">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-cafe/75">
                        Presentación
                      </span>
                      <div className="mt-1.5 flex gap-2" role="group" aria-label={`Presentación de ${coffee.name}`}>
                        {weightOptions.map((option) => {
                          const active = weight === option.value;

                          return (
                            <button
                              key={option.value}
                              type="button"
                              aria-pressed={active}
                              onClick={() =>
                                setWeights((current) => ({
                                  ...current,
                                  [coffee.id]: option.value,
                                }))
                              }
                              className={`flex-1 rounded-xl border px-3 py-2 text-sm font-semibold transition-colors ${
                                active
                                  ? "border-verde bg-verde/10 text-verde"
                                  : "border-cafe/15 text-cafe/75 hover:border-verde"
                              }`}
                            >
                              {option.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-auto pt-5">
                      <div className="flex items-end justify-between gap-2">
                        <div>
                          <span className="block text-[11px] uppercase tracking-[0.14em] text-cafe/75">
                            Precio
                          </span>
                          <span className="font-serif text-xl text-cafe">
                            {formatCOP(price)}
                          </span>
                        </div>
                        <span className="max-w-[45%] text-right text-[11px] leading-snug text-cafe/75">
                          {coffee.producer}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          addItem({ coffeeId: coffee.id, grind, weight });
                          setAddedId(coffee.id);
                        }}
                        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cafe px-4 py-3 text-sm font-semibold text-crema transition-colors hover:bg-terracota-dark"
                      >
                        {addedId === coffee.id ? "Agregado al pedido" : "Agregar al pedido"}
                        <Plus size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="mt-8 rounded-2xl border border-dashed border-cafe/20 p-8 text-center text-sm text-cafe/75">
            No hay cafés con esa combinación. Prueba con otra tostión o molienda.
          </p>
        )}
      </div>
    </section>
  );
}

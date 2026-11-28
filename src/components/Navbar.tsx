"use client";

import { useState } from "react";
import { Coffee, Menu, ShoppingBag, X } from "lucide-react";
import { useOrder } from "@/context/OrderContext";
import { navLinks } from "@/data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { itemCount } = useOrder();

  const itemLabel = itemCount === 1 ? "ítem" : "ítems";

  return (
    <header className="sticky top-0 z-40 border-b border-cafe/10 bg-crema/90 backdrop-blur-md">
      <nav
        className="container-andino flex items-center justify-between gap-3 py-3"
        aria-label="Navegación principal"
      >
        <a
          href="#inicio"
          className="flex min-w-0 items-center gap-2 rounded-lg"
          onClick={() => setOpen(false)}
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cafe text-crema">
            <Coffee size={19} aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold leading-tight sm:text-base">
              Origen Andino
            </span>
            <span className="block truncate text-[10px] font-medium uppercase tracking-[0.22em] text-verde">
              Café de Colombia
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-cafe/70 transition-colors hover:text-terracota-dark"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#pedido"
            className="inline-flex items-center gap-2 rounded-full bg-cafe px-3 py-2 text-sm font-semibold text-crema transition-colors hover:bg-verde sm:px-4"
          >
            <ShoppingBag size={17} aria-hidden="true" />
            <span>{itemCount}</span>
            <span className="hidden text-xs font-normal text-crema/95 sm:inline">
              {itemLabel}
            </span>
            <span className="sr-only">en el pedido</span>
          </a>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-cafe/15 text-cafe md:hidden"
            onClick={() => setOpen((current) => !current)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
          >
            {open ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav"
        className={`${open ? "block" : "hidden"} border-t border-cafe/10 bg-crema md:hidden`}
      >
        <div className="container-andino flex flex-col py-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-2 py-3 text-sm font-medium text-cafe/80 hover:bg-crema/70 hover:text-terracota-dark"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

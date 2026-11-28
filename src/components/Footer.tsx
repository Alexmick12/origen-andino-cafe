import { Coffee } from "lucide-react";
import { navLinks } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-cafe/10 bg-crema py-10">
      <div className="container-andino flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-2">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cafe text-crema">
            <Coffee size={16} aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold">
              Origen Andino Café
            </span>
            <span className="block truncate text-xs text-cafe/75">
              Café de especialidad colombiano
            </span>
          </span>
        </div>

        <nav aria-label="Enlaces del pie de página">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-xs font-medium text-cafe/75 hover:text-terracota-dark"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-xs text-cafe/75">© {new Date().getFullYear()} · Medellín, Colombia</p>
      </div>
    </footer>
  );
}

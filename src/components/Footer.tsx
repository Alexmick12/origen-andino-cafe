import BrandLogo from "@/components/BrandLogo";
import { navLinks } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-cafe/10 bg-crema py-10">
      <div className="container-andino flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <BrandLogo />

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

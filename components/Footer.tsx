import { nav } from "@/lib/site";
import { ContactLinks } from "./Contact";
import { Logo } from "./ui";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/12 bg-bg/90 py-14">
      <div className="wrap grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-muted">Reformulação, modernização e desenvolvimento de sites profissionais.</p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-col items-start gap-2">
          {nav.map(([label, href]) => <a key={href} href={href} className="navlink">{label}</a>)}
        </nav>
        <ContactLinks />
      </div>
      <p className="wrap mt-10 text-sm text-muted">© {new Date().getFullYear()} G&amp;R DEVS. Todos os direitos reservados.</p>
    </footer>
  );
}

import { Menu, Sprout, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Button } from "./ui/button";

const navItems = [
  { to: "/", label: "Início" },
  { to: "/plantas", label: "Plantas" },
  { to: "/problemas", label: "Diagnóstico" },
  { to: "/favoritos", label: "Favoritos" },
  { to: "/minhas-plantas", label: "Minhas plantas" }
];

function Logo() {
  return (
    <span className="flex items-center gap-2.5 font-display text-2xl font-medium">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-moss text-primary">
        <Sprout aria-hidden="true" className="h-5 w-5" />
      </span>
      Florae
    </span>
  );
}

export function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-background supports-[min-height:100dvh]:min-h-dvh">
      <a href="#conteudo" className="sr-only rounded-md bg-moss px-4 py-2 font-semibold text-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60]">
        Pular para o conteúdo
      </a>
      <header className="sticky top-0 z-50 shrink-0 border-b border-white/10 bg-primary/95 text-cream backdrop-blur supports-[backdrop-filter]:bg-primary/85">
        <div className="section-shell flex h-16 items-center justify-between">
          <Link to="/" aria-label="Florae, início"><Logo /></Link>
          <nav aria-label="Principal" className="hidden items-center gap-1 text-sm font-medium md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) => `rounded-full px-3.5 py-2 transition ${isActive ? "bg-moss text-primary" : "text-cream/80 hover:bg-cream/10 hover:text-cream"}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <Button className="md:hidden" size="icon" variant="outline" onClick={() => setOpen((value) => !value)} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
        {open && (
          <nav aria-label="Menu móvel" className="section-shell grid gap-1 pb-4 text-sm font-medium md:hidden">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) => `rounded-lg px-3 py-3 ${isActive ? "bg-moss text-primary" : "text-cream/85 hover:bg-white/10"}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>
      <main id="conteudo" className="flex-1">
        <Outlet />
      </main>
      <footer className="shrink-0 bg-primary text-cream">
        <div className="section-shell flex flex-col gap-6 py-9 md:flex-row md:items-center md:justify-between">
          <div>
            <Logo />
            <p className="mt-3 max-w-md text-sm leading-6 text-cream/65">
              Catálogo de plantas e diário de cuidados para o cultivo no dia a dia.
            </p>
          </div>
          <nav aria-label="Rodapé" className="hidden flex-wrap gap-x-6 gap-y-2 text-sm md:flex">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} className="text-cream/70 transition hover:text-moss">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}

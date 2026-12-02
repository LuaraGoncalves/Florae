import { ArrowRight, BookOpenText, CheckCircle2, Droplets, Leaf, NotebookPen, Search, Stethoscope, SunMedium } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PlantCard } from "../components/PlantCard";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { api } from "../services/api";
import { useAsync } from "../hooks/useAsync";
import { LoadError } from "../components/LoadError";

const categoryCards: Array<[string, string, LucideIcon, string]> = [
  ["Interior", "Plantas para sala e escritório", Leaf, "environment=interior"],
  ["Fáceis", "Para quem está começando", CheckCircle2, "difficulty=EASY"],
  ["Meia-sombra", "Luz suave e filtrada", SunMedium, "light=meia-sombra"],
  ["Umidade", "Banheiros claros e cantos úmidos", Droplets, "humidity=alta"]
];

const features: Array<[string, string, LucideIcon, string]> = [
  ["Cuidados claros", "Luz, rega, temperatura, umidade e substrato organizados em uma única página.", BookOpenText, "/plantas"],
  ["Diagnóstico simples", "Folhas amarelas, pontas marrons e outros sinais com causas e o que fazer.", Stethoscope, "/problemas"],
  ["Diário de cuidados", "Registre regas, adubações e podas de cada planta da sua coleção.", NotebookPen, "/minhas-plantas"]
];

export function HomePage() {
  const navigate = useNavigate();
  const { data: plants, error, loading } = useAsync(() => api.listPlants({ difficulty: "EASY" }), []);
  const featured = plants?.filter(plant => plant.difficulty === "EASY").slice(0, 3) ?? [];

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const search = String(form.get("search") ?? "").trim();
    navigate(search ? `/plantas?search=${encodeURIComponent(search)}` : "/plantas");
  }

  return (
    <>
      <section className="leaf-pattern relative overflow-hidden bg-primary text-cream">
        <div className="section-shell grid min-h-[calc(100svh-4rem)] items-center gap-12 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
          <div className="relative z-10">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-moss/25 bg-cream/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-moss">
              <Leaf aria-hidden="true" className="h-3.5 w-3.5" />
              Diário de cultivo
            </p>
            <h1 className="max-w-2xl text-5xl font-medium leading-[1.05] text-cream sm:text-6xl lg:text-7xl">
              Cuide melhor de <em className="font-normal text-moss">cada planta</em> da sua casa.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-cream/75">
              Pesquise espécies, entenda sinais comuns e acompanhe os cuidados da sua coleção em um só lugar.
            </p>
            <form onSubmit={handleSearch} role="search" className="mt-9 flex max-w-xl flex-col gap-2 rounded-xl bg-cream p-2 shadow-lift sm:flex-row">
              <label htmlFor="home-search" className="sr-only">Buscar planta</label>
              <div className="relative flex-1">
                <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/45" />
                <Input id="home-search" name="search" placeholder="Pesquise por Jiboia, Zamioculca..." className="border-transparent bg-transparent pl-10 focus:border-transparent focus:ring-0" />
              </div>
              <Button type="submit" variant="dark">Buscar</Button>
            </form>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button variant="onDark" onClick={() => navigate("/plantas")}>
                Ver todas as plantas
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="onDark" onClick={() => navigate("/problemas")}>
                Diagnosticar um problema
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div aria-hidden="true" className="absolute -inset-6 rounded-t-full bg-leaf/50 blur-2xl" />
            <div className="relative overflow-hidden rounded-b-2xl rounded-t-full border border-moss/15 bg-[#eef0ec] shadow-lift">
              <img
                className="aspect-[4/5] w-full object-cover"
                src="https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=1000&q=80"
                alt="Costela-de-adão em vaso branco"
              />
            </div>
            <div className="absolute -bottom-5 left-1/2 w-[85%] -translate-x-1/2 rounded-xl border border-border bg-cream/95 p-4 text-primary shadow-lift backdrop-blur sm:left-auto sm:right-[-1rem] sm:w-72 sm:translate-x-0">
              <p className="eyebrow mb-1.5">Dica do dia</p>
              <p className="text-sm leading-6">
                A Costela-de-adão gosta de luz indireta e regas moderadas quando a terra começa a secar.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Explore por estilo</p>
              <h2 className="mt-3 text-4xl font-medium sm:text-5xl">Qual planta combina com você?</h2>
              <p className="mt-4 max-w-lg leading-7 text-primary/70">Atalhos para encontrar a planta certa para sua casa e rotina.</p>
            </div>
            <Link to="/plantas" className="inline-flex items-center gap-2 text-sm font-semibold text-leaf hover:text-primary">
              Abrir catálogo completo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {categoryCards.map(([title, text, Icon, slug]) => (
              <Link
                key={title}
                to={`/plantas?${slug}`}
                className="group relative flex min-h-40 flex-col justify-between gap-6 overflow-hidden rounded-xl bg-leaf p-4 text-cream sm:min-h-48 sm:p-6 transition hover:-translate-y-1 hover:bg-primary hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span aria-hidden="true" className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-moss/10 transition group-hover:scale-125" />
                <span className="relative grid h-12 w-12 place-items-center rounded-full bg-moss text-primary">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <span className="relative">
                  <span className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-medium sm:text-2xl">{title}</h3>
                    <ArrowRight aria-hidden="true" className="h-5 w-5 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-cream/70 sm:text-sm">{text}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-white/60 py-20">
        <div className="section-shell">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Em destaque</p>
              <h2 className="mt-3 text-4xl font-medium sm:text-5xl">Plantas para começar</h2>
            </div>
            <Link to="/plantas?difficulty=EASY" className="hidden items-center gap-2 text-sm font-semibold text-leaf hover:text-primary sm:inline-flex">
              Ver catálogo
            </Link>
          </div>
          {error && <LoadError message={error} />}
          {loading && (
            <div className="grid gap-6 md:grid-cols-3" aria-hidden="true">
              {[0, 1, 2].map((item) => <div key={item} className="h-96 animate-pulse rounded-xl bg-mint/50" />)}
            </div>
          )}
          {!loading && !error && featured.length === 0 && (
            <p className="rounded-xl border border-dashed border-primary/20 p-8 text-center text-primary/70">Nenhuma planta de cuidado fácil cadastrada.</p>
          )}
          {featured.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featured.map((plant) => (
                <PlantCard key={plant.id} plant={plant} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell">
          <div className="max-w-2xl">
            <p className="eyebrow">Como o Florae ajuda</p>
            <h2 className="mt-3 text-4xl font-medium sm:text-5xl">Tudo o que sua planta precisa, sem complicação.</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {features.map(([title, text, Icon, to], index) => (
              <Link key={title} to={to} className="group rounded-xl border border-border bg-white p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-moss text-leaf">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <span className="font-display text-3xl text-primary/15">0{index + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-medium">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-primary/70">{text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

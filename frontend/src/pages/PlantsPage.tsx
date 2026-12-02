import { Search, SlidersHorizontal, Sprout } from "lucide-react";
import { EmptyState, PageHeader } from "../components/PageHeader";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PlantCard } from "../components/PlantCard";
import { LoadError } from "../components/LoadError";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { useAsync } from "../hooks/useAsync";
import { difficultyLabels } from "../lib/utils";
import { plantConditions } from "../lib/plantOptions";
import { api } from "../services/api";
import type { Difficulty } from "../types";

const difficultyOptions: Array<{ value: Difficulty; label: string }> = [
  { value: "EASY", label: "Fácil" },
  { value: "MEDIUM", label: "Médio" },
  { value: "HARD", label: "Difícil" }
];

export function PlantsPage() {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get("search") ?? "");
  const category = params.get("category") ?? "";
  const difficulty = params.get("difficulty") ?? "";
  const { data: categories, error: categoryError } = useAsync(() => api.listCategories(), []);
  const { data: plants, loading, error } = useAsync(
    () => api.listPlants({ search: params.get("search") ?? "", category, difficulty, environment: params.get("environment") ?? "", light: params.get("light") ?? "", humidity: params.get("humidity") ?? "" }),
    [params.toString()]
  );

  const activeLabel = useMemo(() => {
    const parts = [];
    if (params.get("search")) parts.push(`Busca: ${params.get("search")}`);
    if (category) parts.push(categories?.find((item) => item.slug === category)?.name ?? category);
    if (difficulty) parts.push(difficultyLabels[difficulty as Difficulty]);
    if (params.get("environment")) parts.push(`Ambiente: ${params.get("environment")}`);
    if (params.get("light")) parts.push(`Iluminação: ${params.get("light")}`);
    if (params.get("humidity")) parts.push(`Umidade: ${params.get("humidity")}`);
    return parts.join(" • ");
  }, [category, categories, difficulty, params]);

  function updateFilter(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next);
  }

  return (
    <section className="section-shell py-12 lg:py-16">
      <PageHeader eyebrow="Catálogo" title="Encontre sua planta" description="Pesquise por nome, veja categorias e filtre pelo nível de cuidado.">
        <form
          role="search"
          className="flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            updateFilter("search", search);
          }}
        >
          <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar planta" aria-label="Buscar planta" />
          <Button type="submit" variant="dark" size="icon" className="h-11 w-11 shrink-0" aria-label="Buscar">
            <Search className="h-5 w-5" />
          </Button>
        </form>
      </PageHeader>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside>
          <Card className="p-5 lg:sticky lg:top-24">
            <div className="mb-5 flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 font-semibold">
                <SlidersHorizontal className="h-5 w-5 text-leaf" />
                Filtros
              </span>
              {activeLabel && (
                <button type="button" className="text-xs font-semibold text-leaf underline-offset-4 hover:underline" onClick={() => { setSearch(""); setParams(new URLSearchParams()); }}>
                  Limpar
                </button>
              )}
            </div>
            <div className="space-y-6">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary/55">Categorias</p>
                <div className="flex flex-wrap gap-1.5 lg:grid lg:gap-1">
                  <Button size="sm" className="justify-start rounded-full lg:rounded-lg" variant={!category ? "dark" : "ghost"} onClick={() => updateFilter("category", "")}>
                    Todas
                  </Button>
                  {categories?.map((item) => (
                    <Button
                      key={item.id}
                      size="sm" className="justify-start rounded-full lg:rounded-lg"
                      variant={category === item.slug ? "dark" : "ghost"}
                      onClick={() => updateFilter("category", item.slug)}
                    >
                      {item.name}
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary/55">Dificuldade</p>
                <div className="flex flex-wrap gap-1.5 lg:grid lg:gap-1">
                  {difficultyOptions.map((item) => (
                    <Button
                      key={item.value}
                      size="sm" className="justify-start rounded-full lg:rounded-lg"
                      variant={difficulty === item.value ? "dark" : "ghost"}
                      onClick={() => updateFilter("difficulty", difficulty === item.value ? "" : item.value)}
                    >
                      {item.label}
                    </Button>
                  ))}
                </div>
              </div>
              {plantConditions.map(({ key, label, options }) => (
                <label key={key} className="grid gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary/55">
                  {label}
                  <select aria-label={label} className="field" value={params.get(key) ?? ""} onChange={event => updateFilter(key, event.target.value)}>
                    <option value="">Todos</option>
                    {params.get(key) && !options.some(option => option === params.get(key)) && <option value={params.get(key)!}>{params.get(key)}</option>}
                    {options.map(option => <option key={option} value={option}>{option}</option>)}
                  </select>
                </label>
              ))}
            </div>
          </Card>
        </aside>

        <div>
          <div className="mb-5 flex min-h-7 flex-wrap items-center gap-3 text-sm text-primary/60">
            {!loading && !error && plants && <span>{plants.length} {plants.length === 1 ? "planta" : "plantas"}</span>}
            {activeLabel && <Badge>{activeLabel}</Badge>}
          </div>
          {error || categoryError ? <LoadError message={error || categoryError!} /> : loading ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3" aria-label="Carregando plantas...">
              {[0, 1, 2].map((item) => <div key={item} className="h-96 animate-pulse rounded-xl bg-mint/50" />)}
            </div>
          ) : plants?.length ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {plants.map((plant) => (
                <PlantCard key={plant.id} plant={plant} />
              ))}
            </div>
          ) : (
            <EmptyState icon={<Sprout className="h-6 w-6" />} title="Nenhuma planta encontrada">
              Tente limpar filtros ou buscar por outro nome.
            </EmptyState>
          )}
        </div>
      </div>
    </section>
  );
}

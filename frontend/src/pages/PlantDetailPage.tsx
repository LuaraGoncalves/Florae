import { AlertTriangle, ChevronDown, ChevronLeft, Droplets, Home, Lightbulb, Scissors, Sprout, SunMedium, Thermometer, Waves, Leaf } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { useAsync } from "../hooks/useAsync";
import { difficultyLabels, difficultyStyles } from "../lib/utils";
import { api } from "../services/api";
import { LoadError } from "../components/LoadError";
import { PlantImage } from "../components/PlantImage";
import { PlantActions } from "../components/PlantActions";

export function PlantDetailPage() {
  const { id = "" } = useParams();
  const { data: plant, loading, error } = useAsync(() => api.getPlant(id), [id]);
  if (error) return <section className="section-shell py-16"><LoadError message={error} /></section>;

  if (loading) {
    return (
      <section className="bg-primary" aria-busy="true">
        <div className="section-shell grid gap-10 py-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="aspect-[4/5] animate-pulse rounded-2xl bg-leaf/60" />
          <div className="space-y-4 self-center">
            <div className="h-6 w-24 animate-pulse rounded-full bg-leaf/60" />
            <div className="h-16 w-3/4 animate-pulse rounded-lg bg-leaf/60" />
            <p className="text-cream/70">Carregando detalhes...</p>
          </div>
        </div>
      </section>
    );
  }

  if (!plant) {
    return (
      <section className="section-shell py-16">
        <Card className="p-10 text-center">
          <h1 className="text-3xl font-medium">Planta não encontrada</h1>
          <Link to="/plantas" className="mt-6 inline-flex">
            <Button variant="dark">Voltar ao catálogo</Button>
          </Link>
        </Card>
      </section>
    );
  }

  const care: Array<[string, string, LucideIcon, string]> = [
    ["Iluminação", plant.light, SunMedium, "bg-[#fbeedd] text-clay"],
    ["Rega", plant.watering, Droplets, "bg-[#e3eef4] text-[#2f6680]"],
    ["Temperatura", plant.temperature, Thermometer, "bg-[#f6e3d4] text-[#8a4a1f]"],
    ["Umidade", plant.humidity, Waves, "bg-[#e3eef4] text-[#2f6680]"],
    ["Substrato", plant.substrate, Sprout, "bg-sand text-[#6b5a35]"],
    ["Adubação", plant.fertilizing, Leaf, "bg-moss text-leaf"],
    ["Poda", plant.pruning, Scissors, "bg-moss text-leaf"]
  ];

  return (
    <>
      <section className="leaf-pattern bg-primary text-cream">
        <div className="section-shell py-10 lg:py-14">
          <Link to="/plantas" className="mb-8 inline-flex items-center gap-1 rounded-full text-sm font-medium text-cream/70 transition hover:text-moss">
            <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            Catálogo
          </Link>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
            <div className="overflow-hidden rounded-2xl bg-leaf shadow-lift">
              <PlantImage className="aspect-[4/5] h-full w-full object-cover" src={plant.imageUrl} alt={plant.name} />
            </div>
            <div className="min-w-0">
              <div className="mb-5 flex flex-wrap gap-2">
                <Badge className={difficultyStyles[plant.difficulty]}>{difficultyLabels[plant.difficulty]}</Badge>
                {plant.categories.map(({ category }) => (
                  <Badge key={category.id} className="bg-cream/10 text-cream ring-1 ring-cream/15">
                    {category.name}
                  </Badge>
                ))}
              </div>
              <h1 className="break-words text-5xl font-medium leading-[1.05] text-moss sm:text-6xl lg:text-7xl">{plant.name}</h1>
              <p className="mt-3 text-lg italic text-cream/60">{plant.scientificName}</p>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-cream/80">{plant.description}</p>
              {plant.environment && (
                <div className="mt-7 flex gap-4 rounded-xl border border-moss/20 bg-cream/[0.06] p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-moss/15 text-moss">
                    <Home aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-moss/80">Ambiente ideal</p>
                    <p className="mt-1 text-sm leading-6 text-cream/80">{plant.environment}</p>
                  </div>
                </div>
              )}
              <PlantActions plant={plant} tone="dark" className="mt-7" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell py-16 lg:py-20">
        <p className="eyebrow">Guia de cultivo</p>
        <h2 className="mt-3 text-4xl font-medium sm:text-5xl">Cuidados</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {care.map(([title, text, Icon, tone]) => (
            <Card key={title} className="p-6">
              <span className={`mb-5 grid h-11 w-11 place-items-center rounded-full ${tone}`}>
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-primary/55">{title}</h3>
              <p className="mt-2 leading-7 text-primary">{text}</p>
            </Card>
          ))}
        </div>
      </section>

      {(plant.tips.length > 0 || plant.problems.length > 0) && (
        <section className="border-t border-border bg-white/60 py-16 lg:py-20">
          <div className={`section-shell grid gap-12 ${plant.tips.length > 0 && plant.problems.length > 0 ? "lg:grid-cols-2" : ""}`}>
            {plant.tips.length > 0 && (
              <div className="min-w-0">
                <h2 className="text-3xl font-medium sm:text-4xl">Informações e dicas</h2>
                <ul className="mt-8 space-y-3">
                  {plant.tips.map((tip, index) => (
                    <li key={`${index}-${tip}`} className="flex gap-4 rounded-xl border border-border bg-white p-4 text-sm leading-6 shadow-soft">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-moss text-leaf">
                        <Lightbulb aria-hidden="true" className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 self-center break-words">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {plant.problems.length > 0 && (
              <div className="min-w-0">
                <h2 className="text-3xl font-medium sm:text-4xl">Problemas e cuidados</h2>
                <div className="mt-8 grid gap-4">
                  {plant.problems.map(({ problem }) => (
                    <article key={problem.id} className="rounded-xl border border-border bg-white p-6 shadow-soft">
                      <div className="flex gap-3">
                        <AlertTriangle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-clay" />
                        <div className="min-w-0">
                          <h3 className="text-lg font-semibold leading-6">{problem.name}</h3>
                          <p className="mt-2 text-sm leading-6 text-primary/70">{problem.description}</p>
                        </div>
                      </div>
                      <div className="mt-5 rounded-lg bg-moss/40 p-4">
                        <h4 className="text-sm font-semibold">O que fazer</h4>
                        <p className="mt-1 text-sm leading-6">{problem.recommendation}</p>
                      </div>
                      <details className="group mt-4 text-sm">
                        <summary className="flex cursor-pointer list-none items-center gap-1 font-semibold text-leaf focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                          <ChevronDown aria-hidden="true" className="h-4 w-4 transition group-open:rotate-180" />
                          <span>Possíveis causas</span>
                        </summary>
                        <p className="mt-2 pl-5 leading-6 text-primary/80">{problem.causes}</p>
                      </details>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}

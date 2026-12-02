import { AlertTriangle, ArrowRight, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";
import { Card } from "../components/ui/card";
import { useAsync } from "../hooks/useAsync";
import { api } from "../services/api";
import { LoadError } from "../components/LoadError";
import { EmptyState, PageHeader } from "../components/PageHeader";

export function ProblemsPage() {
  const { data: problems, loading, error } = useAsync(() => api.listProblems(), []);
  const { data: plants, error: plantError } = useAsync(() => api.listPlants(), []);

  return (
    <section className="section-shell py-12 lg:py-16">
      <PageHeader
        eyebrow="Diagnóstico"
        title="O que está acontecendo com sua planta?"
        description="Escolha um sinal e veja causas prováveis, cuidados e plantas relacionadas."
      />

      {error || plantError ? <LoadError message={error || plantError!} /> : loading ? (
        <div className="grid gap-6 lg:grid-cols-3" aria-label="Carregando problemas...">
          {[0, 1, 2].map((item) => <div key={item} className="h-80 animate-pulse rounded-xl bg-mint/50" />)}
        </div>
      ) : !problems?.length ? (
        <EmptyState icon={<Stethoscope className="h-6 w-6" />} title="Nenhum problema cadastrado">
          Os sinais e cuidados aparecem aqui assim que forem cadastrados no painel.
        </EmptyState>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem) => {
            const related = plants?.filter((plant) => plant.problems.some((item) => item.problem.id === problem.id || item.problem.slug === problem.slug)) ?? [];
            return (
              <Card key={problem.id} className="flex flex-col p-6">
                <span className="mb-5 grid h-11 w-11 place-items-center rounded-full bg-[#fbeedd] text-clay">
                  <AlertTriangle aria-hidden="true" className="h-5 w-5" />
                </span>
                <h2 className="text-2xl font-medium">{problem.name}</h2>
                <p className="mt-3 text-sm leading-6 text-primary/70">{problem.description}</p>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-primary/55">Possíveis causas</dt>
                    <dd className="mt-1 leading-6">{problem.causes}</dd>
                  </div>
                  <div className="rounded-lg bg-moss/40 p-4">
                    <dt className="font-semibold">O que fazer</dt>
                    <dd className="mt-1 leading-6">{problem.recommendation}</dd>
                  </div>
                </dl>
                {related.length > 0 && (
                  <div className="mt-auto pt-5">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary/55">Plantas relacionadas</p>
                    <div className="flex flex-wrap gap-2">
                      {related.map((plant) => (
                        <Link
                          key={plant.id}
                          to={`/plantas/${plant.slug}`}
                          className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs font-semibold text-primary transition hover:border-primary hover:bg-moss"
                        >
                          {plant.name}
                          <ArrowRight aria-hidden="true" className="h-3 w-3" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </section>
  );
}

import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useGarden } from "../services/garden";
import { PlantImage } from "../components/PlantImage";
import { PlantActions } from "../components/PlantActions";

export function FavoritesPage() {
  const { data, error } = useGarden();
  return <section className="section-shell py-10 lg:py-14">
    <p className="eyebrow">Sua seleção</p>
    <h1 className="mt-2 text-4xl font-medium">Favoritos</h1>
    <p className="mt-2 text-sm text-primary/70">Salvos neste navegador.</p>
    {error && <p role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">{error}</p>}
    {!error && !data.favorites.length && (
      <div className="mt-8 flex flex-col items-center rounded-xl border border-dashed border-primary/20 bg-white/60 px-6 py-10 text-center">
        <span className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-moss text-leaf"><Heart aria-hidden="true" className="h-5 w-5" /></span>
        <p>Nenhuma planta favorita ainda.</p>
        <Link className="mt-4 inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-cream hover:bg-leaf" to="/plantas">Explorar catálogo</Link>
      </div>
    )}
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {data.favorites.map(plant => <article key={plant.id} className="group overflow-hidden rounded-xl border border-border/80 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
        <Link to={`/plantas/${plant.slug}`} className="block overflow-hidden"><PlantImage src={plant.imageUrl} alt={plant.name} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" /></Link>
        <div className="p-5 pb-3">
          <Link to={`/plantas/${plant.slug}`}><h2 className="break-words text-2xl font-medium hover:text-leaf">{plant.name}</h2></Link>
          <p className="mt-1 text-sm italic text-primary/55">{plant.scientificName}</p>
          <PlantActions plant={plant} className="mt-4" />
        </div>
      </article>)}
    </div>
  </section>;
}

import { ArrowUpRight, Droplets, SunMedium } from "lucide-react";
import { Link } from "react-router-dom";
import { difficultyLabels, difficultyStyles } from "../lib/utils";
import type { Plant } from "../types";
import { Badge } from "./ui/badge";
import { PlantActions } from "./PlantActions";
import { PlantImage } from "./PlantImage";

export function PlantCard({ plant }: { plant: Plant }) {
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-border/80 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link to={`/plantas/${plant.slug}`} className="flex flex-1 flex-col focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary">
        <div className="relative aspect-[4/3] overflow-hidden bg-mint">
          <PlantImage className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={plant.imageUrl} alt={plant.name} />
          <Badge className={`absolute left-4 top-4 shadow-sm ${difficultyStyles[plant.difficulty]}`}>{difficultyLabels[plant.difficulty]}</Badge>
          <span aria-hidden="true" className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-primary opacity-0 shadow-sm transition group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-4 p-5">
          <div>
            <h3 className="font-display text-2xl font-medium leading-tight">{plant.name}</h3>
            <p className="mt-1 text-sm italic text-primary/55">{plant.scientificName}</p>
          </div>
          <p className="line-clamp-3 text-sm leading-6 text-primary/70">{plant.description}</p>
          <div className="mt-auto grid gap-2 border-t border-border pt-4 text-sm text-primary/75">
            <span className="flex items-start gap-2">
              <SunMedium aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
              <span className="line-clamp-2">{plant.light}</span>
            </span>
            <span className="flex items-start gap-2">
              <Droplets aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
              <span className="line-clamp-2">{plant.watering}</span>
            </span>
          </div>
        </div>
      </Link>
      <PlantActions plant={plant} className="px-5 pb-3" />
    </article>
  );
}

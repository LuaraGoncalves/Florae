import type { ReactNode } from "react";

export function PageHeader({ eyebrow, title, description, children }: { eyebrow: string; title: string; description?: ReactNode; children?: ReactNode }) {
  return (
    <div className="mb-10 flex flex-col gap-6 border-b border-border pb-8 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-medium leading-tight sm:text-5xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl leading-7 text-primary/70">{description}</p>}
      </div>
      {children && <div className="w-full lg:w-auto lg:min-w-[340px]">{children}</div>}
    </div>
  );
}

export function EmptyState({ icon, title, children }: { icon: ReactNode; title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-primary/20 bg-white/60 px-6 py-14 text-center">
      <div className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-moss text-leaf">{icon}</div>
      <h2 className="text-2xl font-medium">{title}</h2>
      {children && <div className="mt-3 max-w-md text-sm leading-6 text-primary/70">{children}</div>}
    </div>
  );
}

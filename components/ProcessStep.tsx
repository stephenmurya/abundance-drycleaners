import Image from "next/image";

import type { ProcessItem } from "@/lib/site-data";

type ProcessStepProps = {
  item: ProcessItem;
};

export function ProcessStep({ item }: ProcessStepProps) {
  return (
    <article className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft">
      <div className="relative aspect-[4/3]">
        <Image
          alt={item.image.alt}
          className="h-full w-full object-cover"
          fill
          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 48vw, 100vw"
          src={item.image.src}
        />
      </div>
      <div className="p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">Step {item.step}</p>
        <h3 className="mt-3 text-xl font-semibold text-slate-900">{item.title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
      </div>
    </article>
  );
}

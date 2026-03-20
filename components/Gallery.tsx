import Image from "next/image";

import type { GalleryItem } from "@/lib/site-data";

type GalleryProps = {
  items: GalleryItem[];
};

export function Gallery({ items }: GalleryProps) {
  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <figure
          key={item.title}
          className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft"
        >
          <div className="relative aspect-[4/3]">
            <Image
              alt={item.alt}
              className="h-full w-full object-cover"
              fill
              sizes="(min-width: 1280px) 28vw, (min-width: 640px) 44vw, 100vw"
              src={item.src}
            />
          </div>
          <figcaption className="p-5">
            <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">{item.description}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

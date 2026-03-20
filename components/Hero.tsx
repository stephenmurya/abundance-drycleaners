import Image from "next/image";

import { ContactButtons } from "@/components/ContactButtons";
import { CheckIcon } from "@/components/Icons";

type HeroStat = {
  value: string;
  label: string;
};

type HeroProps = {
  badge: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  highlights: string[];
  stats?: HeroStat[];
};

export function Hero({ badge, title, description, imageSrc, imageAlt, highlights, stats = [] }: HeroProps) {
  return (
    <section className="overflow-hidden border-b border-slate-200 bg-white bg-soft-radial">
      <div className="page-shell section-shell">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="pill">{badge}</p>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">{description}</p>
            <div className="mt-8">
              <ContactButtons />
            </div>
            <ul className="mt-8 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
              {highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white/80 p-4">
                  <span className="mt-0.5 rounded-full bg-fresh-50 p-1 text-fresh-600">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <span className="leading-6">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="absolute inset-x-6 inset-y-8 rounded-[2rem] bg-brand-100/70 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft">
              <Image
                alt={imageAlt}
                className="h-full w-full object-cover"
                height={900}
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                src={imageSrc}
                width={1000}
              />
            </div>
          </div>
        </div>
        {stats.length ? (
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="subtle-panel">
                <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-500">{stat.label}</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">{stat.value}</p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

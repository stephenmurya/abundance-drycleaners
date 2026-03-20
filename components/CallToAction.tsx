import { ContactButtons } from "@/components/ContactButtons";

type CallToActionProps = {
  title: string;
  description: string;
};

export function CallToAction({ title, description }: CallToActionProps) {
  return (
    <section className="section-shell">
      <div className="page-shell">
        <div className="overflow-hidden rounded-[2rem] bg-brand-700 px-6 py-10 text-white shadow-soft sm:px-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-100">Get Your Clothes Spotless Today</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
              <p className="mt-4 max-w-3xl text-base leading-7 text-brand-50/95">{description}</p>
            </div>
            <div className="rounded-[1.5rem] bg-white/10 p-1">
              <ContactButtons />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { siteConfig } from "@/lib/site-data";

export function ContactDetails() {
  const items = [
    {
      icon: MapPinIcon,
      title: "Visit Our Shop",
      content: siteConfig.address,
      href: "https://maps.google.com/?q=99+Bamgbose+Street,+Lagos+Island,+Lagos,+Nigeria",
      external: true
    },
    {
      icon: PhoneIcon,
      title: "Call Us Directly",
      content: siteConfig.phoneDisplay,
      href: siteConfig.phoneHref
    },
    {
      icon: WhatsAppIcon,
      title: "Chat on WhatsApp",
      content: `Message ${siteConfig.phoneDisplay}`,
      href: siteConfig.whatsappHref,
      external: true
    },
    {
      icon: ClockIcon,
      title: "Business Hours",
      content: `${siteConfig.hours} | ${siteConfig.sunday}`
    }
  ];

  return (
    <div className="grid gap-4">
      {items.map((item) => {
        const Icon = item.icon;

        const card = (
          <div className="surface-card">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{item.content}</p>
              </div>
            </div>
          </div>
        );

        if (!item.href) {
          return <div key={item.title}>{card}</div>;
        }

        return (
          <a
            key={item.title}
            href={item.href}
            rel={item.external ? "noreferrer" : undefined}
            target={item.external ? "_blank" : undefined}
          >
            {card}
          </a>
        );
      })}
    </div>
  );
}

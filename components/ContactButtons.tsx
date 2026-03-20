import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { siteConfig } from "@/lib/site-data";
import { cn } from "@/lib/utils";

type ContactButtonsProps = {
  centered?: boolean;
  compact?: boolean;
  className?: string;
};

export function ContactButtons({ centered = false, compact = false, className }: ContactButtonsProps) {
  const sizing = compact ? "px-4 py-2.5 text-sm" : "px-5 py-3";

  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row", centered && "justify-center", className)}>
      <a className={cn("btn-primary", sizing)} href={siteConfig.phoneHref}>
        <PhoneIcon className="h-5 w-5" />
        <span>Call {siteConfig.phoneDisplay}</span>
      </a>
      <a
        className={cn("btn-secondary", sizing)}
        href={siteConfig.whatsappHref}
        rel="noreferrer"
        target="_blank"
      >
        <WhatsAppIcon className="h-5 w-5 text-fresh-600" />
        <span>WhatsApp Now</span>
      </a>
    </div>
  );
}

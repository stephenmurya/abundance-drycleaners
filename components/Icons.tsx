import { SVGProps } from "react";

export type IconName =
  | "sparkles"
  | "shirt"
  | "iron"
  | "briefcase"
  | "fabric"
  | "bedding"
  | "mapPin"
  | "shield"
  | "clock"
  | "phone"
  | "whatsapp"
  | "menu"
  | "close"
  | "check";

type IconProps = SVGProps<SVGSVGElement>;

function baseProps(props: IconProps) {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props
  };
}

export function SparklesIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z" />
      <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z" />
      <path d="M5 15l.7 1.6L7.3 17l-1.6.7L5 19.3l-.7-1.6L2.7 17l1.6-.4L5 15z" />
    </svg>
  );
}

export function ShirtIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M8 6l4-2 4 2 2 4-2 2v7a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-7l-2-2 2-4z" />
      <path d="M10 6l2 2 2-2" />
    </svg>
  );
}

export function IronIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M5 14h13a1 1 0 0 1 1 1 4 4 0 0 1-4 4H7a4 4 0 0 1-4-4c0-.6.4-1 1-1z" />
      <path d="M8 14V9a4 4 0 0 1 4-4h2a3 3 0 0 1 3 3v1H9.5" />
      <path d="M11 17h.01M14 17h.01" />
    </svg>
  );
}

export function BriefcaseIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <rect x="3" y="7" width="18" height="12" rx="2" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
      <path d="M3 12h18" />
    </svg>
  );
}

export function FabricIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M6 4h12v5l-2 2 2 2v7H6v-7l2-2-2-2V4z" />
      <path d="M6 9h12M8 4v5M16 4v5" />
    </svg>
  );
}

export function BeddingIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M4 8h16a2 2 0 0 1 2 2v7H2v-7a2 2 0 0 1 2-2z" />
      <path d="M6 8V6a2 2 0 0 1 2-2h3v4M12 8V5a1 1 0 0 1 1-1h3a2 2 0 0 1 2 2v2" />
      <path d="M2 17v2M22 17v2" />
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M12 21s6-5.4 6-11a6 6 0 1 0-12 0c0 5.6 6 11 6 11z" />
      <circle cx="12" cy="10" r="2" />
    </svg>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M12 3l7 3v6c0 4.4-3 7.8-7 9-4-1.2-7-4.6-7-9V6l7-3z" />
      <path d="M9.5 12.5l1.7 1.7 3.3-4" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M7.5 4h2l1.1 4-1.6 1.6a14 14 0 0 0 5.4 5.4L16 13.4l4 1.1v2a2 2 0 0 1-2.2 2 16 16 0 0 1-12.6-12.6A2 2 0 0 1 7.5 4z" />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M20 11.5A8.5 8.5 0 1 1 5.4 17.7L4 21l3.5-1.2A8.5 8.5 0 0 1 20 11.5z" />
      <path d="M9.5 8.8c.2-.5.4-.5.7-.5h.6c.2 0 .4 0 .6.5.2.4.7 1.7.7 1.8.1.2.1.4 0 .6-.1.2-.2.3-.4.5-.2.1-.4.4-.5.5-.1.1-.2.3-.1.5.1.2.6 1 1.3 1.6.9.8 1.6 1 1.8 1.1.2.1.4.1.5-.1.2-.2.7-.8.9-1 .2-.2.3-.2.5-.1.2.1 1.4.7 1.7.8.3.2.4.2.4.4 0 .2-.1 1-.7 1.4-.6.4-1.4.6-1.6.6-.2 0-1 .1-1.9-.3-.6-.2-1.4-.6-2.4-1.5-.9-.8-1.6-1.9-1.8-2.3-.2-.4-.5-1.2-.5-1.7 0-.5.2-.8.5-1.1.3-.3.7-.4.9-.4z" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M5 12.5l4 4L19 7" />
    </svg>
  );
}

export const iconMap = {
  sparkles: SparklesIcon,
  shirt: ShirtIcon,
  iron: IronIcon,
  briefcase: BriefcaseIcon,
  fabric: FabricIcon,
  bedding: BeddingIcon,
  mapPin: MapPinIcon,
  shield: ShieldIcon,
  clock: ClockIcon,
  phone: PhoneIcon,
  whatsapp: WhatsAppIcon,
  menu: MenuIcon,
  close: CloseIcon,
  check: CheckIcon
} satisfies Record<IconName, (props: IconProps) => JSX.Element>;

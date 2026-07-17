const common = {
  width: 40,
  height: 40,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function TeamIcon() {
  return (
    <svg {...common} aria-hidden="true">
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c0-3 2.7-5 6-5s6 2 6 5" />
      <circle cx="17" cy="9" r="2.4" />
      <path d="M15.5 13.2c2.4.3 4.5 2 4.5 4.8" />
    </svg>
  );
}

export function StackIcon() {
  return (
    <svg {...common} aria-hidden="true">
      <path d="M12 3 2 8l10 5 10-5-10-5Z" />
      <path d="m2 13 10 5 10-5" />
      <path d="m2 18 10 5 10-5" />
    </svg>
  );
}

export function DeliveryIcon() {
  return (
    <svg {...common} aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 12h18" />
    </svg>
  );
}

export function SupportIcon() {
  return (
    <svg {...common} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.2" />
      <path d="m5 5 3.4 3.4M19 5l-3.4 3.4M5 19l3.4-3.4M19 19l-3.4-3.4" />
    </svg>
  );
}

export const featureIconMap = {
  team: TeamIcon,
  stack: StackIcon,
  delivery: DeliveryIcon,
  support: SupportIcon,
};

type IconProps = {
  className?: string;
};

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function ArrowUpRight({ className }: IconProps) {
  return (
    <svg {...iconProps} className={className}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function ArrowRight({ className }: IconProps) {
  return (
    <svg {...iconProps} className={className}>
      <path d="M4 12h16m-6-6 6 6-6 6" />
    </svg>
  );
}

export function ArrowDown({ className }: IconProps) {
  return (
    <svg {...iconProps} className={className}>
      <path d="M12 4v16m-6-6 6 6 6-6" />
    </svg>
  );
}

export function Check({ className }: IconProps) {
  return (
    <svg {...iconProps} className={className}>
      <path d="m5 12 4.5 4.5L19 7" />
    </svg>
  );
}

export function Menu({ className }: IconProps) {
  return (
    <svg {...iconProps} className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function Close({ className }: IconProps) {
  return (
    <svg {...iconProps} className={className}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function Plus({ className }: IconProps) {
  return (
    <svg {...iconProps} className={className}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function Spark({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 1.8 14.2 9.8 22.2 12l-8 2.2L12 22.2 9.8 14.2 1.8 12l8-2.2L12 1.8Z" />
    </svg>
  );
}

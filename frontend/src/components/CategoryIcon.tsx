import type { Category, CategoryGroup } from "@/lib/api";

interface IconProps {
  className?: string;
}

export function MapPinIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 21s-6.5-5.6-6.5-10.7a6.5 6.5 0 1 1 13 0C18.5 15.4 12 21 12 21Z" />
      <circle cx="12" cy="10.3" r="2.3" />
    </svg>
  );
}

export function ChatBubbleIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7.6 18.6 4 20.5l1.1-3.8A8 8 0 1 1 7.6 18.6Z" />
    </svg>
  );
}

export function SlidersIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <line x1="4" y1="6.5" x2="20" y2="6.5" />
      <circle cx="9" cy="6.5" r="2" fill="#FFFFFF" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <circle cx="15.5" cy="12" r="2" fill="#FFFFFF" />
      <line x1="4" y1="17.5" x2="20" y2="17.5" />
      <circle cx="10.5" cy="17.5" r="2" fill="#FFFFFF" />
    </svg>
  );
}

export function ChevronDownIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ChevronRightIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export function PlusIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function CloseIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function CheckCircleIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.2 2.4 2.4 4.8-5" />
    </svg>
  );
}

export function AlertCircleIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4.5M12 16h.01" />
    </svg>
  );
}

export function SearchIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.8-3.8" />
    </svg>
  );
}

export function ArrowLeftIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 12H5" />
      <path d="m11 18-6-6 6-6" />
    </svg>
  );
}

export function ArrowRightIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function SparklesIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3.5l1.6 4.9 4.9 1.6-4.9 1.6L12 16.5l-1.6-4.9-4.9-1.6 4.9-1.6L12 3.5Z" />
      <path d="M18.5 16l.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7.7-2.1Z" />
    </svg>
  );
}

export function PlayIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M7.5 5.4c0-.9 1-1.45 1.78-.98l10.2 6.1a1.15 1.15 0 0 1 0 1.96l-10.2 6.1c-.78.47-1.78-.08-1.78-.98V5.4Z" />
    </svg>
  );
}

function getIconSizeClasses(size: "sm" | "md" | "lg") {
  const circleClass =
    size === "lg"
      ? "h-14 w-14 sm:h-15 sm:w-15"
      : size === "sm"
      ? "h-11 w-11"
      : "h-[52px] w-[52px] sm:h-14 sm:w-14";

  const svgClass =
    size === "lg"
      ? "h-8 w-8 sm:h-9 sm:w-9"
      : size === "sm"
      ? "h-6 w-6"
      : "h-[30px] w-[30px] sm:h-8 sm:w-8";

  return { circleClass, svgClass };
}

export interface CategoryGroupIconProps {
  group: CategoryGroup | string;
  size?: "sm" | "md" | "lg";
}

export function CategoryGroupIcon({
  group,
  size = "md",
}: CategoryGroupIconProps) {
  const { circleClass, svgClass } = getIconSizeClasses(size);

  return (
    <span
      className={`${circleClass} inline-flex shrink-0 items-center justify-center rounded-full bg-[var(--brand-peach)] transition-colors duration-150 group-hover:bg-[var(--brand-peach-hover)]`}
      aria-hidden="true"
    >
      <CategoryGroupGlyph group={group} className={svgClass} />
    </span>
  );
}

function CategoryGroupGlyph({
  group,
  className,
}: {
  group: string;
  className: string;
}) {
  switch (group) {
    case "Home & Living":
    case "home":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Chimney */}
          <path
            d="M23.8 11.4V8.3h3.2v6"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* House body */}
          <path
            d="M8.5 17.4v10.2c0 1.2.9 2.1 2.1 2.1h14.8c1.2 0 2.1-.9 2.1-2.1V17.4L18 10 8.5 17.4Z"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Friendly pitched orange roof */}
          <path
            d="M5.4 18.2 17.1 7.6a1.4 1.4 0 0 1 1.8 0l11.7 10.6-1.9 2.1L18 10.7 7.3 20.3l-1.9-2.1Z"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Doorway */}
          <path
            d="M15.2 29.7v-6.4a2.2 2.2 0 0 1 2.2-2.2h1.2a2.2 2.2 0 0 1 2.2 2.2v6.4"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Doorknob */}
          <circle cx="19.1" cy="25.6" r="0.9" fill="#FFFFFF" />
        </svg>
      );

    case "Cars & Auto":
    case "cars":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Ground line */}
          <line
            x1="4.8"
            y1="27.2"
            x2="31.2"
            y2="27.2"
            stroke="#141413"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          {/* Cabin glass */}
          <path
            d="M9.6 18.4l2.4-6.2a2.6 2.6 0 0 1 2.4-1.7h7.2a2.6 2.6 0 0 1 2.4 1.7l2.4 6.2H9.6Z"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Pillar */}
          <line
            x1="17.8"
            y1="10.8"
            x2="17.8"
            y2="18.2"
            stroke="#141413"
            strokeWidth="1.7"
          />
          {/* Compact car body */}
          <path
            d="M6.2 19.6a2.6 2.6 0 0 1 2.6-2.4h18.4a2.6 2.6 0 0 1 2.6 2.4l.4 4.2a1.8 1.8 0 0 1-1.8 2H7.6a1.8 1.8 0 0 1-1.8-2l.4-4.2Z"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Headlight & taillight accents */}
          <rect x="26.5" y="19.6" width="2.4" height="2" rx="0.8" fill="#FFFFFF" />
          <rect x="7.1" y="19.6" width="2.2" height="2" rx="0.8" fill="#FFFFFF" />
          {/* Wheels */}
          <circle
            cx="11.2"
            cy="25.6"
            r="3.2"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
          />
          <circle cx="11.2" cy="25.6" r="1.15" fill="#141413" />
          <circle
            cx="24.8"
            cy="25.6"
            r="3.2"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
          />
          <circle cx="24.8" cy="25.6" r="1.15" fill="#141413" />
        </svg>
      );

    case "Moving & Delivery":
    case "moving":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Motion speed lines */}
          <path
            d="M4.2 14h2.5M3.5 18h3.2M4.8 22h1.9"
            stroke="#141413"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          {/* Cargo box */}
          <rect
            x="8.6"
            y="10.2"
            width="13.8"
            height="13.8"
            rx="2.2"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Cargo tape stripe */}
          <path
            d="M11.6 14.5h6.5"
            stroke="#FFFFFF"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeOpacity="0.9"
          />
          {/* Truck cab */}
          <path
            d="M22.4 13.6h4.9a2 2 0 0 1 1.7.95l2.5 4.2c.2.35.3.75.3 1.15V22.4a1.6 1.6 0 0 1-1.6 1.6h-7.8V13.6Z"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Cab window */}
          <path
            d="M24.6 15.8h2.6l1.7 2.8h-4.3v-2.8Z"
            fill="#FFF0E8"
            stroke="#141413"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          {/* Wheels */}
          <circle
            cx="13.6"
            cy="24.6"
            r="3"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
          />
          <circle cx="13.6" cy="24.6" r="1" fill="#141413" />
          <circle
            cx="26.6"
            cy="24.6"
            r="3"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
          />
          <circle cx="26.6" cy="24.6" r="1" fill="#141413" />
        </svg>
      );

    case "Tech & Devices":
    case "tech":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Laptop screen housing */}
          <rect
            x="5.8"
            y="8.6"
            width="20.4"
            height="14.2"
            rx="2.3"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Screen orange bar accent */}
          <rect x="8.8" y="11.6" width="9.8" height="2.4" rx="1" fill="#EC4E14" />
          <line
            x1="8.8"
            y1="16.8"
            x2="17.2"
            y2="16.8"
            stroke="#141413"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
          {/* Laptop base */}
          <path
            d="M4.2 22.8h22v1.6a1.8 1.8 0 0 1-1.8 1.8H6a1.8 1.8 0 0 1-1.8-1.8v-1.6Z"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Overlapping smartphone */}
          <rect
            x="21.4"
            y="14"
            width="9.4"
            height="15.2"
            rx="2.2"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Phone screen inlay */}
          <rect
            x="23.4"
            y="16.4"
            width="5.4"
            height="8.6"
            rx="0.9"
            fill="#FFFFFF"
          />
          <circle cx="26.1" cy="26.9" r="0.85" fill="#FFFFFF" />
        </svg>
      );

    case "Events & Lifestyle":
    case "events":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Editorial sparkle */}
          <path
            d="M29.4 6.2l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z"
            fill="#EC4E14"
          />
          {/* Camera body */}
          <path
            d="M11.6 11.4l1.5-2.6a1.8 1.8 0 0 1 1.55-.9h6.7a1.8 1.8 0 0 1 1.55.9l1.5 2.6h3.2a2.6 2.6 0 0 1 2.6 2.6v11.6a2.6 2.6 0 0 1-2.6 2.6H8.4a2.6 2.6 0 0 1-2.6-2.6V14a2.6 2.6 0 0 1 2.6-2.6h3.2Z"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Shutter dot */}
          <circle cx="10.2" cy="15.4" r="1.2" fill="#EC4E14" />
          {/* Orange outer lens ring */}
          <circle
            cx="18"
            cy="19.8"
            r="5.6"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.85"
          />
          {/* Inner glass lens */}
          <circle
            cx="18"
            cy="19.8"
            r="2.8"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.75"
          />
          {/* Lens gleam */}
          <circle cx="19.1" cy="18.7" r="0.85" fill="#EC4E14" />
        </svg>
      );

    case "Wellness & Pets":
    case "wellness":
    default:
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Toe beans */}
          <ellipse
            cx="10.2"
            cy="15.6"
            rx="2.6"
            ry="3.1"
            transform="rotate(-18 10.2 15.6)"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
          />
          <ellipse
            cx="15.4"
            cy="10.6"
            rx="2.6"
            ry="3.3"
            transform="rotate(-6 15.4 10.6)"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
          />
          <ellipse
            cx="21.6"
            cy="10.6"
            rx="2.6"
            ry="3.3"
            transform="rotate(6 21.6 10.6)"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
          />
          <ellipse
            cx="26.4"
            cy="15.8"
            rx="2.6"
            ry="3.1"
            transform="rotate(18 26.4 15.8)"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
          />
          {/* Main warm orange heart-pad */}
          <path
            d="M18 18.8c-1.1-1.9-4.1-2.5-5.8-.9-1.9 1.7-1.7 4.7-.1 6.7 1.4 1.8 3.9 3.6 5.9 4.2 2-.6 4.5-2.4 5.9-4.2 1.6-2 1.8-5-.1-6.7-1.7-1.6-4.7-1-5.8.9Z"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Subtle pad highlight */}
          <path
            d="M13.6 20.8a2.3 2.3 0 0 1 2.2-.9"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeOpacity="0.88"
          />
        </svg>
      );
  }
}

interface CategoryIconProps {
  category: Category | string;
  size?: "sm" | "md" | "lg";
}

export function CategoryIcon({ category, size = "md" }: CategoryIconProps) {
  const { circleClass, svgClass } = getIconSizeClasses(size);

  return (
    <span
      className={`${circleClass} inline-flex shrink-0 items-center justify-center rounded-full bg-[var(--brand-peach)] transition-colors duration-150 group-hover:bg-[var(--brand-peach-hover)]`}
      aria-hidden="true"
    >
      <CategoryGlyph category={category} className={svgClass} />
    </span>
  );
}

function CategoryGlyph({
  category,
  className,
}: {
  category: string;
  className: string;
}) {
  switch (category) {
    /* 1. Home & Living */
    case "Cooling & AC":
    case "Cooling":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* AC unit housing */}
          <rect
            x="4"
            y="7.5"
            width="28"
            height="13.5"
            rx="3.2"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Orange lower flap accent */}
          <path
            d="M6.8 16.5H29.2V19C29.2 19.6 28.7 20 28.2 20H7.8C7.3 20 6.8 19.6 6.8 19V16.5Z"
            fill="#EC4E14"
          />
          <line
            x1="4.8"
            y1="16"
            x2="31.2"
            y2="16"
            stroke="#141413"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          {/* Small indicator dot */}
          <circle cx="27" cy="12" r="1.2" fill="#EC4E14" />
          {/* Gentle wavy airflow lines */}
          <path
            d="M12 24.2c1 1.2 1 2.4 0 3.6s-1 2.2 0 3"
            stroke="#141413"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M18 24.2c1 1.2 1 2.4 0 3.6s-1 2.2 0 3"
            stroke="#141413"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M24 24.2c1 1.2 1 2.4 0 3.6s-1 2.2 0 3"
            stroke="#141413"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Home Cleaning":
    case "Cleaning":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Trigger handle */}
          <path
            d="M15.5 11.5L13 15.8"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          {/* Spray nozzle top */}
          <path
            d="M13 12.2V8.8C13 7.8 13.8 7 14.8 7H22.2L24.5 9.2L22.2 11.2H18.4V13.8H13V12.2Z"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Orange bottle body */}
          <path
            d="M12.8 14.2H18.6C19.7 16.4 22.2 18 22.2 21.8V28.3C22.2 29.7 21.1 30.8 19.7 30.8H11.5C10.1 30.8 9 29.7 9 28.3V21.8C9 18 11.6 16.4 12.8 14.2Z"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Subtle bottle highlight line */}
          <path
            d="M12.4 21.5V26.8"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          {/* Mist sparkles */}
          <circle cx="27.8" cy="7.5" r="1.15" fill="#141413" />
          <circle cx="29.4" cy="10.8" r="1.05" fill="#EC4E14" />
          <circle cx="27" cy="13.8" r="1" fill="#141413" />
        </svg>
      );

    case "Plumbing":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Cross valve top */}
          <path
            d="M16 9H24.5"
            stroke="#141413"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M20.2 9V13.6"
            stroke="#141413"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Orange collar nut */}
          <rect
            x="17.2"
            y="11.6"
            width="6"
            height="3"
            rx="1"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.7"
          />
          {/* Horizontal faucet body & curved spout */}
          <path
            d="M29.5 14.8H14.2C9.8 14.8 8 17.3 8 21.4V22.4H12.2V21.4C12.2 19.7 13.1 19 14.8 19H29.5V14.8Z"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Orange wall flange */}
          <rect
            x="28.2"
            y="12.5"
            width="3.2"
            height="8.8"
            rx="1.2"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.7"
          />
          {/* Falling water drop */}
          <path
            d="M10.1 25C10.1 25 13 28.4 13 30.2A2.9 2.9 0 0 1 7.2 30.2C7.2 28.4 10.1 25 10.1 25Z"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "Painting":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Frame wire */}
          <path
            d="M25.5 10.2H27.8C29 10.2 30 11.2 30 12.4V15.5C30 16.7 29 17.7 27.8 17.7H17.8C16.6 17.7 15.6 18.7 15.6 19.9V21.6"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Orange paint roller drum */}
          <rect
            x="6"
            y="6"
            width="19.5"
            height="8.4"
            rx="2.6"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.9"
          />
          {/* Highlight bar on roller */}
          <line
            x1="9.2"
            y1="9"
            x2="17"
            y2="9"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeOpacity="0.8"
          />
          {/* Vertical handle */}
          <rect
            x="13.2"
            y="21.4"
            width="4.8"
            height="9.4"
            rx="2"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.9"
          />
        </svg>
      );

    case "Electrical":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Rays */}
          <path
            d="M18 4.2V6.3M7.8 8.8L9.3 10.3M28.2 8.8L26.7 10.3M5.4 17H7.5M28.5 17H30.6"
            stroke="#141413"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Orange glass bulb */}
          <path
            d="M18 9.2A7.8 7.8 0 0 0 13.6 23.4C14.1 23.8 14.4 24.4 14.4 25H21.6C21.6 24.4 21.9 23.8 22.4 23.4A7.8 7.8 0 0 0 18 9.2Z"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* White filament gleam */}
          <path
            d="M15.2 14.2A4 4 0 0 1 18 12.6"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeOpacity="0.9"
          />
          {/* Screw base */}
          <rect
            x="14.2"
            y="24.8"
            width="7.6"
            height="3.2"
            rx="1.2"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
          />
          <path
            d="M15.3 28H20.7L19.8 30.2C19.6 30.7 19.1 31 18.6 31H17.4C16.9 31 16.4 30.7 16.2 30.2L15.3 28Z"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
        </svg>
      );

    /* 2. Cars & Auto */
    case "Car Wash & Detailing":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Sparkle bubbles */}
          <circle
            cx="10.2"
            cy="9.2"
            r="2.4"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.75"
          />
          <circle
            cx="16.4"
            cy="7.6"
            r="1.6"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.65"
          />
          {/* Droplet */}
          <path
            d="M25.6 5.6s2.8 3.2 2.8 4.8a2.8 2.8 0 1 1-5.6 0c0-1.6 2.8-4.8 2.8-4.8Z"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          {/* Car front silhouette */}
          <path
            d="M10.4 18.4l2.1-4.2a2.2 2.2 0 0 1 2-1.2h7a2.2 2.2 0 0 1 2 1.2l2.1 4.2h-15.2Z"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          <path
            d="M6.8 20.2a2.4 2.4 0 0 1 2.4-2.2h17.6a2.4 2.4 0 0 1 2.4 2.2v5a1.6 1.6 0 0 1-1.6 1.6H8.4a1.6 1.6 0 0 1-1.6-1.6v-5Z"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Headlights */}
          <circle cx="11.2" cy="22.4" r="1.5" fill="#FFFFFF" />
          <circle cx="24.8" cy="22.4" r="1.5" fill="#FFFFFF" />
          {/* Bumper grille */}
          <line
            x1="15.2"
            y1="23.4"
            x2="20.8"
            y2="23.4"
            stroke="#141413"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
          {/* Tyres */}
          <rect x="8.6" y="26.8" width="4.4" height="3" rx="1.1" fill="#141413" />
          <rect x="23" y="26.8" width="4.4" height="3" rx="1.1" fill="#141413" />
        </svg>
      );

    case "Auto Repair & Service":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Lowered car silhouette */}
          <path
            d="M7.6 17.8l2-4.6a2.2 2.2 0 0 1 2-1.3h6.8a2.2 2.2 0 0 1 1.9 1.1l1.4 2.4"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.4 19.6a2.2 2.2 0 0 1 2.2-2.1h14.8l1.6 7.8H7a1.6 1.6 0 0 1-1.6-1.6v-4.1Z"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          <circle
            cx="10.4"
            cy="25.5"
            r="2.9"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
          />
          <circle cx="10.4" cy="25.5" r="1" fill="#141413" />
          {/* Foreground service wrench */}
          <path
            d="M21.8 18.6l-5 5a1.9 1.9 0 0 0 2.7 2.7l5-5"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22.2 19a4.7 4.7 0 0 1 5.9-6.2l-2.3 2.3 1.4 1.4 2.3-2.3a4.7 4.7 0 0 1-6.2 5.9"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "Tyres & Battery":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Tyre outer ring */}
          <circle
            cx="16.2"
            cy="18.6"
            r="9.8"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="2.4"
          />
          {/* Subtle tread ticks */}
          <path
            d="M16.2 6.8v2M16.2 28.4v2M4.4 18.6h2M8.1 10.5l1.4 1.4M8.1 26.7l1.4-1.4"
            stroke="#141413"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          {/* Orange rim */}
          <circle
            cx="16.2"
            cy="18.6"
            r="5.1"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.8"
          />
          <circle cx="16.2" cy="18.6" r="1.9" fill="#FFFFFF" stroke="#141413" strokeWidth="1.5" />
          {/* Battery badge corner */}
          <rect
            x="22.4"
            y="18.2"
            width="8.8"
            height="10.2"
            rx="1.8"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <rect x="24.2" y="16.2" width="2" height="2" rx="0.5" fill="#141413" />
          <rect x="27.4" y="16.2" width="2" height="2" rx="0.5" fill="#141413" />
          {/* Lightning bolt */}
          <path
            d="M27.3 20.6l-2.3 3.1h2l-.7 2.8 2.6-3.3h-2l.4-2.6Z"
            fill="#EC4E14"
          />
        </svg>
      );

    /* 3. Moving & Delivery */
    case "Home Moving":
    case "Moving":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Box front & sides */}
          <path
            d="M6.5 13L18 7.2L29.5 13V24.6L18 30.4L6.5 24.6V13Z"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Top orange packing tape flap */}
          <path
            d="M12.2 10.1L23.8 15.9L23.8 21.8L20.1 23.6L20.1 17.7L8.7 11.9L12.2 10.1Z"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          {/* Box inner edges */}
          <path
            d="M6.5 13L18 18.8L29.5 13M18 18.8V30.4"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "Furniture Assembly":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Chair legs */}
          <path
            d="M11.6 21.4l-1.5 8M22.2 21.4l1.5 8M11 25.8h11.8"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          {/* Chair backrest */}
          <path
            d="M10.4 17.4V10.6a2.2 2.2 0 0 1 2.2-2.2h8.6a2.2 2.2 0 0 1 2.2 2.2v6.8"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Orange seat cushion */}
          <rect
            x="8.2"
            y="17.2"
            width="17.4"
            height="4.4"
            rx="1.8"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Allen hex key */}
          <path
            d="M27.2 11.4v10.2a2.2 2.2 0 0 0 2.2 2.2h2.2"
            stroke="#141413"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="27.2" cy="10.2" r="1.4" fill="#EC4E14" />
        </svg>
      );

    case "Courier & Delivery":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Speed lines */}
          <path
            d="M4.6 13.8h4.2M3.6 18.2h5.2M5.4 22.6h3.4"
            stroke="#141413"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Parcel body */}
          <rect
            x="11.2"
            y="10.6"
            width="19.6"
            height="15.8"
            rx="2.6"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Top orange flap / shipping label */}
          <rect
            x="17.4"
            y="10.6"
            width="7.2"
            height="5.4"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          {/* Barcode label */}
          <rect
            x="14.2"
            y="19.8"
            width="7.8"
            height="3.4"
            rx="0.9"
            fill="#FFF0E8"
            stroke="#141413"
            strokeWidth="1.45"
          />
          <line
            x1="25"
            y1="21.5"
            x2="27.8"
            y2="21.5"
            stroke="#EC4E14"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    /* 4. Tech & Devices */
    case "Phone & Laptop Repair":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Laptop screen */}
          <rect
            x="6.2"
            y="8.4"
            width="23.6"
            height="15.4"
            rx="2.4"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Orange screen repair panel */}
          <rect x="9.2" y="11.4" width="10.2" height="9.4" rx="1.2" fill="#EC4E14" />
          {/* Crack / glint line on white side */}
          <path
            d="M22.2 12.2l2.6 2.8-1.6 1.8 2.2 2.4"
            stroke="#141413"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Laptop keyboard base */}
          <path
            d="M4.2 23.8h27.6v1.8a2 2 0 0 1-2 2H6.2a2 2 0 0 1-2-2v-1.8Z"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Tiny wrench overlay detail on orange screen */}
          <path
            d="M12.2 18.2l3.8-3.8"
            stroke="#FFFFFF"
            strokeWidth="1.85"
            strokeLinecap="round"
          />
          <circle cx="12.1" cy="18.3" r="1.15" fill="#FFFFFF" />
          <circle cx="16.2" cy="14.2" r="1.35" fill="#FFFFFF" />
        </svg>
      );

    case "Smart Home & Wi-Fi":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Wi-Fi curved signal waves */}
          <path
            d="M10.8 11.4a10.2 10.2 0 0 1 14.4 0"
            stroke="#EC4E14"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M13.8 14.6a6 6 0 0 1 8.4 0"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <circle cx="18" cy="17.6" r="1.35" fill="#EC4E14" />
          {/* Antennas */}
          <line
            x1="10.4"
            y1="22"
            x2="9.4"
            y2="16.2"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <line
            x1="25.6"
            y1="22"
            x2="26.6"
            y2="16.2"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          {/* Router body */}
          <rect
            x="6.2"
            y="21.4"
            width="23.6"
            height="7.6"
            rx="2.6"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Orange status strip */}
          <rect x="9.6" y="24.2" width="7.2" height="2" rx="1" fill="#EC4E14" />
          {/* Indicator LEDs */}
          <circle cx="21.6" cy="25.2" r="1" fill="#141413" />
          <circle cx="25.2" cy="25.2" r="1" fill="#EC4E14" />
        </svg>
      );

    case "Appliance Repair":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Washing machine cabinet */}
          <rect
            x="8"
            y="6"
            width="20"
            height="24"
            rx="2.8"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Orange top control panel */}
          <path
            d="M8.9 8.8A2 2 0 0 1 10.8 6.9h14.4a2 2 0 0 1 1.9 1.9v3.6H8.9V8.8Z"
            fill="#EC4E14"
          />
          <line
            x1="8"
            y1="12.6"
            x2="28"
            y2="12.6"
            stroke="#141413"
            strokeWidth="1.85"
          />
          {/* Knobs */}
          <circle cx="23.2" cy="9.6" r="1.2" fill="#FFFFFF" />
          <line
            x1="11.6"
            y1="9.6"
            x2="16.4"
            y2="9.6"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Front-load drum door */}
          <circle
            cx="18"
            cy="21.2"
            r="6.1"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
          />
          <path
            d="M12.6 22c1.8-1.4 3.6-1.4 5.4 0s3.6 1.4 5.4 0"
            stroke="#EC4E14"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <circle
            cx="18"
            cy="21.2"
            r="3.8"
            stroke="#141413"
            strokeWidth="1.4"
            strokeOpacity="0.35"
          />
        </svg>
      );

    /* 5. Events & Lifestyle */
    case "Photography & Video":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Top flash bar */}
          <rect
            x="22.8"
            y="8.4"
            width="4.4"
            height="2.8"
            rx="1"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.65"
          />
          {/* Camera body */}
          <path
            d="M11.6 11.8l1.6-2.8a1.7 1.7 0 0 1 1.5-.85h6.6a1.7 1.7 0 0 1 1.5.85l1.6 2.8h3.4a2.6 2.6 0 0 1 2.6 2.6v11a2.6 2.6 0 0 1-2.6 2.6H8.2a2.6 2.6 0 0 1-2.6-2.6v-11a2.6 2.6 0 0 1 2.6-2.6h3.4Z"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Lens outer orange ring */}
          <circle
            cx="18"
            cy="19.8"
            r="5.5"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.85"
          />
          {/* Inner glass */}
          <circle
            cx="18"
            cy="19.8"
            r="2.7"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.7"
          />
          <circle cx="19" cy="18.8" r="0.8" fill="#141413" />
          {/* Record indicator */}
          <circle cx="9.8" cy="15.4" r="1.2" fill="#EC4E14" />
        </svg>
      );

    case "Catering & Chefs":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Rising steam wisps */}
          <path
            d="M14 7.4c-.9 1.2-.9 2.4 0 3.6M18 6.4c-.9 1.3-.9 2.6 0 3.9M22 7.4c-.9 1.2-.9 2.4 0 3.6"
            stroke="#141413"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          {/* Orange cloche handle knob */}
          <circle
            cx="18"
            cy="13.8"
            r="2.2"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.8"
          />
          {/* Cloche dome */}
          <path
            d="M7.6 25a10.4 10.4 0 0 1 20.8 0H7.6Z"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Subtle shine arc */}
          <path
            d="M11.6 21.8a6.9 6.9 0 0 1 3.4-4"
            stroke="#EC4E14"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          {/* Serving tray base */}
          <path
            d="M5.2 25h25.6l-1.5 3.1a1.6 1.6 0 0 1-1.45.9H8.15a1.6 1.6 0 0 1-1.45-.9L5.2 25Z"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
        </svg>
      );

    /* 6. Wellness & Pets */
    case "Pet Care & Grooming":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Toe beans */}
          <ellipse
            cx="10.4"
            cy="16.2"
            rx="2.5"
            ry="3"
            transform="rotate(-18 10.4 16.2)"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
          />
          <ellipse
            cx="15.2"
            cy="11.4"
            rx="2.5"
            ry="3.1"
            transform="rotate(-6 15.2 11.4)"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
          />
          <ellipse
            cx="21.4"
            cy="11.4"
            rx="2.5"
            ry="3.1"
            transform="rotate(6 21.4 11.4)"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
          />
          <ellipse
            cx="26"
            cy="16.4"
            rx="2.5"
            ry="3"
            transform="rotate(18 26 16.4)"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
          />
          {/* Main warm orange pad */}
          <path
            d="M18 17.6c-3.5 0-6.8 3.6-6.8 6.8 0 2.4 1.7 4 3.9 4 1.2 0 2.1-.5 2.9-.5s1.7.5 2.9.5c2.2 0 3.9-1.6 3.9-4 0-3.2-3.3-6.8-6.8-6.8Z"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          {/* Small grooming sparkle */}
          <path
            d="M29.4 6.6l.65 1.7 1.7.65-1.7.65-.65 1.7-.65-1.7-1.7-.65 1.7-.65.65-1.7Z"
            fill="#EC4E14"
          />
        </svg>
      );

    case "Home Salon & Grooming":
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Slim comb behind */}
          <rect
            x="22.8"
            y="7.4"
            width="5.2"
            height="21.2"
            rx="2"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.85"
          />
          <path
            d="M22.8 11.4h2.5M22.8 14.8h2.5M22.8 18.2h2.5M22.8 21.6h2.5M22.8 25h2.5"
            stroke="#141413"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Scissor blades */}
          <path
            d="M12.2 22.8l7.2-13.2M16.2 22.8L9 9.6"
            stroke="#141413"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Pivot screw */}
          <circle cx="14.2" cy="19.1" r="1.15" fill="#EC4E14" />
          {/* Orange scissor finger rings */}
          <circle
            cx="10.4"
            cy="25.8"
            r="3.2"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.85"
          />
          <circle cx="10.4" cy="25.8" r="1.2" fill="#FFFFFF" />
          <circle
            cx="18"
            cy="25.8"
            r="3.2"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.85"
          />
          <circle cx="18" cy="25.8" r="1.2" fill="#FFFFFF" />
        </svg>
      );

    case "Handyman":
    default:
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          {/* Diagonal wrench handle */}
          <path
            d="M13.6 19.2L7.4 25.4a2.2 2.2 0 1 0 3.1 3.1l6.2-6.2"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Hammer / wrench crossed head */}
          <path
            d="M19.8 12.2 26.8 19.2"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          {/* Orange hammer handle */}
          <path
            d="M12.8 14.8 25.4 27.4a2.1 2.1 0 1 0 3-3L15.8 11.8"
            fill="#EC4E14"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Wrench jaws top right */}
          <path
            d="M21.4 13.8a5.4 5.4 0 0 1 6.7-7.2L25.2 9.5l1.3 1.3 2.9-2.9a5.4 5.4 0 0 1-7.2 6.7"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Hammer head top left */}
          <path
            d="M10.4 7.8 15.2 12.6 11.2 16.6 6.4 11.8Z"
            fill="#FFFFFF"
            stroke="#141413"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="h-9 w-9 shrink-0"
      >
        <rect width="36" height="36" rx="10" fill="#EC4E14" />
        {/* Map-pin silhouette evoking local UAE services */}
        <path
          d="M18 6.2C13.03 6.2 9 10.23 9 15.2C9 18.88 10.88 21.95 13.86 25.32C15.32 26.97 16.61 28.34 17.34 29.09C17.71 29.47 18.29 29.47 18.66 29.09C19.39 28.34 20.68 26.97 22.14 25.32C25.12 21.95 27 18.88 27 15.2C27 10.23 22.97 6.2 18 6.2Z"
          fill="#FFFFFF"
        />
        {/* Negative-space upward checkmark breaking cleanly through the upper-right arc */}
        <path
          d="M13.6 15.4L16.9 18.7L25.6 9.8"
          stroke="#EC4E14"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[22px] font-extrabold leading-none tracking-[-0.04em] text-[#141413]">
        Get<span className="text-[#EC4E14]">My</span>Serv
      </span>
    </span>
  );
}

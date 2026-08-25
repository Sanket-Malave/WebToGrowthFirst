export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 font-semibold tracking-tight text-fg">
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="9" fill="#2563EB" />
        <path
          d="M6.8 10h3.1l2.3 8.2 2.2-6.4h3.2l2.2 6.4 2.3-8.2H25l-3.6 12h-3.3L16 16.2 13.9 22H10.6L6.8 10Z"
          fill="white"
        />
      </svg>
      {!compact && (
        <span>
          WebTo<span className="text-primary">Growth</span>
        </span>
      )}
    </span>
  );
}

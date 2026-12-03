export function Logo({ small = false }: { small?: boolean }) {
  return (
    <span className={`brand ${small ? "brand-small" : ""}`}>
      <svg viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <rect width="44" height="44" rx="12" fill="currentColor" />
        <path
          d="m22 7 12 5v10c0 8-7 13-12 16-5-3-12-8-12-16V12Z"
          stroke="#F5F5EC"
          strokeWidth="1.7"
        />
        <circle cx="21" cy="20" r="5.5" stroke="#C5D7AB" strokeWidth="2" />
        <path
          d="m25 24 5 5"
          stroke="#C5D7AB"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span>
        TrustLens<span className="brand-period">.</span>
      </span>
    </span>
  );
}

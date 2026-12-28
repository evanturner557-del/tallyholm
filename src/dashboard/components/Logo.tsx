export function Logo({ small = false }: { small?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <svg width={small ? 24 : 28} height={small ? 24 : 28} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#0F172A" />
        <rect x="7" y="16" width="4" height="9" rx="1.5" fill="#10B981" />
        <rect x="14" y="11" width="4" height="14" rx="1.5" fill="#34D399" />
        <rect x="21" y="7" width="4" height="18" rx="1.5" fill="#F59E0B" />
      </svg>
      <span className={"font-semibold tracking-tight " + (small ? "text-base" : "text-lg")}>Tallyholm</span>
    </div>
  );
}

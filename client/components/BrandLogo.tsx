const logoUrl = "/assets/logo-public-studio.svg";

export default function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <img
        src={logoUrl}
        alt="Public Studio logo"
        className="h-10 w-10 rounded-lg border border-border bg-primary object-cover"
      />
      {!compact && (
        <span>
          <span className="block text-xl font-bold leading-none text-current">Public Studio</span>
          <span className="block text-[11px] uppercase tracking-[0.2em] text-current/60">Creative Company</span>
        </span>
      )}
    </span>
  );
}

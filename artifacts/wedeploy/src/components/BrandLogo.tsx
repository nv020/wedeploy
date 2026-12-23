export function BrandLogo({ className = "", showSubtitle = true }: { className?: string; showSubtitle?: boolean }) {
  return (
    <a href="/" className={`inline-flex shrink-0 flex-col items-start text-white ${className}`}>
      <span className="flex font-extrabold text-[30px] md:text-[32px] leading-none" style={{ letterSpacing: "-0.3px" }}>
        <span className="text-accent">WE</span><span>DEPLOY</span>
      </span>
      {showSubtitle && <span className="mt-1.5 text-[12px] leading-[1.2] font-medium whitespace-nowrap">
        Recruitment · Detachering · Interim
      </span>}
    </a>
  );
}

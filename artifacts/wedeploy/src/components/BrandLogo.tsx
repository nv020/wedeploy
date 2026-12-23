export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <a href="/" aria-label="Wedeploy – homepage" className={`brand-wordmark inline-flex shrink-0 items-center text-white ${className}`}>
      <span className="brand-wordmark-text flex font-extrabold leading-none">
        <span className="text-accent">WE</span><span>DEPLOY</span>
      </span>
    </a>
  );
}

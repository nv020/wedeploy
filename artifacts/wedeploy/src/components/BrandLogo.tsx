export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <a href="/" aria-label="Wedeploy – homepage" className={`brand-wordmark inline-flex shrink-0 items-center ${className}`}>
      <img className="brand-wordmark-image" src="/wordmark-wedeploy.png" width={429} height={87} alt="" />
    </a>
  );
}

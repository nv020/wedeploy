import { EditorialPhoto } from './EditorialPhoto';
import heroImg from '@assets/hero-professionals.webp';

const originalHero = {
  src: heroImg,
  alt: 'Twee professionals bespreken hun werk aan een tafel',
  width: 900,
  height: 600,
  position: 'center top',
  mobilePosition: 'center top',
};

export function Hero() {
  return <section id="home" className="home-hero bg-primary overflow-hidden relative min-h-[calc(100svh-68px)] flex flex-col">
    <div className="home-hero-photo" aria-hidden="true"><EditorialPhoto photo={originalHero} priority decorative sizes="(min-width: 768px) 75vw, 100vw" /></div>
    <div className="home-hero-shade" aria-hidden="true" />
    <div className="flex-1 flex items-center relative z-10 pb-8 pt-10 w-full">
      <div className="container mx-auto px-4 md:px-6 w-full">
        <div className="flex flex-col w-full max-w-[520px] [container-type:inline-size]">
          <h1 className="font-bold text-white leading-[1.05] mb-8" style={{ fontSize: 'clamp(34px, 13.8cqw, 72px)', letterSpacing: '-0.045em' }}>
            Wij kennen<br />het werk.<br />En de mensen.
          </h1>
          <p className="text-base leading-relaxed mb-4 max-w-[420px] text-white/85">Vanuit ons netwerk en onze praktijkervaring brengen we organisaties en professionals bij elkaar. We luisteren, zoeken gericht en investeren in een samenwerking die blijft.</p>
          <p className="text-sm leading-relaxed mb-6 max-w-[420px] text-white/85">Werving &amp; selectie, detachering en interim in projectmanagement, facilitair management, vastgoed en techniek.</p>
          <div className="hero-home-actions flex flex-nowrap gap-2 sm:gap-3 mb-8">
            <a href="/opdrachtgevers" className="action-arrow inline-flex min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-[#83caff] text-primary px-4 sm:px-7 py-4 text-sm font-semibold transition-colors hover:bg-white">Ik zoek versterking</a>
            <a href="/vacatures" className="action-arrow inline-flex min-w-0 flex-1 items-center justify-center gap-2 rounded-full text-white border border-white/40 px-4 sm:px-7 py-4 text-sm font-semibold transition-colors hover:bg-white/10">Ik zoek werk</a>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 border-t border-white/20 pt-3">
            <a href="tel:+31852128668" className="inline-flex min-h-11 items-center text-sm font-medium text-white/85 hover:text-white hover:underline underline-offset-4">085 212 8668</a>
            <a href="mailto:info@wedeploy.nl" className="inline-flex min-h-11 items-center text-sm font-medium text-white/85 hover:text-white hover:underline underline-offset-4">info@wedeploy.nl</a>
          </div>
        </div>
      </div>
    </div>
    <div aria-hidden="true" className="hidden md:block relative shrink-0 leading-none pointer-events-none">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="block w-full h-[clamp(4rem,8vw,9rem)]"><ellipse cx="720" cy="120" rx="900" ry="120" fill="hsl(36 28% 97%)" /></svg>
    </div>
  </section>;
}

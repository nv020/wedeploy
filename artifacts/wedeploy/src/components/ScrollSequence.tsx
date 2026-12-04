import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

/** Native scrolling keeps every step available, including without JavaScript. */
export function ScrollSequence({ children, label, listClassName = '' }: { children: ReactNode; label: string; listClassName?: string }) {
  const id = useId();
  const track = useRef<HTMLDivElement>(null);
  const [navigation, setNavigation] = useState({ back: false, next: false });
  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const update = () => {
      const back = element.scrollLeft > 2;
      const next = element.scrollLeft + element.clientWidth < element.scrollWidth - 2;
      setNavigation(previous => previous.back === back && previous.next === next ? previous : { back, next });
    };
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener('scroll', update, { passive: true });
    update();
    return () => { observer.disconnect(); element.removeEventListener('scroll', update); };
  }, []);
  const move = (direction: -1 | 1) => {
    const element = track.current;
    const firstStep = element?.querySelector('li');
    if (!element || !firstStep) return;
    const gap = Number.parseFloat(getComputedStyle(firstStep.parentElement!).columnGap) || 0;
    element.scrollBy({ left: direction * (firstStep.getBoundingClientRect().width + gap), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  return <div className="scroll-sequence">
    <div id={id} ref={track} className="sequence-track" role="region" aria-label={label} tabIndex={0}><ol className={listClassName}>{children}</ol></div>
    <div className="sequence-navigation" hidden={!navigation.back && !navigation.next}>
      <p>Swipe door de stappen</p>
      <div role="group" aria-label={label}>
        <button type="button" aria-controls={id} disabled={!navigation.back} onClick={() => move(-1)}>Vorige stap</button>
        <button type="button" aria-controls={id} disabled={!navigation.next} onClick={() => move(1)}>Volgende stap</button>
      </div>
    </div>
  </div>;
}

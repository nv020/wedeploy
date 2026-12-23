/**
 * Fit the longest word, not the whole sentence. Natural line wrapping and the
 * display type scale remain intact. Very long words may use language-aware
 * hyphenation if the minimum readable font size would otherwise be exceeded.
 */
export function installHeadingFit(root: HTMLElement) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return;
  let pending = 0;
  let disposed = false;
  const selector = ".brand-site main h1, .brand-site main h2, .brand-site main h3";
  const fit = () => {
    pending = 0;
    const headings = [...root.querySelectorAll<HTMLElement>(selector)];
    // Reset previous adjustments before measuring the current responsive size.
    headings.forEach(heading => {
      heading.removeAttribute("data-heading-fitted");
      heading.removeAttribute("data-words-fit");
      heading.style.removeProperty("--fitted-heading-size");
    });
    const adjustments: { heading: HTMLElement; size?: number; fits: boolean }[] = [];
    for (const heading of headings) {
      if (!heading.clientWidth || !heading.textContent?.trim()) continue;
      const style = getComputedStyle(heading);
      const size = parseFloat(style.fontSize);
      const available = heading.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) - 2;
      if (!Number.isFinite(size) || available <= 0) continue;
      context.font = `${style.fontStyle} ${style.fontWeight} ${size}px ${style.fontFamily}`;
      const tracking = parseFloat(style.letterSpacing) || 0;
      const words = heading.innerText.split(/[\s\u2010\u2013\u2014-]+/u).filter(Boolean);
      const longest = Math.max(0, ...words.map(word => context.measureText(word).width + Math.max(0, word.length - 1) * tracking));
      if (longest <= available) {
        adjustments.push({ heading, fits: true });
        continue;
      }
      const fitted = Math.floor(size * available / longest * 10) / 10;
      const minimum = heading.tagName === "H3" ? 16 : 20;
      adjustments.push({ heading, size: fitted >= minimum ? fitted : undefined, fits: fitted >= minimum });
    }
    for (const { heading, size, fits } of adjustments) {
      if (size !== undefined) {
        heading.style.setProperty("--fitted-heading-size", `${size}px`);
        heading.setAttribute("data-heading-fitted", "");
      }
      if (fits) heading.setAttribute("data-words-fit", "");
    }
  };
  const schedule = () => { if (!disposed && !pending) pending = window.requestAnimationFrame(fit); };
  window.addEventListener("resize", schedule, { passive: true });
  const observer = new MutationObserver(schedule);
  observer.observe(root, { childList: true, subtree: true, characterData: true });
  void document.fonts.ready.then(schedule);
  schedule();
  return () => {
    disposed = true;
    if (pending) window.cancelAnimationFrame(pending);
    observer.disconnect();
    window.removeEventListener("resize", schedule);
  };
}

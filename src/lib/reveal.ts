/**
 * Shared observer setup for the Reveal and WordRise components.
 * Marks the element with data-revealed once it enters view, then stops watching.
 * Returns a cleanup function.
 */
export function observeReveal(el: HTMLElement): () => void {
  document.documentElement.classList.add("reveal-ready");

  if (!("IntersectionObserver" in window)) {
    el.dataset.revealed = "";
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        el.dataset.revealed = "";
        observer.disconnect();
      }
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
  );
  observer.observe(el);

  return () => observer.disconnect();
}

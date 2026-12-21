import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => c.querySelector<T>(s);
export const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => [
  ...c.querySelectorAll<T>(s),
];

export const store = {
  get(k: string) {
    try {
      return sessionStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set(k: string, v: string) {
    try {
      sessionStorage.setItem(k, v);
    } catch {}
  },
};

/** Shared, mutable motion state for the whole session (one per tab). */
export const env = {
  /** prefers-reduced-motion */
  R: false,
  /** precise pointer (mouse) */
  FINE: false,
  lenis: null as Lenis | null,
  /** true until the first page has booted: content already on screen is left still so it paints at once */
  firstLoad: true,
  /** resolves once the intro has finished */
  introDone: Promise.resolve() as Promise<void>,
};

export function detectEnv() {
  env.R = matchMedia("(prefers-reduced-motion: reduce)").matches;
  env.FINE = matchMedia("(pointer: fine)").matches;
}

export function scrollToEl(el: Element | null, offset = -90) {
  if (!el) return;
  if (env.lenis) env.lenis.scrollTo(el as HTMLElement, { offset, duration: 1.4 });
  else el.scrollIntoView({ behavior: env.R ? "auto" : "smooth" });
}

export function scrollTop() {
  if (env.lenis) env.lenis.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
}

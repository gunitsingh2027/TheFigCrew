/* Session-wide motion: smooth scroll, nav, menu, cursor, preloader and page-transition curtain. */
import Lenis from "lenis";
import { $, $$, detectEnv, env, gsap, ScrollTrigger, store } from "./env";

let started = false;

/** Start once per tab. Returns nothing: these pieces live for the whole visit. */
export function bootGlobal() {
  if (started) return;
  started = true;
  detectEnv();
  const html = document.documentElement;
  if (env.R) html.classList.remove("js");

  /* ---------- Smooth scroll ---------- */
  if (!env.R) {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
    });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    env.lenis = lenis;
  }

  /* ---------- Nav: solid after scrolling, hides on the way down, inverts over dark bands ---------- */
  let lastY = 0;
  const navTick = () => {
    const nav = $(".nav");
    if (!nav) return;
    const y = window.scrollY;
    nav.classList.toggle("solid", y > 24);
    if (!html.classList.contains("menu-open")) nav.classList.toggle("hide", y > 260 && y > lastY + 2);
    if (y < lastY - 2) nav.classList.remove("hide");
    lastY = y;
    const probe = 42;
    nav.classList.toggle(
      "on-dark",
      $$('[data-nav="dark"]').some((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= probe && r.bottom > probe;
      }),
    );
  };
  let navQ = false;
  window.addEventListener(
    "scroll",
    () => {
      if (navQ) return;
      navQ = true;
      requestAnimationFrame(() => {
        navTick();
        navQ = false;
      });
    },
    { passive: true },
  );
  navTick();

  /* ---------- Burger + drawer ---------- */
  document.addEventListener("click", (e) => {
    const burger = (e.target as Element).closest(".burger");
    if (!burger) return;
    setMenu(!html.classList.contains("menu-open"));
  });

  /* ---------- Cursor ---------- */
  if (env.FINE && !env.R) {
    const c = document.createElement("div");
    c.className = "cursor";
    c.innerHTML = "<span></span>";
    document.body.append(c);
    const lab = c.firstChild as HTMLElement;
    const qx = gsap.quickTo(c, "x", { duration: 0.45, ease: "power3" }),
      qy = gsap.quickTo(c, "y", { duration: 0.45, ease: "power3" });
    let shown = false;
    window.addEventListener("mousemove", (e) => {
      qx(e.clientX);
      qy(e.clientY);
      if (!shown) {
        shown = true;
        gsap.to(c, { opacity: 1, duration: 0.3 });
      }
    });
    document.addEventListener("mouseleave", () => {
      shown = false;
      gsap.to(c, { opacity: 0, duration: 0.3 });
    });
    document.addEventListener("mouseover", (e) => {
      const t = e.target as Element;
      const v = t.closest<HTMLElement>("[data-cursor]");
      const a = t.closest("a,button,summary,label,select,input,textarea");
      c.classList.toggle("big", !!v);
      lab.textContent = v ? v.dataset.cursor! : "";
      c.classList.toggle("ring", !v && !!a);
    });
  }

  env.introDone = intro();
}

export function setMenu(open: boolean) {
  const html = document.documentElement;
  html.classList.toggle("menu-open", open);
  $(".burger")?.setAttribute("aria-expanded", String(open));
  if (open) env.lenis?.stop();
  else env.lenis?.start();
  $$(".drawer a.big").forEach((a, i) => (a.style.transitionDelay = open ? 0.18 + i * 0.06 + "s" : "0s"));
}

/* ---------- First-load preloader ---------- */
function intro(): Promise<void> {
  const html = document.documentElement;
  const first = html.classList.contains("first");
  store.set("tfc-seen", "1");
  const curtain = $(".curtain");
  if (curtain && !env.R) gsap.set(curtain, { y: 0, yPercent: 101 });
  html.classList.remove("arriving");
  const l = $(".loader");
  if (env.R || !first || !l) {
    html.classList.remove("first");
    if (l) l.style.display = "none";
    return Promise.resolve();
  }
  return new Promise((done) => {
    const pts = $$(".lp", l),
      n = $("b", l);
    const dirs = [
      [0, -60],
      [60, 0],
      [0, 60],
      [-60, 0],
    ];
    pts.forEach((p, i) =>
      gsap.set(p, { x: dirs[i][0], y: dirs[i][1], rotation: -90, opacity: 0, transformOrigin: "50% 50%" }),
    );
    const o = { v: 0 };
    gsap.set(l, { clipPath: "inset(0 0 0% 0)" });
    gsap
      .timeline({
        onComplete: () => {
          l.style.display = "none";
          html.classList.remove("first");
        },
      })
      .to(pts, { x: 0, y: 0, rotation: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.09 }, 0)
      .to(
        o,
        {
          v: 100,
          duration: 1.4,
          ease: "power2.inOut",
          onUpdate: () => {
            if (n) n.textContent = String(Math.round(o.v)).padStart(3, "0");
          },
        },
        0,
      )
      .to($("svg", l), { rotation: 90, scale: 0.85, duration: 0.6, ease: "power3.in" }, 1.25)
      .to(l, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "expo.inOut" }, 1.55)
      .add(() => done(), 1.75);
  });
}

/* ---------- Page transitions ---------- */

/** Internal, same-tab, unmodified link clicks get the curtain. Returns the target URL or null. */
export function transitionTarget(e: MouseEvent): URL | null {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const a = (e.target as Element).closest?.("a");
  if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return null;
  const href = a.getAttribute("href") || "";
  if (!href || href.startsWith("#") || /^(mailto|tel|https?:|\/\/)/i.test(href)) return null;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return null;
  return url;
}

export function curtainIn(onCovered: () => void) {
  const curtain = $(".curtain");
  if (!curtain || env.R) return onCovered();
  env.lenis?.stop();
  document.documentElement.classList.remove("menu-open");
  $(".burger")?.setAttribute("aria-expanded", "false");
  gsap.fromTo(
    curtain,
    { y: 0, yPercent: 101 },
    { yPercent: 0, duration: 0.75, ease: "expo.inOut", onComplete: onCovered },
  );
}

/** Lift the curtain off the new page; scroll motion starts shortly after. */
export function curtainOut(): Promise<void> {
  const curtain = $(".curtain");
  env.lenis?.start();
  if (!curtain || env.R) return Promise.resolve();
  gsap.to(curtain, { yPercent: -101, duration: 0.9, ease: "expo.inOut", delay: 0.05 });
  return new Promise((r) => gsap.delayedCall(0.35, () => r()));
}

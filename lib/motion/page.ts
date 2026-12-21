/* Per-page motion: runs on every route, torn down when the route changes. */
import { $, $$, env, gsap, ScrollTrigger, scrollToEl } from "./env";
import { booking, careers, diag, newsletter } from "./forms";

type Opts = { signal: AbortSignal };

/* ---------- Text splitting ---------- */
function splitWords(el: HTMLElement) {
  const out: HTMLElement[] = [];
  [...el.childNodes].forEach((n) => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      (n.textContent || "").split(/(\s+)/).forEach((p) => {
        if (!p) return;
        if (/^\s+$/.test(p)) {
          frag.append(" ");
          return;
        }
        const w = document.createElement("span");
        w.className = "w";
        const i = document.createElement("span");
        i.textContent = p;
        w.append(i);
        frag.append(w);
        out.push(i);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1 && (n as Element).tagName !== "BR") {
      const w = document.createElement("span");
      w.className = "w";
      const i = document.createElement("span");
      n.replaceWith(w);
      i.append(n);
      w.append(i);
      out.push(i);
    }
  });
  return out;
}

function litWords(el: HTMLElement) {
  const out: HTMLElement[] = [];
  const walk = (node: Node) =>
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        (n.textContent || "").split(/(\s+)/).forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) {
            frag.append(p);
            return;
          }
          const s = document.createElement("span");
          s.className = "wd";
          s.textContent = p;
          frag.append(s);
          out.push(s);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  walk(el);
  return out;
}

/** Split headings into masked words before first paint; returns pairs for reveals(). */
export function splits(): [HTMLElement, HTMLElement[]][] {
  if (env.R) return [];
  const first = env.firstLoad;
  return $$("[data-split]").flatMap((el): [HTMLElement, HTMLElement[]][] => {
    // On the first page load, headings already in view stay as rendered so they paint immediately.
    if (first && el.getBoundingClientRect().top < innerHeight) return [];
    const ws = el.dataset.splitDone ? $$(".w>span", el) : splitWords(el);
    el.dataset.splitDone = "1";
    gsap.set(ws, { y: 0, yPercent: 105 });
    return [[el, ws]];
  });
}

/* ---------- Reveals ---------- */
function reveals(SPLITS: [HTMLElement, HTMLElement[]][]) {
  SPLITS.forEach(([el, ws]) => {
    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () =>
        gsap.to(ws, { yPercent: 0, duration: 1.15, ease: "expo.out", stagger: 0.045, delay: +(el.dataset.delay || 0) }),
    });
  });
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 90%",
    once: true,
    onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", stagger: 0.08, overwrite: true }),
  });
  $$("[data-lit]").forEach((el) => {
    el.classList.add("lit");
    const ws = el.dataset.litDone ? $$(".wd", el) : litWords(el);
    el.dataset.litDone = "1";
    gsap.to(ws, {
      opacity: 1,
      stagger: 0.1,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 48%", scrub: 0.6 },
    });
  });
  $$("[data-count]").forEach((el) => {
    const to = +el.dataset.count!,
      o = { v: 0 };
    el.textContent = "0";
    ScrollTrigger.create({
      trigger: el,
      start: "top 88%",
      once: true,
      onEnter: () =>
        gsap.to(o, {
          v: to,
          duration: 1.8,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = String(Math.round(o.v));
          },
        }),
    });
  });
  $$("[data-speed]").forEach((el) =>
    gsap.to(el, {
      yPercent: -10 * +el.dataset.speed!,
      ease: "none",
      scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
    }),
  );
  $$("[data-img]").forEach((el) =>
    gsap.fromTo(
      el,
      { clipPath: "inset(18% 10% 18% 10% round 32px)", scale: 1.06 },
      {
        clipPath: "inset(0% 0% 0% 0% round 32px)",
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 95%", end: "top 40%", scrub: 0.6 },
      },
    ),
  );
  const arcLine = $("#arc .line i");
  if (arcLine)
    gsap.to(arcLine, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: { trigger: "#arc", start: "top 60%", end: "bottom 60%", scrub: 0.6 },
    });
  const stairs = $$("#stairs .stair");
  if (stairs.length)
    gsap.from(stairs, {
      scaleY: 0,
      opacity: 0,
      duration: 1.2,
      ease: "expo.out",
      stagger: 0.12,
      scrollTrigger: { trigger: "#stairs", start: "top 80%", once: true },
    });
  $$("[data-pop]").forEach((el) =>
    gsap.from(el, {
      scale: 0.6,
      rotation: -12,
      opacity: 0,
      duration: 1.2,
      ease: "elastic.out(1,.6)",
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    }),
  );
  $$("main .spark").forEach((el, i) =>
    gsap.to(el, {
      rotation: 90,
      scale: 0.82,
      duration: 2.6 + (i % 3) * 0.7,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: i * 0.3,
    }),
  );
  $$("[data-ring]").forEach((el) => {
    const c = $("circle", el);
    const len = 2 * Math.PI * 80;
    gsap.set(c, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(c, {
      strokeDashoffset: 0,
      duration: 2,
      ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
    gsap.to(el, {
      rotation: el.dataset.ring === "ccw" ? -120 : 120,
      ease: "none",
      scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
    });
  });
}

/* ---------- Hero bloom ---------- */
function heroBloom({ signal }: Opts) {
  const b = $("#heroBloom");
  if (!b) return;
  const pts = $$(".pt", b);
  const dirs = [
    [0, -1],
    [1, 0],
    [0, 1],
    [-1, 0],
  ];
  gsap.from(b, {
    scale: 0.55,
    rotation: -120,
    opacity: 0,
    duration: 1.8,
    ease: "expo.out",
    onComplete: () => {
      gsap.fromTo(
        b,
        { rotation: 0, scale: 1 },
        {
          rotation: 135,
          scale: 1.25,
          ease: "none",
          scrollTrigger: { trigger: b.closest("section"), start: "top top", end: "bottom top", scrub: true },
        },
      );
    },
  });
  pts.forEach((p, i) =>
    gsap.to(p, {
      x: dirs[i][0] * 4,
      y: dirs[i][1] * 4,
      duration: 2.4 + i * 0.3,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      delay: i * 0.2,
    }),
  );
  if (env.FINE) {
    const rx = gsap.quickTo(b.parentElement, "x", { duration: 1.2, ease: "power3" }),
      ry = gsap.quickTo(b.parentElement, "y", { duration: 1.2, ease: "power3" });
    window.addEventListener(
      "mousemove",
      (e) => {
        rx((e.clientX / innerWidth - 0.5) * 40);
        ry((e.clientY / innerHeight - 0.5) * 40);
      },
      { signal },
    );
  }
}

/* ---------- Four petals, one centre (pinned story) ---------- */
function bloomStory() {
  const s = $("#story");
  if (!s) return;
  const nav = $(".nav");
  const pts = $$(".sp", s),
    labs = $$(".lab>span", s),
    svg = $(".stage svg", s);
  const dirs = [
    [0, -1],
    [1, 0],
    [0, 1],
    [-1, 0],
  ];
  const mm = gsap.matchMedia();
  mm.add({ d: "(min-width: 760px)", m: "(max-width: 759px)" }, (c) => {
    const k = c.conditions?.d ? 62 : 44;
    pts.forEach((p, i) =>
      gsap.set(p, {
        x: dirs[i][0] * k,
        y: dirs[i][1] * k,
        rotation: [-50, 40, -40, 50][i],
        scale: 0.78,
        transformOrigin: "50% 50%",
      }),
    );
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: s,
        start: "top top",
        end: "+=230%",
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        onToggle: (st) => nav?.classList.toggle("story-hide", st.isActive),
      },
    });
    tl.from(labs, { opacity: 0, y: 20, stagger: 0.05, duration: 0.25 }, 0)
      .to(pts, { x: 0, y: 0, rotation: 0, scale: 1, duration: 1, ease: "power2.inOut", stagger: 0.04 }, 0.35)
      .to(labs, { opacity: 0, scale: 0.9, duration: 0.3, stagger: 0.03 }, 0.75)
      .to(".st1", { opacity: 0, y: -30, duration: 0.3 }, 0.7)
      .to(svg, { rotation: 90, scale: 1.12, duration: 0.8, ease: "power2.inOut" }, 1.25)
      .to(".halo", { opacity: 1, scale: 1, duration: 0.8 }, 1.25)
      .fromTo(".st2", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.4 }, 1.45)
      .to({}, { duration: 0.4 });
    return () => {
      gsap.set(pts, { clearProps: "all" });
      nav?.classList.remove("story-hide");
    };
  });
}

/* ---------- Stacking cards ---------- */
function stackCards() {
  $$(".stack-cards").forEach((w) => {
    const cards = $$(".scard", w);
    cards.forEach((c, i) => {
      if (i === cards.length - 1) return;
      gsap.to(c, {
        scale: 0.94 + i * 0.01,
        ease: "none",
        scrollTrigger: { trigger: cards[i + 1], start: "top 85%", end: "top 20%", scrub: true },
      });
    });
  });
}

/* ---------- Horizontal process ---------- */
function hScroll() {
  $$(".hscroll").forEach((sec) => {
    const tr = $(".htrack", sec)!,
      bar = $(".hbar i", sec);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1000px)", () => {
      const dist = () => tr.scrollWidth - tr.parentElement!.clientWidth;
      const tw = gsap.to(tr, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: sec,
          start: "top top",
          end: () => "+=" + dist(),
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            if (bar) gsap.set(bar, { scaleX: s.progress });
          },
        },
      });
      $$(".hstep", tr).forEach((st) =>
        gsap.from($$(".hs-in", st), {
          y: 60,
          opacity: 0,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: st, containerAnimation: tw, start: "left 85%", end: "left 45%", scrub: true },
        }),
      );
    });
  });
}

/* ---------- Magnetic buttons + tilt cards ---------- */
function magnetic({ signal }: Opts) {
  if (!env.FINE) return;
  $$("[data-magnetic]").forEach((m) => {
    const mx = gsap.quickTo(m, "x", { duration: 0.6, ease: "elastic.out(1,.4)" }),
      my = gsap.quickTo(m, "y", { duration: 0.6, ease: "elastic.out(1,.4)" });
    m.addEventListener(
      "mousemove",
      (e) => {
        const r = m.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.28);
        my((e.clientY - r.top - r.height / 2) * 0.35);
      },
      { signal },
    );
    m.addEventListener(
      "mouseleave",
      () => {
        mx(0);
        my(0);
      },
      { signal },
    );
  });
  $$("[data-tilt]").forEach((t) => {
    const rx = gsap.quickTo(t, "rotationY", { duration: 0.8, ease: "power3" }),
      ry = gsap.quickTo(t, "rotationX", { duration: 0.8, ease: "power3" });
    gsap.set(t, { transformPerspective: 1000 });
    t.addEventListener(
      "mousemove",
      (e) => {
        const r = t.getBoundingClientRect();
        rx(((e.clientX - r.left) / r.width - 0.5) * 8);
        ry(-((e.clientY - r.top) / r.height - 0.5) * 8);
      },
      { signal },
    );
    t.addEventListener(
      "mouseleave",
      () => {
        rx(0);
        ry(0);
      },
      { signal },
    );
  });
}

/* ---------- Toggles, filters, accordions ---------- */
function toggles({ signal }: Opts) {
  $$("[data-seg]").forEach((seg) => {
    const btns = $$("button", seg),
      panes = $$(`[data-pane="${seg.dataset.seg}"]`),
      knob = $(".knob", seg);
    const set = (n: number) => {
      btns.forEach((b, k) => b.setAttribute("aria-selected", String(k === n)));
      if (knob) {
        knob.style.width = btns[n].offsetWidth + "px";
        knob.style.transform = `translateX(${btns[n].offsetLeft - 6}px)`;
      }
      panes.forEach((p, k) => {
        p.hidden = k !== n;
        if (k === n && !env.R)
          gsap.fromTo(
            $$("li", p),
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, stagger: 0.06, duration: 0.7, ease: "expo.out" },
          );
      });
    };
    btns.forEach((b, k) => b.addEventListener("click", () => set(k), { signal }));
    set(0);
    window.addEventListener(
      "resize",
      () =>
        set(
          Math.max(
            0,
            btns.findIndex((b) => b.getAttribute("aria-selected") === "true"),
          ),
        ),
      { signal },
    );
  });
  $$("[data-filter]").forEach((fb) => {
    const items = $$("[data-tags]", document.getElementById(fb.dataset.filter!)!);
    fb.addEventListener(
      "click",
      (e) => {
        const b = (e.target as Element).closest<HTMLElement>(".chip");
        if (!b) return;
        $$(".chip", fb).forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
        const t = b.dataset.t!;
        items.forEach((it) => {
          const show = t === "all" || it.dataset.tags!.includes(t);
          it.hidden = !show;
          if (show && !env.R)
            gsap.fromTo(it, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: "expo.out" });
        });
        ScrollTrigger.refresh();
      },
      { signal },
    );
  });
  $$<HTMLDetailsElement>(".acc details").forEach((d) => {
    const s = $("summary", d)!,
      a = $(".ans", d)!;
    s.addEventListener(
      "click",
      (e) => {
        if (env.R) return;
        e.preventDefault();
        if (d.open)
          gsap.to(a, {
            height: 0,
            duration: 0.5,
            ease: "expo.inOut",
            onComplete: () => {
              d.open = false;
              gsap.set(a, { clearProps: "height" });
              ScrollTrigger.refresh();
            },
          });
        else {
          d.open = true;
          gsap.from(a, { height: 0, duration: 0.7, ease: "expo.out", onComplete: () => ScrollTrigger.refresh() });
        }
      },
      { signal },
    );
  });
  const y = $(".yr");
  if (y) y.textContent = String(new Date().getFullYear());
}

/* ---------- Videos: play only when on screen ---------- */
function videos({ signal }: Opts) {
  const vs = $$<HTMLVideoElement>("video[data-auto]");
  if (!vs.length) return;
  if (env.R) {
    vs.forEach((v) => {
      v.removeAttribute("autoplay");
      v.pause();
    });
    return;
  }
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) v.play()?.catch(() => {});
        else v.pause();
      }),
    { threshold: 0.15 },
  );
  vs.forEach((v) => {
    v.muted = true;
    io.observe(v);
  });
  signal.addEventListener("abort", () => io.disconnect());
}

/* ---------- In-page anchors ---------- */
function anchors({ signal }: Opts) {
  $$<HTMLAnchorElement>('main a[href^="#"]').forEach((a) =>
    a.addEventListener(
      "click",
      (e) => {
        const id = a.getAttribute("href")!.slice(1);
        const t = id && document.getElementById(id);
        if (t) {
          e.preventDefault();
          scrollToEl(t);
        }
      },
      { signal },
    ),
  );
}

/**
 * Boot one page. Interactive pieces start at once; scroll motion waits for the intro.
 * Returns a teardown that kills every tween, trigger and listener this page made.
 */
export function bootPage(): () => void {
  const ac = new AbortController();
  const o = { signal: ac.signal };
  const ctx = gsap.context(() => {});
  let SPLITS: [HTMLElement, HTMLElement[]][] = [];
  ctx.add(() => {
    SPLITS = splits();
  });
  ctx.add(() => {
    diag(o);
    booking(o);
    newsletter(o);
    careers(o);
    toggles(o);
    videos(o);
    anchors(o);
  });
  let alive = true;
  const first = env.firstLoad;
  env.firstLoad = false;
  env.introDone.then(() => {
    if (!alive || env.R) return;
    ctx.add(() => reveals(SPLITS));
    // Scroll scenes, pins and hover effects aren't needed for the first paint: set them up when the
    // browser is idle so they don't block the main thread while the page loads.
    const rest = () => {
      if (!alive) return;
      ctx.add(() => {
        heroBloom(o);
        bloomStory();
        stackCards();
        hScroll();
        magnetic(o);
      });
      ScrollTrigger.refresh();
    };
    if (first && "requestIdleCallback" in window) requestIdleCallback(rest, { timeout: 1500 });
    else rest();
  });
  return () => {
    if (!alive) return;
    alive = false;
    ac.abort();
    ctx.revert();
  };
}

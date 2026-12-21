/* Interactive pieces: growth diagnostic, booking form, newsletter + careers modals. */
import { $, $$, env, gsap, ScrollTrigger, scrollToEl, store } from "./env";
import { EMAIL, FORM_ENDPOINT, WEB3FORMS_KEY } from "@/lib/site";

type Opts = { signal: AbortSignal };

const SYMPTOMS: [string, string, Record<string, number>][] = [
  ["flat", "Sales have been flat for two quarters", { offer: 3, own: 1 }],
  ["spend", "We spend more on ads. Revenue doesn’t move.", { measure: 2, convert: 2 }],
  ["leads", "Leads come in, but few turn into customers", { convert: 3, auto: 1 }],
  ["silos", "Our agencies and teams don’t talk to each other", { own: 3 }],
  ["manual", "Too much runs on spreadsheets and manual follow-ups", { auto: 3 }],
  ["site", "The website looks fine but doesn’t sell", { convert: 3 }],
  ["blind", "We can’t tell which marketing actually works", { measure: 3 }],
  ["owner", "Nobody owns growth from strategy to execution", { own: 3, offer: 1 }],
  ["me", "Everything still runs through me", { auto: 2, own: 2 }],
];

const CONSTRAINTS: Record<string, { t: string; d: string; m: string; p: string }> = {
  offer: {
    t: "Your offer, not your effort.",
    d: "When sales stall after early traction, it’s usually positioning: who it’s for, why now, why you. More traffic just shows more people an offer that isn’t landing.",
    m: "Sharpen the offer before you buy more reach.",
    p: "Strategy",
  },
  measure: {
    t: "You’re flying without instruments.",
    d: "If spend can’t be traced to revenue, every decision is a guess and every agency report looks like a win.",
    m: "Connect spend to revenue on one dashboard everyone trusts.",
    p: "Marketing",
  },
  convert: {
    t: "Traffic isn’t the problem. What happens after the click is.",
    d: "Interest is leaking between the ad, the page, the form and the follow-up. Small fixes in that path compound fast.",
    m: "Fix the first step of the journey: page, form, follow-up.",
    p: "Technology",
  },
  own: {
    t: "Four teams, four plans, no single owner.",
    d: "Strategy, marketing, tech and ops are each doing their job, just not the same job. Growth falls in the gaps between them.",
    m: "Put everything on one plan, with one owner for every move.",
    p: "Strategy",
  },
  auto: {
    t: "Growth is stuck behind manual work.",
    d: "Your team’s time goes into routing leads, chasing follow-ups and building reports by hand. That caps how far you can scale.",
    m: "Automate the boring middle: routing, follow-ups, reporting.",
    p: "Automation",
  },
};

const isEmail = (v: string) => /^\S+@\S+\.\S+$/.test(v);

function renderChips(box: HTMLElement, sel: string[]) {
  box.replaceChildren(
    ...SYMPTOMS.map(([id, label]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.dataset.id = id;
      b.setAttribute("aria-pressed", String(sel.includes(id)));
      const dot = document.createElement("span");
      dot.className = "dot";
      b.append(dot, label);
      return b;
    }),
  );
}

/** Sends a submission to the inbox. Returns false (so the caller shows the email fallback) on any failure. */
async function post(subject: string, fields: Record<string, string>) {
  if (!FORM_ENDPOINT) return false;
  const body: Record<string, string> = { ...fields, subject, from_name: "The Fig Crew website", page: location.href };
  if (WEB3FORMS_KEY) body.access_key = WEB3FORMS_KEY;
  const reply = fields.email || fields.Email;
  if (reply) body.replyto = reply;
  try {
    const r = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
    if (!r.ok) return false;
    const j = (await r.json().catch(() => ({}))) as { success?: boolean };
    return j.success !== false;
  } catch {
    return false;
  }
}

/* ---------- "Where's your growth stuck?" ---------- */
export function diag({ signal }: Opts) {
  const d = $("#diag");
  if (!d) return;
  const box = $(".chips", d)!,
    out = $(".dres", d)!,
    go = $<HTMLButtonElement>(".dgo", d)!,
    cnt = $(".dcount", d)!;
  let sel: string[] = [];
  renderChips(box, sel);
  const render = () => {
    cnt.textContent = sel.length ? `${sel.length} selected` : "Pick one or more";
    go.disabled = !sel.length;
  };
  box.addEventListener(
    "click",
    (e) => {
      const b = (e.target as Element).closest<HTMLElement>(".chip");
      if (!b) return;
      const id = b.dataset.id!;
      sel = sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id];
      b.setAttribute("aria-pressed", String(sel.includes(id)));
      if (!env.R) gsap.fromTo(b, { scale: 0.94 }, { scale: 1, duration: 0.6, ease: "elastic.out(1,.5)" });
      render();
    },
    { signal },
  );
  go.addEventListener(
    "click",
    () => {
      const score: Record<string, number> = {};
      sel.forEach((id) => {
        const s = SYMPTOMS.find((x) => x[0] === id)!;
        Object.entries(s[2]).forEach(([k, v]) => (score[k] = (score[k] || 0) + v));
      });
      const ranked = Object.entries(score).sort((a, b) => b[1] - a[1]);
      const top = CONSTRAINTS[ranked[0][0]],
        nxt = ranked[1] && CONSTRAINTS[ranked[1][0]];
      store.set("tfc-diag", JSON.stringify(sel));
      $(".r-t", out)!.textContent = top.t;
      $(".r-d", out)!.textContent = top.d;
      $(".r-m", out)!.textContent = top.m;
      $(".r-p", out)!.textContent = top.p;
      const n = $(".r-n", out)!;
      n.hidden = !nxt;
      if (nxt) $("b", n)!.textContent = nxt.t;
      out.hidden = false;
      if (!env.R) {
        gsap.fromTo(out, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out" });
        ScrollTrigger.refresh();
      }
      scrollToEl(out);
    },
    { signal },
  );
  $(".dreset", d)!.addEventListener(
    "click",
    () => {
      sel = [];
      renderChips(box, sel);
      out.hidden = true;
      render();
      scrollToEl(d);
    },
    { signal },
  );
  render();
}

/* ---------- Booking form (contact page) ---------- */
export function booking({ signal }: Opts) {
  const f = $<HTMLFormElement>("#book");
  if (!f) return;
  const steps = $$(".step", f),
    bar = $(".fbar i", f),
    lbl = $(".fstep", f);
  let i = 0;
  let sel: string[] = [];
  try {
    sel = JSON.parse(store.get("tfc-diag") || "[]");
  } catch {}
  const chips = $(".chips", f)!;
  renderChips(chips, sel);
  chips.addEventListener(
    "click",
    (e) => {
      const b = (e.target as Element).closest<HTMLElement>(".chip");
      if (!b) return;
      const id = b.dataset.id!;
      sel = sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id];
      b.setAttribute("aria-pressed", String(sel.includes(id)));
    },
    { signal },
  );
  const show = (n: number) => {
    const prev = i;
    i = n;
    const cur = steps[i];
    steps.forEach((s) => (s.hidden = s !== cur));
    if (!env.R)
      gsap.fromTo(cur, { opacity: 0, x: n > prev ? 40 : -40 }, { opacity: 1, x: 0, duration: 0.7, ease: "expo.out" });
    if (bar) bar.style.transform = `scaleX(${(i + 1) / steps.length})`;
    if (lbl) lbl.textContent = `Step ${i + 1} of ${steps.length}`;
    const fi = cur.querySelector<HTMLElement>("input,select,textarea");
    if (fi && env.FINE) fi.focus({ preventScroll: true });
  };
  const valid = (s: HTMLElement) => {
    let ok = true;
    $$<HTMLInputElement>("[required]", s).forEach((inp) => {
      const e = inp.closest(".field")?.querySelector(".err");
      const bad = !inp.value.trim() || (inp.type === "email" && !isEmail(inp.value));
      if (e) e.textContent = bad ? (inp.type === "email" ? "Add an email we can reply to." : "This one’s needed.") : "";
      if (bad && ok) {
        inp.focus();
        ok = false;
      }
    });
    return ok;
  };
  f.addEventListener(
    "click",
    (e) => {
      const t = e.target as Element;
      if (t.closest("[data-next]")) {
        if (valid(steps[i])) show(i + 1);
      }
      if (t.closest("[data-back]")) show(i - 1);
    },
    { signal },
  );
  f.addEventListener(
    "submit",
    async (e) => {
      e.preventDefault();
      if (!valid(steps[i])) return;
      const data = Object.fromEntries(new FormData(f).entries()) as Record<string, string>;
      data.stuck = sel.map((id) => SYMPTOMS.find((s) => s[0] === id)![1]).join("; ");
      const lines = [
        `Name: ${data.name}`,
        `Company: ${data.company}`,
        `Website: ${data.site || "-"}`,
        `Role: ${data.role || "-"}`,
        `Monthly revenue: ${data.rev || "-"}`,
        `Where growth is stuck: ${data.stuck || "-"}`,
        `Notes: ${data.note || "-"}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone || "-"}`,
        `Best time: ${data.time || "-"}`,
        `Marketing emails OK: ${data.consent_marketing ? "Yes" : "No"}`,
      ];
      const sent = await post("Discovery call: " + (data.company || data.name), {
        ...Object.fromEntries(lines.map((l) => [l.slice(0, l.indexOf(":")), l.slice(l.indexOf(":") + 2)])),
      });
      const done = $(".done")!;
      f.hidden = true;
      done.hidden = false;
      $(".d-name", done)!.textContent = (data.name || "").split(" ")[0] || "there";
      $(".d-sent", done)!.hidden = !sent;
      $(".d-mail", done)!.hidden = sent;
      const mail = $<HTMLAnchorElement>(".d-mail a", done)!;
      mail.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Discovery call: " + (data.company || data.name))}&body=${encodeURIComponent(lines.join("\n"))}`;
      const copy = $(".d-copy", done)!;
      copy.onclick = async () => {
        try {
          await navigator.clipboard.writeText(lines.join("\n"));
          copy.textContent = "Copied";
        } catch {
          copy.textContent = "Copy blocked here";
        }
      };
      if (!env.R) {
        gsap.fromTo(done, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: "expo.out" });
        gsap.fromTo(
          $(".burst", done),
          { scale: 0.3, rotation: -90 },
          { scale: 1, rotation: 0, duration: 1.4, ease: "elastic.out(1,.5)" },
        );
      }
    },
    { signal },
  );
  show(0);
}

/* ---------- Modals (newsletter + careers) ---------- */
function modal(
  id: string,
  { signal }: Opts,
  onOpen: (form: HTMLFormElement) => void,
  onSubmit: (form: HTMLFormElement, box: HTMLElement, fallback: HTMLAnchorElement) => Promise<void>,
  fallbackId: string,
  formId: string,
) {
  const m = document.getElementById(id);
  if (!m) return;
  const box = $(".nl-box", m)!,
    form = $<HTMLFormElement>(`#${formId}`, m)!,
    fallback = $<HTMLAnchorElement>(`#${fallbackId}`, m)!;
  let lastFocus: HTMLElement | null = null;
  const open = () => {
    lastFocus = document.activeElement as HTMLElement;
    box.classList.remove("sent", "fallback");
    form.hidden = false;
    form.reset();
    $$(".err", form).forEach((e) => (e.textContent = ""));
    m.hidden = false;
    onOpen(form);
  };
  const close = () => {
    m.hidden = true;
    lastFocus?.focus?.({ preventScroll: true });
  };
  $$(`[data-open="${id}"]`).forEach((b) =>
    b.addEventListener(
      "click",
      (e) => {
        e.preventDefault();
        open();
      },
      { signal },
    ),
  );
  $$("[data-close]", m).forEach((b) => b.addEventListener("click", close, { signal }));
  m.addEventListener(
    "click",
    (e) => {
      if (e.target === m) close();
    },
    { signal },
  );
  document.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Escape" && !m.hidden) close();
    },
    { signal },
  );
  form.addEventListener(
    "submit",
    (e) => {
      e.preventDefault();
      void onSubmit(form, box, fallback);
    },
    { signal },
  );
}

const showSent = (box: HTMLElement) => {
  box.classList.add("sent");
  if (!env.R) gsap.fromTo(".nl-done", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: "expo.out" });
};

export function newsletter(o: Opts) {
  modal(
    "nl-modal",
    o,
    (form) => {
      if (env.FINE) $("#nl-email", form)?.focus({ preventScroll: true });
    },
    async (form, box, fallback) => {
      const input = $<HTMLInputElement>("#nl-email", form)!,
        err = $(".field .err", form);
      const email = input.value.trim();
      const bad = !isEmail(email);
      if (err) err.textContent = bad ? "Add a valid email address." : "";
      if (bad) {
        input.focus();
        return;
      }
      if (await post("Founder Notes subscription", { email, source: "Founder Notes signup" })) showSent(box);
      else {
        box.classList.add("fallback");
        fallback.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Subscribe to Founder Notes")}&body=${encodeURIComponent("Please add this email to the Founder Notes list: " + email)}`;
      }
    },
    "nl-mailto",
    "nl-form",
  );
}

export function careers(o: Opts) {
  modal(
    "careers-modal",
    o,
    (form) => {
      if (env.FINE) $("#c-name", form)?.focus({ preventScroll: true });
    },
    async (form, box, fallback) => {
      if (!form.reportValidity()) return;
      const emailInp = $<HTMLInputElement>("#c-email", form)!;
      const bad = !isEmail(emailInp.value.trim());
      const emailErr = emailInp.closest(".field")?.querySelector(".err");
      if (emailErr) emailErr.textContent = bad ? "Add an email we can reply to." : "";
      if (bad) {
        emailInp.focus();
        return;
      }
      const name = $<HTMLInputElement>("#c-name", form)!.value.trim();
      const role = $<HTMLSelectElement>("#c-role", form)!.value;
      const location = $<HTMLInputElement>("#c-location", form)!.value.trim();
      const cv = $<HTMLInputElement>("#c-cv", form)!.files?.[0];
      const fd = new FormData(form);
      const fields = {
        Name: name,
        email: emailInp.value.trim(),
        "Role interested in": role || "-",
        Location: location || "-",
        CV: cv ? `${cv.name} (not attached: reply to this email to ask for it)` : "-",
        "OK to keep on file": fd.get("consent_future") ? "Yes" : "No",
        "Marketing emails OK": fd.get("consent_marketing") ? "Yes" : "No",
      };
      if (await post("Joining The Fig Crew: " + name, fields)) showSent(box);
      else {
        box.classList.add("fallback");
        const body = `Name: ${name}\nRole interested in: ${role || "-"}\nLocation: ${location || "-"}\n\nPlease attach your CV to this email before sending — it couldn’t be picked up automatically.`;
        fallback.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Joining The Fig Crew: " + name)}&body=${encodeURIComponent(body)}`;
      }
    },
    "careers-mailto",
    "careers-form",
  );
}

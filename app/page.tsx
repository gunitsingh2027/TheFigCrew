import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import Link from "next/link";
import { Bloom, Ring, Spark } from "@/components/brand";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: {
    absolute: "Growth Consulting for Stalled Businesses | The Fig Crew",
  },
  description:
    "Growth consultants for founders in India, UAE, Australia, Canada, NZ & the US. We find why growth stalled, then fix strategy, marketing, tech & automation.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    siteName: "The Fig Crew",
    images: OG_IMAGE,
    locale: "en_IN",
    type: "website",
    title: "Growth Consulting for Stalled Businesses | The Fig Crew",
    description:
      "Growth consultants for founders in India, UAE, Australia, Canada, NZ & the US. We find why growth stalled, then fix strategy, marketing, tech & automation.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <main id="main">
        <section className="hero" id="top">
          <div className="hero-art">
            <div style={{ width: "100%", height: "100%", position: "relative" }}>
              <Bloom id="heroBloom" petal="pt" />
              <span className="spark" style={{ left: "12%", top: "14%", width: "108px" }} data-pop="">
                <Spark />
              </span>
              <span
                className="spark"
                style={{ color: "#E0281A", right: "28%", bottom: "12%", width: "37px" }}
                data-pop=""
              >
                <Spark />
              </span>
            </div>
          </div>
          <div className="hero-watermark" aria-hidden="true">
            <span className="ring" style={{ right: "-34vw", top: "-18vw", width: "100vw" }} data-ring="cw">
              <Ring width={46} />
            </span>
            <span className="spark" style={{ left: "6%", top: "30%", width: "160px" }} data-pop="">
              <Spark />
            </span>
          </div>
          <div className="wrap">
            <div className="txt">
              <span className="over" data-reveal="">
                Growth advisors for founders
              </span>
              <h1 className="display" data-split="">
                <span className="nobreak">
                  {"Scalable "}
                  <span className="pill">Growth</span>
                </span>
                {" for Stalled Businesses."}
              </h1>
              <p className="lead" data-reveal="">
                Growth consulting for founders: strategy, marketing, SEO/AEO/GEO and AI automation in one crew. We find
                what’s holding your growth back, then build the strategy, marketing, technology and automation to fix
                it. Side by side, until it works.
              </p>
              <div className="acts" data-reveal="">
                <Link className="btn " href="/contact" data-magnetic="">
                  <span>Book a discovery call</span>
                  <span className="ar">
                    <Icon name="arrow-right" />
                  </span>
                </Link>
                <a className="btn ghost" href="#diag" data-magnetic="">
                  <span>Find your stuck point</span>
                  <span className="ar">
                    <Icon name="arrow-down" />
                  </span>
                </a>
              </div>
              <div className="meta" data-reveal="">
                <span>
                  <Icon name="users" />
                  Founders in the room, every time
                </span>
                <span>
                  <Icon name="target" />
                  Measured in revenue, not reports
                </span>
              </div>
            </div>
          </div>
        </section>
        <div
          className="sec tight"
          style={{ paddingBlock: "44px", borderBlock: "1px solid rgba(18,18,18,.08)" }}
          aria-hidden="true"
        >
          <div className="marq">
            <div className="tr">
              <span className="it">
                Strategy
                <span style={{ color: "var(--flame)" }}>
                  <Spark />
                </span>
              </span>
              <span className="it">
                Marketing
                <span style={{ color: "var(--flame)" }}>
                  <Spark />
                </span>
              </span>
              <span className="it">
                Content
                <span style={{ color: "var(--flame)" }}>
                  <Spark />
                </span>
              </span>
              <span className="it">
                Technology
                <span style={{ color: "var(--flame)" }}>
                  <Spark />
                </span>
              </span>
              <span className="it">
                Automation
                <span style={{ color: "var(--flame)" }}>
                  <Spark />
                </span>
              </span>
              <span className="it">
                One plan
                <span style={{ color: "var(--flame)" }}>
                  <Spark />
                </span>
              </span>
              <span className="it">
                One crew
                <span style={{ color: "var(--flame)" }}>
                  <Spark />
                </span>
              </span>
            </div>
            <div className="tr">
              <span className="it">
                Strategy
                <span style={{ color: "var(--flame)" }}>
                  <Spark />
                </span>
              </span>
              <span className="it">
                Marketing
                <span style={{ color: "var(--flame)" }}>
                  <Spark />
                </span>
              </span>
              <span className="it">
                Content
                <span style={{ color: "var(--flame)" }}>
                  <Spark />
                </span>
              </span>
              <span className="it">
                Technology
                <span style={{ color: "var(--flame)" }}>
                  <Spark />
                </span>
              </span>
              <span className="it">
                Automation
                <span style={{ color: "var(--flame)" }}>
                  <Spark />
                </span>
              </span>
              <span className="it">
                One plan
                <span style={{ color: "var(--flame)" }}>
                  <Spark />
                </span>
              </span>
              <span className="it">
                One crew
                <span style={{ color: "var(--flame)" }}>
                  <Spark />
                </span>
              </span>
            </div>
          </div>
        </div>
        <section className="story" id="story" data-nav="dark" aria-label="Four petals, one centre">
          <div className="stage">
            <div className="halo" />
            <Bloom label="The Fig Crew symbol: four petals turning to one centre" petal="sp" />
            <div className="lab l0">
              <span>
                Strategy<small>in one room</small>
              </span>
            </div>
            <div className="lab l1">
              <span>
                Marketing<small>in another</small>
              </span>
            </div>
            <div className="lab l2">
              <span>
                Technology<small>down the hall</small>
              </span>
            </div>
            <div className="lab l3">
              <span>
                Automation<small>on someone’s to-do list</small>
              </span>
            </div>
          </div>
          <h2 className="h2 st1">Most businesses run growth in four different rooms.</h2>
          <div className="st2">
            <h2 className="h2">
              {"We put it in one. That’s where growth "}
              <span className="pill">blooms.</span>
            </h2>
          </div>
        </section>
        <section className="sec deco">
          <div className="wrap">
            <p className="state" data-lit="">
              Most growth problems are one problem wearing different masks. Our job is to find which one.
            </p>
            <p className="state-by" data-reveal="">
              — The Fig Crew
            </p>
          </div>
          <span
            className="ring"
            style={{ right: "-17vw", top: "50%", marginTop: "-17vw", width: "34vw" }}
            data-ring="cw"
          >
            <Ring width={30} />
          </span>
          <span className="spark" style={{ right: "12vw", top: "16%", width: "98px" }} data-pop="">
            <Spark />
          </span>
          <span className="spark" style={{ color: "#E0281A", right: "24vw", bottom: "18%", width: "34px" }} data-pop="">
            <Spark />
          </span>
        </section>
        <section className="sec tight clients-strip" aria-label="Clients">
          <div className="wrap">
            <div className="ctop">
              <span className="over" data-reveal="">
                Brands that trust the crew
              </span>
            </div>
          </div>
          <div className="cmarq">
            <div className="tr">
              <div className="cl">
                <img
                  width="184"
                  height="184"
                  decoding="async"
                  src="/assets/clients/kenning.png"
                  alt="Kenning"
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img
                  width="184"
                  height="184"
                  decoding="async"
                  src="/assets/clients/ohm.png"
                  alt="OHM One Heritage Media"
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img
                  width="184"
                  height="184"
                  decoding="async"
                  src="/assets/clients/mealgiri.png"
                  alt="Mealgiri"
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img width="187" height="71" decoding="async" src="/assets/clients/ink.png" alt="Ink" loading="lazy" />
              </div>
              <div className="cl">
                <img
                  width="175"
                  height="110"
                  decoding="async"
                  src="/assets/clients/chili-dhaaga.png"
                  alt="Chili Dhaaga"
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img
                  width="186"
                  height="76"
                  decoding="async"
                  src="/assets/clients/bulwark-health.png"
                  alt="Bulwark Health"
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img
                  width="184"
                  height="184"
                  decoding="async"
                  src="/assets/clients/peppy-papaya.png"
                  alt="Peppy Papaya"
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img
                  width="180"
                  height="184"
                  decoding="async"
                  src="/assets/clients/matter.png"
                  alt="Matter"
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img
                  width="158"
                  height="99"
                  decoding="async"
                  src="/assets/clients/canvas-laugh-club.png"
                  alt="Canvas Laugh Club"
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img
                  width="266"
                  height="184"
                  decoding="async"
                  src="/assets/clients/canvas-literature-club.png"
                  alt="Canvas Literature Club"
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img
                  width="500"
                  height="84"
                  decoding="async"
                  src="/assets/clients/ns-tyres.png"
                  alt="NS Tyres"
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img width="454" height="269" decoding="async" src="/assets/clients/hom.png" alt="HOM" loading="lazy" />
              </div>
              <div className="cl">
                <img
                  width="406"
                  height="184"
                  decoding="async"
                  src="/assets/clients/kollide.png"
                  alt="Kollide"
                  loading="lazy"
                />
              </div>
              <div className="cl dk">
                <img
                  width="985"
                  height="114"
                  decoding="async"
                  src="/assets/clients/drive-design-studio.png"
                  alt="Drive Design Studio"
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img
                  width="132"
                  height="67"
                  decoding="async"
                  src="/assets/clients/allcare.png"
                  alt="Allcare"
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img
                  width="385"
                  height="184"
                  decoding="async"
                  src="/assets/clients/samespace.png"
                  alt="Samespace"
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img
                  width="500"
                  height="180"
                  decoding="async"
                  src="/assets/clients/ihg.png"
                  alt="IHG Hotels & Resorts"
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img
                  width="288"
                  height="69"
                  decoding="async"
                  src="/assets/clients/radisson.png"
                  alt="Radisson Hotels"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="tr" aria-hidden="true">
              <div className="cl">
                <img
                  width="184"
                  height="184"
                  decoding="async"
                  src="/assets/clients/kenning.png"
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img width="184" height="184" decoding="async" src="/assets/clients/ohm.png" alt="" loading="lazy" />
              </div>
              <div className="cl">
                <img
                  width="184"
                  height="184"
                  decoding="async"
                  src="/assets/clients/mealgiri.png"
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img width="187" height="71" decoding="async" src="/assets/clients/ink.png" alt="" loading="lazy" />
              </div>
              <div className="cl">
                <img
                  width="175"
                  height="110"
                  decoding="async"
                  src="/assets/clients/chili-dhaaga.png"
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img
                  width="186"
                  height="76"
                  decoding="async"
                  src="/assets/clients/bulwark-health.png"
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img
                  width="184"
                  height="184"
                  decoding="async"
                  src="/assets/clients/peppy-papaya.png"
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img width="180" height="184" decoding="async" src="/assets/clients/matter.png" alt="" loading="lazy" />
              </div>
              <div className="cl">
                <img
                  width="158"
                  height="99"
                  decoding="async"
                  src="/assets/clients/canvas-laugh-club.png"
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img
                  width="266"
                  height="184"
                  decoding="async"
                  src="/assets/clients/canvas-literature-club.png"
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img
                  width="500"
                  height="84"
                  decoding="async"
                  src="/assets/clients/ns-tyres.png"
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img width="454" height="269" decoding="async" src="/assets/clients/hom.png" alt="" loading="lazy" />
              </div>
              <div className="cl">
                <img
                  width="406"
                  height="184"
                  decoding="async"
                  src="/assets/clients/kollide.png"
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="cl dk">
                <img
                  width="985"
                  height="114"
                  decoding="async"
                  src="/assets/clients/drive-design-studio.png"
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img width="132" height="67" decoding="async" src="/assets/clients/allcare.png" alt="" loading="lazy" />
              </div>
              <div className="cl">
                <img
                  width="385"
                  height="184"
                  decoding="async"
                  src="/assets/clients/samespace.png"
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="cl">
                <img width="500" height="180" decoding="async" src="/assets/clients/ihg.png" alt="" loading="lazy" />
              </div>
              <div className="cl">
                <img
                  width="288"
                  height="69"
                  decoding="async"
                  src="/assets/clients/radisson.png"
                  alt=""
                  loading="lazy"
                />
              </div>
            </div>
          </div>
          <div className="wrap">
            <p className="fine" style={{ textAlign: "center", marginTop: "clamp(20px,2.4vw,28px)" }}>
              *Logos shown represent past clients of The Fig Crew or its Founders. No endorsement or testimonial is
              implied.
            </p>
          </div>
        </section>
        <section className="sec" id="problems">
          <div className="wrap">
            <div className="head">
              <div>
                <span className="over" data-reveal="">
                  Sound familiar?
                </span>
                <h2 className="h2" data-split="">
                  Five things founders tell us on the first call.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                Every founder hits the wall at some point. Sales flatten, the team stretches thin, the old playbook
                stops working. That moment isn’t the end of growth. It’s the start of the next chapter.
              </p>
            </div>
            <div className="stack-cards">
              <article className="scard " style={{ "--i": "0" }}>
                <div>
                  <span className="n">01 / 05</span>
                  <h3 className="h2">Agencies promise. Then go quiet.</h3>
                </div>
                <div className="side">
                  <p>
                    You’ve paid for decks, retainers and monthly reports. The numbers didn’t move, and nobody could tell
                    you why.
                  </p>
                  <div className="fix">
                    <div>
                      <b>What we do</b>
                      <p>We commit only to what we can measure, and we stay until it moves.</p>
                    </div>
                  </div>
                </div>
              </article>
              <article className="scard dk" style={{ "--i": "1" }}>
                <div>
                  <span className="n">02 / 05</span>
                  <h3 className="h2">Marketing spend you can’t trace to revenue.</h3>
                </div>
                <div className="side">
                  <p>Clicks, reach and followers look great in a report. They just don’t show up in the bank.</p>
                  <div className="fix">
                    <div>
                      <b>What we do</b>
                      <p>We tie every channel to pipeline and revenue, on one dashboard you trust.</p>
                    </div>
                  </div>
                </div>
              </article>
              <article className="scard " style={{ "--i": "2" }}>
                <div>
                  <span className="n">03 / 05</span>
                  <h3 className="h2">Strategy, marketing and tech in separate rooms.</h3>
                </div>
                <div className="side">
                  <p>Each team does its job. Nobody does the whole job, so growth falls in the gaps between them.</p>
                  <div className="fix">
                    <div>
                      <b>What we do</b>
                      <p>One plan across every discipline, with one owner for every move.</p>
                    </div>
                  </div>
                </div>
              </article>
              <article className="scard dk" style={{ "--i": "3" }}>
                <div>
                  <span className="n">04 / 05</span>
                  <h3 className="h2">Too much still runs by hand.</h3>
                </div>
                <div className="side">
                  <p>
                    Lead lists in spreadsheets, follow-ups from memory, reports rebuilt every Monday. It works until you
                    try to scale.
                  </p>
                  <div className="fix">
                    <div>
                      <b>What we do</b>
                      <p>We automate the boring middle so your team does the work that grows.</p>
                    </div>
                  </div>
                </div>
              </article>
              <article className="scard bd" style={{ "--i": "4" }}>
                <div>
                  <span className="n">05 / 05</span>
                  <h3 className="h2">No one owns growth end to end.</h3>
                </div>
                <div className="side">
                  <p>You’re the only person who sees the whole picture, and you’ve run out of hours.</p>
                  <div className="fix">
                    <div>
                      <b>What we do</b>
                      <p>A senior crew that takes ownership from strategy through execution.</p>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="sec" id="diag">
          <div className="wrap diag">
            <div className="intro">
              <span className="over" data-reveal="">
                A 60-second check
              </span>
              <h2 className="h2" data-split="">
                Where’s your growth stuck?
              </h2>
              <p className="lead" data-reveal="">
                Pick everything that sounds like you. We’ll point to the likely constraint, and the first move we’d
                make.
              </p>
              <div className="art" aria-hidden="true">
                <span className="ring" style={{ left: "0", top: "0", width: "min(100%,260px)" }} data-ring="cw">
                  <Ring width={28} />
                </span>
                <span className="spark" style={{ left: "min(62%,190px)", top: "8%", width: "119px" }} data-pop="">
                  <Spark />
                </span>
                <span
                  className="spark"
                  style={{ color: "#E0281A", left: "12%", bottom: "0", width: "44px" }}
                  data-pop=""
                >
                  <Spark />
                </span>
              </div>
            </div>
            <div className="panel" data-reveal="">
              <div className="chips" role="group" aria-label="Symptoms" />
              <div className="row">
                <span className="dcount" aria-live="polite">
                  Pick one or more
                </span>
                <button className="btn dgo" type="button" disabled data-magnetic="">
                  <span>Show my first move</span>
                  <span className="ar">
                    <Icon name="sparkles" />
                  </span>
                </button>
              </div>
            </div>
            <div className="dres" hidden aria-live="polite">
              <span className="ring" style={{ right: "-120px", top: "-120px", width: "340px" }} data-ring="cw">
                <Ring stroke="rgba(255,255,255,.08)" width={22} />
              </span>
              <div>
                <span className="tag">
                  <Icon name="scan-search" />
                  {"Likely constraint · "}
                  <span className="r-p" />
                </span>
                <h3 className="h2 r-t" />
                <p className="r-d" />
                <div className="move">
                  <Icon name="zap" />
                  <div>
                    <b>First move</b>
                    <p className="r-m" />
                  </div>
                </div>
                <p className="r-n">
                  {"Also worth a look: "}
                  <b />
                </p>
                <div className="acts">
                  <Link className="btn " href="/contact" data-magnetic="">
                    <span>Book a call to confirm it</span>
                    <span className="ar">
                      <Icon name="arrow-right" />
                    </span>
                  </Link>
                  <button className="link dreset" type="button" style={{ color: "var(--amber)" }}>
                    <Icon name="rotate-ccw" />
                    Start again
                  </button>
                </div>
                <p className="fine">
                  A starting point, not a diagnosis. The real one takes two weeks inside your numbers, your team and
                  your customers.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec white" id="services">
          <div className="wrap">
            <div className="head">
              <div>
                <span className="over" data-reveal="">
                  What we do
                </span>
                <h2 className="h2" data-split="">
                  Five disciplines. One plan.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                We don’t sell packages. We find the constraint, then bring in whichever mix of these it takes to fix it,
                and keep it fixed as you scale.
              </p>
            </div>
            <div className="grid g3">
              <Link className="svc" href="/strategy" data-reveal="" data-cursor="Explore">
                <Bloom className="pet" petal="p" fills={["grad", "#DEDAD2", "#DEDAD2", "#DEDAD2"]} />
                <h3 className="h3">Growth strategy & diagnosis</h3>
                <p>Find the real reason growth stalled.</p>
                <ul>
                  <li>Growth diagnostic</li>
                  <li>Positioning & offer</li>
                  <li>Go-to-market plan</li>
                  <li>90-day roadmap</li>
                </ul>
                <span className="go">
                  Explore growth strategy
                  <i>
                    <Icon name="arrow-up-right" />
                  </i>
                </span>
              </Link>
              <Link className="svc" href="/marketing" data-reveal="" data-cursor="Explore">
                <Bloom className="pet" petal="p" fills={["#DEDAD2", "grad", "#DEDAD2", "#DEDAD2"]} />
                <h3 className="h3">Marketing that earns its keep</h3>
                <p>Channels tied to pipeline and revenue.</p>
                <ul>
                  <li>Performance & Google Ads</li>
                  <li>SEO · AEO · GEO</li>
                  <li>Influencer & UGC</li>
                  <li>Attribution</li>
                </ul>
                <span className="go">
                  Explore marketing
                  <i>
                    <Icon name="arrow-up-right" />
                  </i>
                </span>
              </Link>
              <Link className="svc" href="/content" data-reveal="" data-cursor="Explore">
                <Bloom className="pet" petal="p" fills={["#DEDAD2", "#DEDAD2", "grad", "#DEDAD2"]} />
                <h3 className="h3">Content that does the selling</h3>
                <p>Words, reels and video that move buyers.</p>
                <ul>
                  <li>Copy & long-form</li>
                  <li>Social & carousels</li>
                  <li>Reels & short-form</li>
                  <li>Video production</li>
                </ul>
                <span className="go">
                  Explore content
                  <i>
                    <Icon name="arrow-up-right" />
                  </i>
                </span>
              </Link>
              <Link className="svc" href="/technology" data-reveal="" data-cursor="Explore">
                <Bloom className="pet" petal="p" fills={["#DEDAD2", "#DEDAD2", "#DEDAD2", "grad"]} />
                <h3 className="h3">Websites & products that sell</h3>
                <p>Sites, stores and apps built to convert.</p>
                <ul>
                  <li>Web design & build</li>
                  <li>E-commerce</li>
                  <li>Landing pages & CRO</li>
                  <li>Mobile apps</li>
                </ul>
                <span className="go">
                  Explore technology
                  <i>
                    <Icon name="arrow-up-right" />
                  </i>
                </span>
              </Link>
              <Link className="svc" href="/automation" data-reveal="" data-cursor="Explore">
                <Bloom className="pet" petal="p" fills={["grad", "#DEDAD2", "#DEDAD2", "#DEDAD2"]} />
                <h3 className="h3">Automation & AI workflows</h3>
                <p>Take the manual work out of growth.</p>
                <ul>
                  <li>CRM & pipelines</li>
                  <li>Lead routing</li>
                  <li>AI workflows</li>
                  <li>Live dashboards</li>
                </ul>
                <span className="go">
                  Explore automation
                  <i>
                    <Icon name="arrow-up-right" />
                  </i>
                </span>
              </Link>
              <a className="svc cta" href="#diag" data-reveal="" data-cursor="Start">
                <Bloom
                  className="pet"
                  petal="p"
                  fills={["#fff", "rgba(255,255,255,.2)", "rgba(255,255,255,.2)", "rgba(255,255,255,.2)"]}
                />
                <div>
                  <h3 className="h3">Not sure where to start?</h3>
                  <p>
                    Take the 60-second check. We’ll point to the likely constraint and the discipline that fixes it.
                  </p>
                </div>
                <span className="go">
                  Find your stuck point
                  <i>
                    <Icon name="arrow-up-right" />
                  </i>
                </span>
              </a>
            </div>
          </div>
        </section>
        <section className="hscroll" id="process" data-nav="dark">
          <div className="viewport">
            <div style={{ width: "100%", overflow: "visible" }}>
              <div className="htrack">
                <div className="hintro">
                  <span className="over">How we work</span>
                  <h2 className="h2" data-split="">
                    From stuck to unstoppable.
                  </h2>
                  <p className="lead">
                    Every engagement follows one arc. Fast enough to feel the momentum, careful enough to get it right.
                  </p>
                  <div style={{ marginTop: "36px" }}>
                    <Link className="link" href="/approach">
                      {"See the full approach "}
                      <Icon name="arrow-right" />
                    </Link>
                  </div>
                </div>
                <article className="hstep">
                  <div className="wk hs-in">
                    <span>Weeks 1–2</span>
                    <Icon name="ear" />
                  </div>
                  <div className="big hs-in">Listen.</div>
                  <p className="hs-in">We hear it all, numbers, people and customers, before we say a word.</p>
                  <ul className="hs-in">
                    <li>Founder interviews</li>
                    <li>Data & funnel audit</li>
                    <li>Customer calls</li>
                    <li>Team sessions</li>
                  </ul>
                </article>
                <article className="hstep">
                  <div className="wk hs-in">
                    <span>Week 3</span>
                    <Icon name="scan-search" />
                  </div>
                  <div className="big hs-in">Find.</div>
                  <p className="hs-in">We pinpoint the one thing holding everything else back, and name it plainly.</p>
                  <ul className="hs-in">
                    <li>Constraint map</li>
                    <li>The one move</li>
                    <li>Priorities, ranked</li>
                  </ul>
                </article>
                <article className="hstep">
                  <div className="wk hs-in">
                    <span>Weeks 4–10</span>
                    <Icon name="wrench" />
                  </div>
                  <div className="big hs-in">Fix.</div>
                  <p className="hs-in">
                    We build the plan and run it with your team, side by side. Small moves, shipped weekly.
                  </p>
                  <ul className="hs-in">
                    <li>90-day roadmap</li>
                    <li>An owner per move</li>
                    <li>Weekly shipping</li>
                    <li>Fortnightly reviews</li>
                  </ul>
                </article>
                <article className="hstep">
                  <div className="wk hs-in">
                    <span>Ongoing</span>
                    <Icon name="rocket" />
                  </div>
                  <div className="big hs-in">Fly.</div>
                  <p className="hs-in">
                    Momentum you can measure, and keep. We compound what works and cut what doesn’t.
                  </p>
                  <ul className="hs-in">
                    <li>Live dashboards</li>
                    <li>Monthly growth review</li>
                    <li>Scale what works</li>
                  </ul>
                </article>
              </div>
            </div>
          </div>
          <div className="hbar">
            <i />
          </div>
        </section>
        <section className="sec tight">
          <div className="wrap">
            <div className="head" style={{ marginBottom: "56px" }}>
              <div>
                <span className="over" data-reveal="">
                  The Fig Crew, by the numbers
                </span>
                <h2 className="h2" data-split="">
                  A crew of senior operators who roll up their sleeves.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                Strategy, marketing, content, technology and operations. We look at the whole business, then go after
                the one thing that unlocks the rest.
              </p>
            </div>
            <div className="stats">
              <div className="stat" data-reveal="">
                <span className="v num " data-count="3">
                  3
                </span>
                <p>Founders in the room, every time</p>
              </div>
              <div className="stat" data-reveal="">
                <span className="v num " data-count="4">
                  4
                </span>
                <p>Steps from stuck to unstoppable</p>
              </div>
              <div className="stat" data-reveal="">
                <span className="v num g" data-count="1">
                  1
                </span>
                <p>Breakthrough we chase first</p>
              </div>
              <div className="stat" data-reveal="">
                <span className="v num " data-count="0">
                  0
                </span>
                <p>Fluff. Ever.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec" id="compare">
          <div className="wrap">
            <div className="head">
              <div>
                <span className="over" data-reveal="">
                  The smarter path
                </span>
                <h2 className="h2" data-split="">
                  Why not just hire another agency?
                </h2>
              </div>
              <p className="lead" data-reveal="">
                Because the problem usually isn’t a missing vendor. It’s the gaps between the ones you already have.
              </p>
            </div>
            <div className="cmp" data-reveal="">
              <table>
                <thead>
                  <tr>
                    <th />
                    <th className="us">
                      <span className="lg">
                        <Bloom petal="pt" />
                        The Fig Crew
                      </span>
                    </th>
                    <th>Typical agency</th>
                    <th>Freelancers</th>
                    <th>New in-house hire</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Starts with a diagnosis, not a package</td>
                    <td className="us">
                      <span className="y">
                        <Icon name="circle-check" />
                        Yes
                      </span>
                    </td>
                    <td>
                      <span className="n">
                        <Icon name="circle-minus" />
                        Rarely
                      </span>
                    </td>
                    <td>
                      <span className="n">
                        <Icon name="circle-minus" />
                        Rarely
                      </span>
                    </td>
                    <td>
                      <span className="s">
                        <Icon name="circle-dot" />
                        Sometimes
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>Ties marketing to revenue, not vanity metrics</td>
                    <td className="us">
                      <span className="y">
                        <Icon name="circle-check" />
                        Yes
                      </span>
                    </td>
                    <td>
                      <span className="s">
                        <Icon name="circle-dot" />
                        Sometimes
                      </span>
                    </td>
                    <td>
                      <span className="n">
                        <Icon name="circle-minus" />
                        Rarely
                      </span>
                    </td>
                    <td>
                      <span className="s">
                        <Icon name="circle-dot" />
                        Sometimes
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>Strategy and execution under one roof</td>
                    <td className="us">
                      <span className="y">
                        <Icon name="circle-check" />
                        Yes
                      </span>
                    </td>
                    <td>
                      <span className="s">
                        <Icon name="circle-dot" />
                        Execution only
                      </span>
                    </td>
                    <td>
                      <span className="n">
                        <Icon name="circle-minus" />
                        One skill
                      </span>
                    </td>
                    <td>
                      <span className="s">
                        <Icon name="circle-dot" />
                        Sometimes
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>Technology and automation included</td>
                    <td className="us">
                      <span className="y">
                        <Icon name="circle-check" />
                        Yes
                      </span>
                    </td>
                    <td>
                      <span className="n">
                        <Icon name="circle-minus" />
                        Separate vendor
                      </span>
                    </td>
                    <td>
                      <span className="n">
                        <Icon name="circle-minus" />
                        Rarely
                      </span>
                    </td>
                    <td>
                      <span className="n">
                        <Icon name="circle-minus" />
                        Separate hire
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>Senior people doing the work</td>
                    <td className="us">
                      <span className="y">
                        <Icon name="circle-check" />
                        Founders, every time
                      </span>
                    </td>
                    <td>
                      <span className="s">
                        <Icon name="circle-dot" />
                        Pitch team only
                      </span>
                    </td>
                    <td>
                      <span className="s">
                        <Icon name="circle-dot" />
                        Sometimes
                      </span>
                    </td>
                    <td>
                      <span className="s">
                        <Icon name="circle-dot" />
                        Sometimes
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>Owns the outcome, not just the hours</td>
                    <td className="us">
                      <span className="y">
                        <Icon name="circle-check" />
                        Yes
                      </span>
                    </td>
                    <td>
                      <span className="n">
                        <Icon name="circle-minus" />
                        Rarely
                      </span>
                    </td>
                    <td>
                      <span className="n">
                        <Icon name="circle-minus" />
                        Rarely
                      </span>
                    </td>
                    <td>
                      <span className="y">
                        <Icon name="circle-check" />
                        Yes
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>Scales up or down with you</td>
                    <td className="us">
                      <span className="y">
                        <Icon name="circle-check" />
                        Yes
                      </span>
                    </td>
                    <td>
                      <span className="s">
                        <Icon name="circle-dot" />
                        Sometimes
                      </span>
                    </td>
                    <td>
                      <span className="y">
                        <Icon name="circle-check" />
                        Yes
                      </span>
                    </td>
                    <td>
                      <span className="n">
                        <Icon name="circle-minus" />
                        Slow to change
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section className="sec peach">
          <div className="wrap">
            <span className="over" data-reveal="">
              Fit, honestly
            </span>
            <h2 className="h2" data-split="" style={{ margin: "20px 0 40px", maxWidth: "18ch" }}>
              We’re not for everyone. That’s the point.
            </h2>
            <div className="seg" data-seg="fit" role="tablist">
              <span className="knob" />
              <button role="tab" aria-selected="true">
                Who we’re for
              </button>
              <button role="tab" aria-selected="false">
                Who we’re not for
              </button>
            </div>
            <div className="fit">
              <div>
                <ul data-pane="fit">
                  <li>
                    <Icon name="check" />
                    Founders and leadership teams at roughly ₹50 lakh to ₹5 crore in revenue
                  </li>
                  <li>
                    <Icon name="check" />
                    You’ve found early traction and want the next stage, not a restart
                  </li>
                  <li>
                    <Icon name="check" />
                    You want one accountable crew instead of five disconnected vendors
                  </li>
                  <li>
                    <Icon name="check" />
                    You judge marketing by what it adds to revenue
                  </li>
                  <li>
                    <Icon name="check" />
                    You’ll open up the numbers and the people, so we can find the real problem
                  </li>
                </ul>
                <ul data-pane="fit" className="no" hidden>
                  <li>
                    <Icon name="x" />
                    You want the cheapest possible execution
                  </li>
                  <li>
                    <Icon name="x" />
                    You need small, one-off tasks with no one accountable for results
                  </li>
                  <li>
                    <Icon name="x" />
                    You expect marketing to pay off overnight
                  </li>
                  <li>
                    <Icon name="x" />
                    You believe complex work fits any budget or timeline
                  </li>
                  <li>
                    <Icon name="x" />
                    You want outsized returns without a realistic investment
                  </li>
                </ul>
              </div>
              <div className="media-wrap" data-reveal="">
                <span className="spark" style={{ left: "-20px", top: "10%", width: "74px" }} data-pop="">
                  <Spark />
                </span>
                <div className="vid" data-img="">
                  <video
                    data-auto=""
                    muted
                    loop
                    playsInline
                    preload="none"
                    poster="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=72"
                    aria-label="A founding team working together around a table"
                  >
                    <source src="https://assets.mixkit.co/videos/4809/4809-720.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>
            <p className="body" style={{ marginTop: "40px" }}>
              We work with founders in India, the UAE, Australia, Canada, the US and Europe.
            </p>
          </div>
        </section>
        <section className="sec white">
          <div className="wrap">
            <div className="head">
              <div>
                <span className="over" data-reveal="">
                  Founder Notes
                </span>
                <h2 className="h2" data-split="">
                  Say less. Mean all of it.
                </h2>
              </div>
              <div data-reveal="">
                <p className="lead">Short, plain notes on what actually moves growth. No jargon, no hype.</p>
                <div style={{ marginTop: "24px" }}>
                  <Link className="link" href="/notes">
                    {"All notes "}
                    <Icon name="arrow-right" />
                  </Link>
                </div>
              </div>
            </div>
            <div className="grid g3">
              <Link
                className="note"
                href="/note-growth-is-a-decision"
                data-reveal=""
                data-tags="strategy"
                data-cursor="Read"
              >
                <div className="cv c0">
                  <Bloom petal="x" fill="#fff" />
                </div>
                <div className="bd">
                  <span className="tg">
                    {"Strategy "}
                    <span>· 6 min read</span>
                  </span>
                  <h3>Growth isn’t a channel. It’s a decision.</h3>
                  <p>Why adding channels rarely fixes a stall, and the one decision that usually does.</p>
                  <span className="rd">
                    {"Read the note "}
                    <Icon name="arrow-right" />
                  </span>
                </div>
              </Link>
              <Link
                className="note"
                href="/note-positioning-not-pricing"
                data-reveal=""
                data-tags="strategy"
                data-cursor="Read"
              >
                <div className="cv c1">
                  <Bloom petal="x" fill="#fff" />
                </div>
                <div className="bd">
                  <span className="tg">
                    {"Strategy "}
                    <span>· 7 min read</span>
                  </span>
                  <h3>Your pricing isn’t the problem. Your positioning is.</h3>
                  <p>How to tell an offer problem from a traffic problem before you spend another rupee.</p>
                  <span className="rd">
                    {"Read the note "}
                    <Icon name="arrow-right" />
                  </span>
                </div>
              </Link>
              <Link
                className="note"
                href="/note-ad-spend-up-revenue-flat"
                data-reveal=""
                data-tags="marketing"
                data-cursor="Read"
              >
                <div className="cv c2">
                  <Bloom petal="x" />
                </div>
                <div className="bd">
                  <span className="tg">
                    {"Marketing "}
                    <span>· 8 min read</span>
                  </span>
                  <h3>Why ad spend went up and revenue didn’t</h3>
                  <p>Four places money leaks between the click and the customer, and how to plug them.</p>
                  <span className="rd">
                    {"Read the note "}
                    <Icon name="arrow-right" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </section>
        <section className="band cta-band" data-nav="dark">
          <div className="streaks" />
          <span className="ring" style={{ left: "-11vw", bottom: "-11vw", width: "min(30vw,440px)" }} data-ring="ccw">
            <Ring stroke="rgba(255,255,255,.14)" width={22} />
          </span>{" "}
          <span className="spark" style={{ color: "#FFB020", left: "14%", top: "20%", width: "91px" }} data-pop="">
            <Spark />
          </span>
          <span className="spark" style={{ color: "#fff", right: "16%", top: "34%", width: "44px" }} data-pop="">
            <Spark />
          </span>
          <span className="spark" style={{ color: "#FFB020", right: "24%", bottom: "20%", width: "30px" }} data-pop="">
            <Spark />
          </span>
          <div className="wrap" style={{ position: "relative" }}>
            <h2 className="h1" data-split="">
              {"Stuck? Let’s find the "}
              <span className="pill">one move</span>
              {" that gets you moving."}
            </h2>
            <p className="lead" data-reveal="">
              Book a discovery call. No pitch deck, no hard sell. Just the real question about your growth, asked
              plainly.
            </p>
            <div className="acts" data-reveal="">
              <Link className="btn " href="/contact" data-magnetic="">
                <span>Book a discovery call</span>
                <span className="ar">
                  <Icon name="arrow-right" />
                </span>
              </Link>
              <a
                className="btn ghost"
                href="https://wa.me/919711293173?text=Hi%20The%20Fig%20Crew%2C%20I%27d%20like%20to%20talk%20about%20growing%20my%20business."
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic=""
              >
                <span>WhatsApp us</span>
                <span className="ar">
                  <Icon name="message-circle" />
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

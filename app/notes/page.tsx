import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import Link from "next/link";
import { Bloom, Ring, Spark } from "@/components/brand";
import { Icon } from "@/components/icons";

import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";

export const metadata: Metadata = {
  title: {
    absolute: "Founder Notes: Growth Strategy, Marketing & Automation Blog | Fig Crew",
  },
  description:
    "Founder Notes: short, plain articles on growth strategy, marketing ROI, websites and automation for founders whose growth has stalled.",
  alternates: {
    canonical: "/notes/",
  },
  openGraph: {
    siteName: "The Fig Crew",
    images: OG_IMAGE,
    locale: "en_IN",
    type: "website",
    title: "Founder Notes: Growth Strategy, Marketing & Automation Blog | Fig Crew",
    description:
      "Founder Notes: short, plain articles on growth strategy, marketing ROI, websites and automation for founders whose growth has stalled.",
    url: "/notes/",
  },
};

export default function NotesPage() {
  return (
    <>
      <main id="main">
        <section className="phero">
          <div className="crop" data-speed="2">
            <Bloom petal="x" />
          </div>
          <div className="wrap" style={{ position: "relative" }}>
            <div>
              <span className="over" data-reveal="">
                Founder Notes
              </span>
              <h1 className="h1" data-split="">
                {"Founder Notes: the "}
                <span className="pill">growth strategy</span>
                {" blog."}
              </h1>
              <p className="lead" data-reveal="">
                Short, plain notes on what actually moves growth, from the founders who do the work.
              </p>
            </div>
          </div>
        </section>
        <section className="sec tight" style={{ paddingTop: "0" }}>
          <div className="wrap">
            <div className="chips" data-filter="notelist" style={{ marginBottom: "40px" }} data-reveal="">
              <button type="button" className="chip" data-t="all" aria-pressed="true">
                All notes
              </button>
              <button type="button" className="chip" data-t="strategy" aria-pressed="false">
                Strategy
              </button>
              <button type="button" className="chip" data-t="marketing" aria-pressed="false">
                Marketing
              </button>
              <button type="button" className="chip" data-t="technology" aria-pressed="false">
                Technology
              </button>
              <button type="button" className="chip" data-t="automation" aria-pressed="false">
                Automation
              </button>
            </div>
            <div className="grid g3" id="notelist">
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
              <Link
                className="note"
                href="/note-hidden-cost-of-five-agencies"
                data-reveal=""
                data-tags="marketing"
                data-cursor="Read"
              >
                <div className="cv c0">
                  <Bloom petal="x" fill="#fff" />
                </div>
                <div className="bd">
                  <span className="tg">
                    {"Marketing "}
                    <span>· 5 min read</span>
                  </span>
                  <h3>The hidden cost of five agencies</h3>
                  <p>Every vendor reports a win. So why isn’t the business growing?</p>
                  <span className="rd">
                    {"Read the note "}
                    <Icon name="arrow-right" />
                  </span>
                </div>
              </Link>
              <Link
                className="note"
                href="/note-website-that-sells"
                data-reveal=""
                data-tags="technology"
                data-cursor="Read"
              >
                <div className="cv c1">
                  <Bloom petal="x" fill="#fff" />
                </div>
                <div className="bd">
                  <span className="tg">
                    {"Technology "}
                    <span>· 6 min read</span>
                  </span>
                  <h3>Your website looks great. Does it sell?</h3>
                  <p>A founder’s checklist for a site that earns its keep, not just compliments.</p>
                  <span className="rd">
                    {"Read the note "}
                    <Icon name="arrow-right" />
                  </span>
                </div>
              </Link>
              <Link
                className="note"
                href="/note-automate-the-boring-middle"
                data-reveal=""
                data-tags="automation"
                data-cursor="Read"
              >
                <div className="cv c2">
                  <Bloom petal="x" />
                </div>
                <div className="bd">
                  <span className="tg">
                    {"Automation "}
                    <span>· 7 min read</span>
                  </span>
                  <h3>Automate the boring middle</h3>
                  <p>Lead routing, follow-ups, reporting: the three automations we set up first, and why.</p>
                  <span className="rd">
                    {"Read the note "}
                    <Icon name="arrow-right" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </section>
        <section className="sec tight">
          <div className="wrap">
            <div className="nl dark" data-reveal="">
              <Bloom className="crop" petal="x" />
              <div>
                <span className="over">In your inbox</span>
                <h2 className="h2" style={{ margin: "18px 0 16px", maxWidth: "15ch" }}>
                  One useful note a fortnight.
                </h2>
                <p className="lead">No fluff, no exclamation storms. Unsubscribe any time.</p>
              </div>
              <div>
                <button type="button" className="btn" data-magnetic="" data-open="nl-modal">
                  <span>Get Founder Notes</span>
                  <span className="ar">
                    <Icon name="mail" />
                  </span>
                </button>
              </div>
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
      <div className="nl-modal" id="nl-modal" hidden>
        <div className="nl-box">
          <button type="button" className="nl-close" aria-label="Close" data-close="">
            <Icon name="x" />
          </button>
          <form className="nl-form" id="nl-form" noValidate>
            <h3>Get Founder Notes</h3>
            <p>One useful note a fortnight. No fluff, no exclamation storms. Unsubscribe any time.</p>
            <div className="field">
              <label htmlFor="nl-email">Email address</label>
              <input
                id="nl-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@company.com"
              />
              <span className="err" />
            </div>
            <p className="fine" style={{ margin: "-6px 0 18px" }}>
              {
                "By subscribing, you agree to receive occasional marketing emails from The Fig Crew — growth tips, Founder Notes, and updates. You can unsubscribe any time. See our "
              }
              <Link href="/policies#privacy" target="_blank" rel="noopener noreferrer">
                Privacy Policy
              </Link>
              .
            </p>
            <button type="submit" className="btn">
              <span>Subscribe</span>
              <span className="ar">
                <Icon name="arrow-right" />
              </span>
            </button>
          </form>
          <div className="nl-done">
            <h3>You’re on the list</h3>
            <p>We’ve got your email — expect the next note in your inbox.</p>
          </div>
          <p className="nl-fallback">
            {"Couldn’t send that automatically. "}
            <a href="#" id="nl-mailto">
              Tap here to email us your address
            </a>
            {" instead."}
          </p>
        </div>
      </div>
      <JsonLd data={breadcrumbs([{ name: "Founder Notes", path: "/notes/" }])} />
    </>
  );
}

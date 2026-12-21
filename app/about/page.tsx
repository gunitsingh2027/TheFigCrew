import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import Link from "next/link";
import { Bloom, Ring, Spark } from "@/components/brand";
import { Icon } from "@/components/icons";

import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";

export const metadata: Metadata = {
  title: {
    absolute: "About The Fig Crew | Founder-Led Growth Advisors",
  },
  description:
    "A founder-led crew of strategy, marketing, technology and operations operators who diagnose before they advise and stay until it works.",
  alternates: {
    canonical: "/about/",
  },
  openGraph: {
    siteName: "The Fig Crew",
    images: OG_IMAGE,
    locale: "en_IN",
    type: "website",
    title: "About The Fig Crew | Founder-Led Growth Advisors",
    description:
      "A founder-led crew of strategy, marketing, technology and operations operators who diagnose before they advise and stay until it works.",
    url: "/about/",
  },
};

export default function AboutPage() {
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
                About us
              </span>
              <h1 className="h1" data-split="">
                {"Built for the moment "}
                <span className="pill">before</span>
                {" the leap."}
              </h1>
              <p className="lead" data-reveal="">
                A founder-led growth advisory: we sit beside founders, find the one move that changes everything, and
                make it happen, together.
              </p>
              <div className="acts" data-reveal="">
                <Link className="btn " href="/contact" data-magnetic="">
                  <span>Book a discovery call</span>
                  <span className="ar">
                    <Icon name="arrow-right" />
                  </span>
                </Link>
                <Link className="btn ghost" href="/team" data-magnetic="">
                  <span>Meet the crew</span>
                  <span className="ar">
                    <Icon name="arrow-right" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="sec tight" style={{ paddingTop: "0" }}>
          <div className="wrap">
            <span className="over" data-reveal="">
              Our story
            </span>
            <h2 className="h2" data-split="" style={{ margin: "20px 0 56px", maxWidth: "18ch" }}>
              A crew of friends who got tired of disconnected growth.
            </h2>
            <div className="story-cols" data-reveal="">
              <div>
                <p>
                  We met through our corporate careers around 2020: Strategy, Marketing, Technology and Operations
                  people who kept seeing the same thing.
                </p>
                <p>
                  Businesses with real products and real customers, stuck. Not for lack of effort, but because their
                  strategy, marketing, tech and operations were pulling in different directions, each run by a different
                  vendor or team.
                </p>
              </div>
              <div>
                <p>
                  Traditional roles let us fix one piece at a time. We wanted to solve the whole problem, end to end,
                  and be measured on the outcome.
                </p>
                <p>
                  So we built The Fig Crew: a founder-led team that diagnoses before it advises, connects strategy to
                  execution, and stays until it works.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec white">
          <div className="wrap mv">
            <div className="card dk" data-reveal="">
              <span className="over">Our mission</span>
              <h2 className="h2">Turn stuck businesses into moving ones.</h2>
              <p className="body" style={{ marginTop: "18px" }}>
                By finding the one change that unlocks everything else, and staying until it does.
              </p>
            </div>
            <div className="card peach" data-reveal="">
              <span className="over">Our vision</span>
              <h2 className="h2">A world where no good business stalls for want of the right people in the room.</h2>
            </div>
          </div>
        </section>
        <section className="sec dark deco" data-nav="dark">
          <span className="ring" style={{ left: "-12vw", bottom: "-12vw", width: "30vw" }} data-ring="ccw">
            <Ring stroke="rgba(255,255,255,.07)" width={20} />
          </span>
          <div className="wrap why">
            <div className="media-wrap" data-reveal="">
              <span className="spark" style={{ right: "-14px", top: "8%", width: "81px" }} data-pop="">
                <Spark />
              </span>
              <div className="vid" data-img="">
                <video
                  data-auto=""
                  muted
                  loop
                  playsInline
                  preload="none"
                  poster="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=72"
                  aria-label="A business owner walking through growth charts"
                >
                  <source src="https://assets.mixkit.co/videos/42648/42648-720.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
            <div>
              <span className="over" data-reveal="">
                Why we exist
              </span>
              <h2 className="h2" data-split="" style={{ margin: "20px 0 20px" }}>
                Too close to see it. That’s where we come in.
              </h2>
              <p className="lead" data-reveal="">
                We help businesses see and solve problems they’re too close to recognise, and build growth that’s
                measured, dependable and theirs to keep.
              </p>
              <ol data-reveal="">
                <li>
                  <span>
                    <Icon name="scan-eye" />
                  </span>
                  <div>
                    <b>Outside eyes</b>
                    <p>Founders are often too close to see the real problem. We bring the distance to name it.</p>
                  </div>
                </li>
                <li>
                  <span>
                    <Icon name="target" />
                  </span>
                  <div>
                    <b>Beyond vanity metrics</b>
                    <p>We measure what reaches the bank: pipeline, customers and revenue.</p>
                  </div>
                </li>
                <li>
                  <span>
                    <Icon name="layers" />
                  </span>
                  <div>
                    <b>Systems that last</b>
                    <p>We build things that keep working as you scale, then hand them over.</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <div className="head">
              <div>
                <span className="over" data-reveal="">
                  What we stand for
                </span>
                <h2 className="h2" data-split="">
                  Truth first. Momentum over perfection. Side by side.
                </h2>
              </div>
            </div>
            <div className="vals">
              <div className="val" data-reveal="">
                <span className="n">01</span>
                <h3 className="h3">Truth first</h3>
                <p>We say what we see, kindly, clearly and early. Good news can wait; the real problem can’t.</p>
              </div>
              <div className="val" data-reveal="">
                <span className="n">02</span>
                <h3 className="h3">Momentum over perfection</h3>
                <p>Small moves, shipped this week, beat the perfect plan that never leaves the deck.</p>
              </div>
              <div className="val" data-reveal="">
                <span className="n">03</span>
                <h3 className="h3">Side by side</h3>
                <p>We work in your business, with your people. Your win is the only scorecard we keep.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec white">
          <div className="wrap">
            <div className="head">
              <div>
                <span className="over" data-reveal="">
                  How we show up
                </span>
                <h2 className="h2" data-split="">
                  Who we are. Who we’re not.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                Every strength has a shadow. These keep us on the right side of the line.
              </p>
            </div>
            <div className="pairs" data-reveal="">
              <div className="pair">
                <span>Direct, but kind</span>
                <span>Blunt or harsh</span>
              </div>
              <div className="pair">
                <span>Confident, not cocky</span>
                <span>Arrogant</span>
              </div>
              <div className="pair">
                <span>Smart, not academic</span>
                <span>Full of jargon</span>
              </div>
              <div className="pair">
                <span>Warm, not fluffy</span>
                <span>Salesy</span>
              </div>
              <div className="pair">
                <span>Ambitious, not reckless</span>
                <span>Hype-driven</span>
              </div>
              <div className="pair">
                <span>Honest, even when it’s hard</span>
                <span>Telling you what you want to hear</span>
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
      <JsonLd data={breadcrumbs([{ name: "About", path: "/about/" }])} />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Ring, Spark } from "@/components/brand";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Growth strategy & diagnosis · The Fig Crew",
  description:
    "Most growth problems are one problem wearing different masks. We find which one, name it plainly, and build the plan around it.",
  openGraph: {
    title: "Growth strategy & diagnosis · The Fig Crew",
    description:
      "Most growth problems are one problem wearing different masks. We find which one, name it plainly, and build the plan around it.",
  },
};

export default function StrategyPage() {
  return (
    <>
      <main id="main">
        <section className="phero split">
          <div className="wrap" style={{ position: "relative" }}>
            <div>
              <span className="over" data-reveal="">
                Growth strategy & diagnosis
              </span>
              <h1 className="h1" data-split="">
                {"Find the "}
                <span className="pill">real</span>
                {" reason growth stalled."}
              </h1>
              <p className="lead" data-reveal="">
                Most growth problems are one problem wearing different masks. We find which one, name it plainly, and
                build the plan around it.
              </p>
              <div className="acts" data-reveal="">
                <Link className="btn " href="/contact" data-magnetic="">
                  <span>Book a discovery call</span>
                  <span className="ar">
                    <Icon name="arrow-right" />
                  </span>
                </Link>
                <Link className="btn ghost" href="/services" data-magnetic="">
                  <span>All services</span>
                  <span className="ar">
                    <Icon name="arrow-right" />
                  </span>
                </Link>
              </div>
            </div>
            <div className="media-wrap" data-reveal="">
              <span className="ring" style={{}} data-ring="cw">
                <Ring width={24} />
              </span>
              <span className="spark" style={{ left: "-26px", top: "12%", width: "88px" }} data-pop="">
                <Spark />
              </span>
              <span
                className="spark"
                style={{ color: "#E0281A", right: "10%", top: "-18px", width: "37px" }}
                data-pop=""
              >
                <Spark />
              </span>
              <div className="media" data-img="">
                <img
                  src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1400&q=72"
                  alt="A team mapping out a plan on a whiteboard"
                  loading="eager"
                  decoding="async"
                />
                <span className="tag">
                  <Spark />
                  Diagnosis first
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="sec tight" style={{ paddingTop: "0" }}>
          <div className="wrap">
            <span className="over" data-reveal="">
              Sound familiar?
            </span>
            <h2 className="h2" data-split="" style={{ margin: "20px 0 48px", maxWidth: "16ch" }}>
              Signs you need this.
            </h2>
            <div className="signs">
              <div className="sign" data-reveal="">
                <div className="tile">
                  <Icon name="triangle-alert" />
                </div>
                <p className="q">Sales have been flat for two quarters and nobody agrees why.</p>
              </div>
              <div className="sign" data-reveal="">
                <div className="tile">
                  <Icon name="triangle-alert" />
                </div>
                <p className="q">We keep adding channels. Revenue doesn’t follow.</p>
              </div>
              <div className="sign" data-reveal="">
                <div className="tile">
                  <Icon name="triangle-alert" />
                </div>
                <p className="q">Everyone has a theory. No one has the numbers.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec dark deco" data-nav="dark">
          <span className="ring" style={{ right: "-10vw", top: "-10vw", width: "26vw" }} data-ring="cw">
            <Ring stroke="rgba(255,255,255,.07)" width={20} />
          </span>
          <div className="wrap">
            <div className="head">
              <div>
                <span className="over" data-reveal="">
                  What we do
                </span>
                <h2 className="h2" data-split="">
                  From guesswork to a plan you can run.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                Six pieces of work, from first diagnosis to fortnightly reviews. Each one ends in a decision, not a
                document.
              </p>
            </div>
            <div className="caps">
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="scan-search" />
                </div>
                <h3 className="h4">Growth diagnostic</h3>
                <p>Two weeks inside your numbers, team and customers. One constraint, named.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="crosshair" />
                </div>
                <h3 className="h4">Positioning & offer</h3>
                <p>Who it’s for, why now, why you. Sharpened until it lands.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="tags" />
                </div>
                <h3 className="h4">Pricing & packaging</h3>
                <p>Plans and price points that make the yes easier.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="compass" />
                </div>
                <h3 className="h4">Go-to-market strategy</h3>
                <p>Which market, which message, which channel, in which order.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="map" />
                </div>
                <h3 className="h4">90-day roadmap</h3>
                <p>A focused plan with an owner for every move.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="calendar-check" />
                </div>
                <h3 className="h4">Fortnightly reviews</h3>
                <p>We check the numbers together and adjust fast.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec deco">
          <span className="ring" style={{ left: "-15vw", bottom: "-15vw", width: "30vw" }} data-ring="cw">
            <Ring width={30} />
          </span>
          <span className="spark" style={{ right: "8%", top: "14%", width: "95px" }} data-pop="">
            <Spark />
          </span>
          <span className="spark" style={{ color: "#E0281A", right: "16%", top: "30%", width: "34px" }} data-pop="">
            <Spark />
          </span>
          <div className="wrap">
            <div className="head">
              <div>
                <span className="over" data-reveal="">
                  What you get
                </span>
                <h2 className="h2" data-split="">
                  Leave with answers, not a slide deck.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                At the end of the diagnostic you’ll have four things on the table, each one specific enough to act on
                the same week.
              </p>
            </div>
            <div className="gets">
              <div className="get" data-reveal="">
                <h4>A constraint map</h4>
                <p>Where growth is leaking, ranked by impact.</p>
              </div>
              <div className="get" data-reveal="">
                <h4>The one move</h4>
                <p>The single change that unlocks the rest.</p>
              </div>
              <div className="get" data-reveal="">
                <h4>A 90-day roadmap</h4>
                <p>Clear priorities and an owner for each.</p>
              </div>
              <div className="get" data-reveal="">
                <h4>A scorecard</h4>
                <p>The few numbers that tell you it’s working.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec white">
          <div className="wrap">
            <div className="head">
              <div>
                <span className="over" data-reveal="">
                  Where the diagnosis lands
                </span>
                <h2 className="h2" data-split="">
                  One constraint. Five places it shows up.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                A stalled-growth constraint rarely lives in just one place. Here’s what changes, area by area, once
                we’ve found it.
              </p>
            </div>
            <div className="grid g3">
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="crosshair" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Positioning & offer
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Who you’re really for, named plainly</li>
                  <li>The one line that makes the yes easier</li>
                  <li>What to stop saying altogether</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="tags" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Pricing & packaging
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Where margin is being left on the table</li>
                  <li>Packages that match how people actually buy</li>
                  <li>When, and how, to raise price</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="compass" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Go-to-market strategy
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Which channel earns the next customer</li>
                  <li>The right order for the next 90 days</li>
                  <li>What to stop doing this quarter</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="flag" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Owners, not advisors
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>One owner for every number that matters</li>
                  <li>Hand-offs that don’t drop the ball</li>
                  <li>Meetings that end in a decision</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="calendar-check" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Fortnightly reviews
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>The handful of metrics that actually matter</li>
                  <li>A scorecard everyone in the room trusts</li>
                  <li>Reviews that adjust the plan, not just report on it</li>
                </ul>
              </div>
              <div className="card" data-reveal="" style={{ background: "var(--ink)", color: "#fff" }}>
                <div className="tile" style={{ background: "rgba(255,255,255,.08)", color: "var(--amber)" }}>
                  <Icon name="layers" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 14px" }}>
                  Connected to the rest
                </h3>
                <div className="mini-links">
                  <Link href="/marketing">
                    <span>Marketing</span>
                    <Icon name="arrow-right" />
                  </Link>
                  <Link href="/content">
                    <span>Content</span>
                    <Icon name="arrow-right" />
                  </Link>
                  <Link href="/technology">
                    <span>Technology</span>
                    <Icon name="arrow-right" />
                  </Link>
                  <Link href="/automation">
                    <span>Automation</span>
                    <Icon name="arrow-right" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap" style={{ maxWidth: "1100px" }}>
            <span className="over" data-reveal="">
              Questions founders ask
            </span>
            <h2 className="h2" data-split="" style={{ margin: "20px 0 48px" }}>
              Straight answers.
            </h2>
            <div className="acc" data-reveal="">
              <div className="acc-col">
                <details>
                  <summary>
                    How long does the diagnostic take?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      About three weeks: two weeks of listening across your numbers, team and customers, then a week to
                      find and name the constraint.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    What do you need from us?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      Access to sales, marketing and finance numbers, a few hours with the founders, and time with the
                      people closest to customers. We can’t find the real problem from the outside.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    What if the answer isn’t marketing?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      Then we’ll tell you. Sometimes it’s the offer, the pricing, the sales process or operations. Truth
                      first.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    How is this different from a consulting report?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      A report describes the problem. We name one constraint, agree the first move with you, and stay to
                      run it with your team.
                    </p>
                  </div>
                </details>
              </div>
              <div className="acc-col">
                <details>
                  <summary>
                    Can you work alongside our existing team and agencies?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      Yes. Often the fastest win is getting the people you already have working on one plan, against one
                      set of numbers.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    What happens after the diagnostic?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      You get a 90-day roadmap with owners. You can run it yourselves, or we run it with you across
                      marketing, content, technology and automation.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    What does the diagnostic cost?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      It depends on the size and complexity of the business. We scope it with you after the discovery
                      call, so you know the full cost before we start.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    Do you work with early-stage startups?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      There’s no fixed revenue cutoff. What matters is real traction: paying customers and enough
                      history in the numbers for us to find the constraint.
                    </p>
                  </div>
                </details>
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
                rel="noopener"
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

import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import Link from "next/link";
import { Ring, Spark } from "@/components/brand";
import { Icon } from "@/components/icons";

import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";

export const metadata: Metadata = {
  title: {
    absolute: "Our Growth Consulting Process: Listen, Find, Fix, Fly | Fig Crew",
  },
  description:
    "A four-stage growth process with an exit test at every stage: diagnose the constraint, fix it in 90 days, then compound.",
  alternates: {
    canonical: "/approach/",
  },
  openGraph: {
    siteName: "The Fig Crew",
    images: OG_IMAGE,
    locale: "en_IN",
    type: "website",
    title: "Our Growth Consulting Process: Listen, Find, Fix, Fly | Fig Crew",
    description:
      "A four-stage growth process with an exit test at every stage: diagnose the constraint, fix it in 90 days, then compound.",
    url: "/approach/",
  },
};

export default function ApproachPage() {
  return (
    <>
      <main id="main">
        <section className="phero split">
          <div className="wrap" style={{ position: "relative" }}>
            <div>
              <span className="over" data-reveal="">
                Our approach
              </span>
              <h1 className="h1" data-split="">
                {"A growth consulting process with an "}
                <span className="pill">exit test</span>
                {" at every stage."}
              </h1>
              <p className="lead" data-reveal="">
                A clear arc from first conversation to compounding growth, with an exit test at every stage so you
                always know where you stand.
              </p>
              <div className="acts" data-reveal="">
                <Link className="btn " href="/contact" data-magnetic="">
                  <span>Book a discovery call</span>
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
                <video
                  data-auto=""
                  muted
                  loop
                  playsInline
                  preload="none"
                  poster="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=72"
                  aria-label="A team working through a plan around a table"
                >
                  <source src="https://assets.mixkit.co/videos/4547/4547-720.mp4" type="video/mp4" />
                </video>
                <span className="tag">
                  <Spark />
                  Listen · Find · Fix · Fly
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="sec tight" style={{ paddingTop: "0" }}>
          <div className="wrap">
            <div className="arc" id="arc">
              <div className="line">
                <i />
              </div>
              <div className="arow">
                <div className="dot">
                  <Icon name="ear" />
                </div>
                <div data-reveal="">
                  <span className="wk">Weeks 1–2</span>
                  <h2 className="h2">Listen.</h2>
                </div>
                <div className="det" data-reveal="">
                  <p>We hear it all, numbers, people and customers, before we say a word.</p>
                  <ul>
                    <li>Founder interviews</li>
                    <li>Data & funnel audit</li>
                    <li>Customer calls</li>
                    <li>Team sessions</li>
                  </ul>
                </div>
              </div>
              <div className="arow">
                <div className="dot">
                  <Icon name="scan-search" />
                </div>
                <div data-reveal="">
                  <span className="wk">Week 3</span>
                  <h2 className="h2">Find.</h2>
                </div>
                <div className="det" data-reveal="">
                  <p>We pinpoint the one thing holding everything else back, and name it plainly.</p>
                  <ul>
                    <li>Constraint map</li>
                    <li>The one move</li>
                    <li>Priorities, ranked</li>
                  </ul>
                </div>
              </div>
              <div className="arow">
                <div className="dot">
                  <Icon name="wrench" />
                </div>
                <div data-reveal="">
                  <span className="wk">Weeks 4–10</span>
                  <h2 className="h2">Fix.</h2>
                </div>
                <div className="det" data-reveal="">
                  <p>We build the plan and run it with your team, side by side. Small moves, shipped weekly.</p>
                  <ul>
                    <li>90-day roadmap</li>
                    <li>An owner per move</li>
                    <li>Weekly shipping</li>
                    <li>Fortnightly reviews</li>
                  </ul>
                </div>
              </div>
              <div className="arow">
                <div className="dot">
                  <Icon name="rocket" />
                </div>
                <div data-reveal="">
                  <span className="wk">Ongoing</span>
                  <h2 className="h2">Fly.</h2>
                </div>
                <div className="det" data-reveal="">
                  <p>Momentum you can measure, and keep. We compound what works and cut what doesn’t.</p>
                  <ul>
                    <li>Live dashboards</li>
                    <li>Monthly growth review</li>
                    <li>Scale what works</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="sec dark deco" data-nav="dark">
          <span className="ring" style={{ right: "-12vw", top: "-12vw", width: "28vw" }} data-ring="cw">
            <Ring stroke="rgba(255,255,255,.07)" width={20} />
          </span>
          <div className="wrap">
            <div className="head">
              <div>
                <span className="over" data-reveal="">
                  How progress is judged
                </span>
                <h2 className="h2" data-split="">
                  Four stages. Each with an exit test.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                We don’t move to the next stage on gut feel. Each one ends when a clear test is met, so you always know
                where you stand and what comes next.
              </p>
            </div>
            <div className="stairs" id="stairs">
              <div className="stair">
                <b>Clarity</b>
                <span>Founders agree on the one problem to solve first.</span>
                <small>
                  <b>Exit test</b>One constraint, written down
                </small>
              </div>
              <div className="stair">
                <b>Focus</b>
                <span>Each priority has an owner and a number to move.</span>
                <small>
                  <b>Exit test</b>Three priorities, three owners
                </small>
              </div>
              <div className="stair">
                <b>Momentum</b>
                <span>Four straight weeks of shipped, measured moves.</span>
                <small>
                  <b>Exit test</b>Shipping every week
                </small>
              </div>
              <div className="stair">
                <b>Growth</b>
                <span>A full quarter of the right numbers trending up.</span>
                <small>
                  <b>Exit test</b>The scorecard moves
                </small>
              </div>
            </div>
          </div>
        </section>
        <section className="sec deco">
          <span className="spark" style={{ right: "7%", top: "9%", width: "91px" }} data-pop="">
            <Spark />
          </span>
          <span className="spark" style={{ color: "#E0281A", right: "14%", top: "20%", width: "30px" }} data-pop="">
            <Spark />
          </span>
          <div className="wrap">
            <div className="head">
              <div>
                <span className="over" data-reveal="">
                  What working with us looks like
                </span>
                <h2 className="h2" data-split="">
                  The rhythm of an engagement.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                No mystery retainers. This is the cadence you can expect from the first week, and what you’ll have in
                hand at each point.
              </p>
            </div>
            <div className="grid g3 cad">
              <div className="card" data-reveal="">
                <span className="when">Every week</span>
                <h3>Something ships</h3>
                <p>
                  A working session on what went live, what’s blocked and what goes next. Progress you can see, not a
                  status update.
                </p>
              </div>
              <div className="card" data-reveal="">
                <span className="when">Every fortnight</span>
                <h3>Numbers review</h3>
                <p>We look at the scorecard together and change course early if a move isn’t working.</p>
              </div>
              <div className="card" data-reveal="">
                <span className="when">Every month</span>
                <h3>Leadership read-out</h3>
                <p>One page for the founders: what we spent, what it returned, and the call we need from you.</p>
              </div>
              <div className="card" data-reveal="">
                <span className="when">Every move</span>
                <h3>One named owner</h3>
                <p>Each priority has a single person accountable for it, on your side or ours. No shared blame.</p>
              </div>
              <div className="card" data-reveal="">
                <span className="when">All the time</span>
                <h3>One live dashboard</h3>
                <p>Spend, pipeline and revenue in one place everyone trusts, updated automatically.</p>
              </div>
              <div className="card" data-reveal="">
                <span className="when">From day one</span>
                <h3>You own everything</h3>
                <p>
                  Accounts, data, code, content and documents sit in your name. If we part ways, nothing walks out with
                  us.
                </p>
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
              {"Ready to find your "}
              <span className="pill">one move?</span>
            </h2>
            <p className="lead" data-reveal="">
              The first step is a conversation. We listen before we say a word.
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
      <JsonLd data={breadcrumbs([{ name: "Approach", path: "/approach/" }])} />
    </>
  );
}

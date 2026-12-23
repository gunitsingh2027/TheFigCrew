import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import Link from "next/link";
import { Bloom, Ring, Spark } from "@/components/brand";
import { Icon } from "@/components/icons";

import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";

export const metadata: Metadata = {
  title: {
    absolute: "Growth Consulting & Marketing Services for Founders | Fig Crew",
  },
  description:
    "Five disciplines, one plan: growth strategy, performance marketing, content, web & e-commerce, and AI automation. Start with a growth diagnostic.",
  alternates: {
    canonical: "/services/",
  },
  openGraph: {
    siteName: "The Fig Crew",
    images: OG_IMAGE,
    locale: "en_IN",
    type: "website",
    title: "Growth Consulting & Marketing Services for Founders | Fig Crew",
    description:
      "Five disciplines, one plan: growth strategy, performance marketing, content, web & e-commerce, and AI automation. Start with a growth diagnostic.",
    url: "/services/",
  },
};

export default function ServicesPage() {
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
                Services
              </span>
              <h1 className="h1" data-split="">
                {"Growth consulting services, built as "}
                <span className="pill">one plan.</span>
              </h1>
              <p className="lead" data-reveal="">
                We don’t sell hours or packages. We find the constraint, then bring the right mix of strategy,
                marketing, content, technology and automation to fix it.
              </p>
              <div className="acts" data-reveal="">
                <Link className="btn " href="/contact" data-magnetic="">
                  <span>Book a discovery call</span>
                  <span className="ar">
                    <Icon name="arrow-right" />
                  </span>
                </Link>
                <Link className="btn ghost" href="/approach" data-magnetic="">
                  <span>How we work</span>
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
            <div className="pillar">
              <div className="pv c0" data-img="" data-cursor="Strategy">
                <Bloom
                  className="pb"
                  petal="x"
                  fills={["#fff", "rgba(255,255,255,.18)", "rgba(255,255,255,.18)", "rgba(255,255,255,.18)"]}
                />
                <span className="lbl">01 · Strategy</span>
              </div>
              <div>
                <span className="over" data-reveal="">
                  Strategy
                </span>
                <h2 className="h2" data-split="">
                  Find the real reason growth stalled.
                </h2>
                <p className="lead" data-reveal="">
                  Diagnosis before advice. We spend two weeks inside your numbers, team and customers, then name the one
                  constraint holding the rest back, and build the plan around it.
                </p>
                <ul data-reveal="">
                  <li>Growth diagnostic</li>
                  <li>Positioning & offer</li>
                  <li>Pricing & packaging</li>
                  <li>Go-to-market strategy</li>
                  <li>90-day roadmap</li>
                  <li>Fortnightly growth reviews</li>
                </ul>
                <div data-reveal="">
                  <Link className="btn ghost" href="/strategy" data-magnetic="">
                    <span>Explore strategy</span>
                    <span className="ar">
                      <Icon name="arrow-right" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="pillar">
              <div className="pv c1" data-img="" data-cursor="Marketing">
                <Bloom className="pb" petal="x" fills={["#DEDAD2", "grad", "#DEDAD2", "#DEDAD2"]} />
                <span className="lbl">02 · Marketing</span>
              </div>
              <div>
                <span className="over" data-reveal="">
                  Marketing
                </span>
                <h2 className="h2" data-split="">
                  Channels that pay their way.
                </h2>
                <p className="lead" data-reveal="">
                  Marketing should be a revenue engine, not a support function. Every channel we run is tied to pipeline
                  and revenue, so you can see what’s working and stop paying for what isn’t.
                </p>
                <ul data-reveal="">
                  <li>Performance marketing</li>
                  <li>Google Ads (PPC)</li>
                  <li>SEO · AEO · GEO</li>
                  <li>Local SEO & Google Business Profile</li>
                  <li>Influencer & UGC</li>
                  <li>Attribution & reporting</li>
                </ul>
                <div data-reveal="">
                  <Link className="btn ghost" href="/marketing" data-magnetic="">
                    <span>Explore marketing</span>
                    <span className="ar">
                      <Icon name="arrow-right" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="pillar">
              <div className="pv c3" data-img="" data-cursor="Content">
                <Bloom className="pb" petal="x" fills={["#DEDAD2", "grad", "#DEDAD2", "#DEDAD2"]} />
                <span className="lbl">03 · Content</span>
              </div>
              <div>
                <span className="over" data-reveal="">
                  Content
                </span>
                <h2 className="h2" data-split="">
                  Content with a job to do.
                </h2>
                <p className="lead" data-reveal="">
                  Words, reels and videos built around what your buyers need to hear before they say yes. One message,
                  produced once and shaped for every place your buyers are.
                </p>
                <ul data-reveal="">
                  <li>Content strategy</li>
                  <li>Copywriting & long-form</li>
                  <li>Social content & carousels</li>
                  <li>Reels & short-form video</li>
                  <li>UGC & creator content</li>
                  <li>Video production</li>
                </ul>
                <div data-reveal="">
                  <Link className="btn ghost" href="/content" data-magnetic="">
                    <span>Explore content</span>
                    <span className="ar">
                      <Icon name="arrow-right" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="pillar">
              <div className="pv c0" data-img="" data-cursor="Technology">
                <Bloom
                  className="pb"
                  petal="x"
                  fills={["rgba(255,255,255,.18)", "rgba(255,255,255,.18)", "#fff", "rgba(255,255,255,.18)"]}
                />
                <span className="lbl">04 · Technology</span>
              </div>
              <div>
                <span className="over" data-reveal="">
                  Technology
                </span>
                <h2 className="h2" data-split="">
                  Websites, stores and apps that sell.
                </h2>
                <p className="lead" data-reveal="">
                  Your site is your hardest-working salesperson, or your most expensive brochure. We design and build
                  digital products around one job: turning interest into customers.
                </p>
                <ul data-reveal="">
                  <li>Web design</li>
                  <li>Web development</li>
                  <li>Landing pages & CRO</li>
                  <li>E-commerce</li>
                  <li>Mobile apps</li>
                  <li>Maintenance, hosting & security</li>
                </ul>
                <div data-reveal="">
                  <Link className="btn ghost" href="/technology" data-magnetic="">
                    <span>Explore technology</span>
                    <span className="ar">
                      <Icon name="arrow-right" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="pillar">
              <div className="pv c1" data-img="" data-cursor="Automation">
                <Bloom className="pb" petal="x" fills={["#DEDAD2", "#DEDAD2", "#DEDAD2", "grad"]} />
                <span className="lbl">05 · Automation</span>
              </div>
              <div>
                <span className="over" data-reveal="">
                  Automation
                </span>
                <h2 className="h2" data-split="">
                  Take the manual work out of growth.
                </h2>
                <p className="lead" data-reveal="">
                  When growth runs on spreadsheets and memory, it stops scaling. We connect your tools and automate the
                  busy middle, so your team spends its time on work that grows.
                </p>
                <ul data-reveal="">
                  <li>CRM setup & pipelines</li>
                  <li>Lead routing & follow-ups</li>
                  <li>WhatsApp & email automation</li>
                  <li>AI workflows & agents</li>
                  <li>Live dashboards</li>
                  <li>Integrations & APIs</li>
                </ul>
                <div data-reveal="">
                  <Link className="btn ghost" href="/automation" data-magnetic="">
                    <span>Explore automation</span>
                    <span className="ar">
                      <Icon name="arrow-right" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="sec dark deco" data-nav="dark">
          <span className="ring" style={{ left: "-12vw", bottom: "-14vw", width: "30vw" }} data-ring="ccw">
            <Ring stroke="rgba(255,255,255,.07)" width={22} />
          </span>
          <div className="wrap">
            <div className="head">
              <div>
                <span className="over" data-reveal="">
                  What we sell, and what we don’t
                </span>
                <h2 className="h2" data-split="">
                  Outcomes, not hours.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                Execution matters. But every task we take on connects to your bigger problem and the result you’re
                after.
              </p>
            </div>
            <div className="grid g2">
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="check" />
                </div>
                <h3 className="h3" style={{ margin: "28px 0 16px" }}>
                  What we sell
                </h3>
                <p className="body">
                  Expertise, problem-solving and outcomes. A clear read on what’s holding you back, and the strategy,
                  marketing, content, technology and automation to fix it.
                </p>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="x" />
                </div>
                <h3 className="h3" style={{ margin: "28px 0 16px" }}>
                  What we don’t sell
                </h3>
                <p className="body">
                  Hours by the bucket, isolated one-off tasks, or the lowest price in town. If that’s what you need,
                  we’ll happily point you elsewhere.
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
      <JsonLd data={breadcrumbs([{ name: "Services", path: "/services/" }])} />
    </>
  );
}

import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import Link from "next/link";
import { Bloom, Ring, Spark } from "@/components/brand";
import { Icon } from "@/components/icons";

import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs, people } from "@/lib/schema";

export const metadata: Metadata = {
  title: {
    absolute: "The Team: Mohit Handa, Gaurav Bhatt & Gunit Singh | The Fig Crew",
  },
  description:
    "Meet the three founders who do the work at The Fig Crew: Mohit Handa, Gaurav Bhatt and Gunit Singh. Backgrounds, results and how to reach them.",
  alternates: {
    canonical: "/team/",
  },
  openGraph: {
    siteName: "The Fig Crew",
    images: OG_IMAGE,
    locale: "en_IN",
    type: "website",
    title: "The Team: Mohit Handa, Gaurav Bhatt & Gunit Singh | The Fig Crew",
    description:
      "Meet the three founders who do the work at The Fig Crew: Mohit Handa, Gaurav Bhatt and Gunit Singh. Backgrounds, results and how to reach them.",
    url: "/team/",
  },
};

export default function TeamPage() {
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
                The crew
              </span>
              <h1 className="h1" data-split="">
                {"Three founders in the room. "}
                <span className="pill">Every time.</span>
              </h1>
              <p className="lead" data-reveal="">
                No pitch team that disappears after the contract. The people you meet are the people who do the work.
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
          </div>
        </section>
        <section className="sec tight" style={{ paddingTop: "0" }}>
          <div className="wrap">
            <div className="team">
              <article className="member" data-reveal="" data-tilt="">
                <div className="ph">
                  <img
                    width="800"
                    height="1066"
                    decoding="async"
                    src="/assets/mohit-handa.jpg"
                    alt="Mohit Handa, co-founder of The Fig Crew"
                    loading="lazy"
                  />
                </div>
                <div className="in">
                  <h3>Mohit Handa</h3>
                  <span className="rl">Co-founder</span>
                  <p>
                    13+ years turning marketing from a cost centre into revenue: hotel operations with IHG and Radisson,
                    marketing leadership at a global EOR and payroll platform, and SEO work that moved clients from page
                    sixteen to page one with 2x–5x growth. Mohit leads The Fig Crew’s business growth, strategy and
                    marketing: the plans, the content and the systems that make them stick. A food connoisseur at heart,
                    he chases the best meal in every city he visits and is always planning the next trip.
                  </p>
                  <a className="link ln" href="https://www.linkedin.com/in/mohit-handa/">
                    <Icon name="linkedin" />
                    LinkedIn
                  </a>
                </div>
              </article>
              <article className="member" data-reveal="" data-tilt="">
                <div className="ph">
                  <img
                    width="800"
                    height="1001"
                    decoding="async"
                    src="/assets/gaurav-bhatt.jpg"
                    alt="Gaurav Bhatt, co-founder of The Fig Crew"
                    loading="lazy"
                  />
                </div>
                <div className="in">
                  <h3>Gaurav Bhatt</h3>
                  <span className="rl">Co-founder</span>
                  <p>
                    Eleven years turning founder-dependent businesses into systems that run without them: a restaurant
                    and QSR in Dehradun, a subscription meal business that reached 1,000 customers in six months, and a
                    D2C literature platform he took to ₹25 lakh in four months. Gaurav builds The Fig Crew’s operating
                    side: process, pipelines, dashboards. He is a restaurateur first, drives whenever he gets the
                    chance, and takes any excuse to head for the hills.
                  </p>
                  <a className="link ln" href="https://www.linkedin.com/in/gaurav-bhatt-business-growth-partner/">
                    <Icon name="linkedin" />
                    LinkedIn
                  </a>
                </div>
              </article>
              <article className="member" data-reveal="" data-tilt="">
                <div className="ph">
                  <img
                    width="544"
                    height="680"
                    decoding="async"
                    src="/assets/gunit-singh.jpg"
                    alt="Gunit Singh, co-founder of The Fig Crew"
                    loading="lazy"
                  />
                </div>
                <div className="in">
                  <h3>Gunit Singh</h3>
                  <span className="rl">Co-founder</span>
                  <p>
                    Seven years of turning ideas into revenue: a computer science graduate who moved from data into a
                    Founder’s Office, ran strategy and operations for a consulting group, and co-founded a meal
                    subscription business that reached 1,000 customers in six months. Gunit leads The Fig Crew’s
                    strategy and GTM side: positioning, growth plans and the tech that ties them together. A proud
                    misfit, he spends his spare hours dreaming up modifications for cars he doesn’t own yet.
                  </p>
                  <a className="link ln" href="https://www.linkedin.com/company/thefigcrew/">
                    <Icon name="linkedin" />
                    LinkedIn
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="sec dark deco" data-nav="dark">
          <span className="ring" style={{ right: "-12vw", bottom: "-12vw", width: "28vw" }} data-ring="cw">
            <Ring stroke="rgba(255,255,255,.07)" width={20} />
          </span>
          <div className="wrap">
            <div className="head">
              <div>
                <span className="over" data-reveal="">
                  How the crew works
                </span>
                <h2 className="h2" data-split="">
                  We, not I.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                We’re a crew. We sit beside you, not above you.
              </p>
            </div>
            <div className="grid g3">
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="users" />
                </div>
                <h3 className="h4" style={{ margin: "28px 0 10px" }}>
                  Senior, hands-on
                </h3>
                <p className="body">
                  Founders and senior operators do the work. No hand-offs to juniors after the first meeting.
                </p>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="layers" />
                </div>
                <h3 className="h4" style={{ margin: "28px 0 10px" }}>
                  Whole-business view
                </h3>
                <p className="body">
                  Strategy, marketing, content, technology and operations in one room, looking at the same numbers.
                </p>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="flag" />
                </div>
                <h3 className="h4" style={{ margin: "28px 0 10px" }}>
                  Owners, not advisors
                </h3>
                <p className="body">An owner for every move, and shared wins measured in growth, not decks.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="wrap">
            <div className="nl dark" data-reveal="">
              <Bloom className="crop" petal="x" />
              <div>
                <span className="over">Join the crew</span>
                <h2 className="h2" style={{ margin: "18px 0 16px", maxWidth: "16ch" }}>
                  Good at finding the one move?
                </h2>
                <p className="lead">We’re always glad to meet sharp strategists, marketers, builders and operators.</p>
              </div>
              <div>
                <button type="button" className="btn " data-magnetic="" data-open="careers-modal">
                  <span>Apply to join</span>
                  <span className="ar">
                    <Icon name="mail" />
                  </span>
                </button>
                <p style={{ marginTop: "12px", color: "rgba(255,255,255,.55)", fontSize: "15px" }}>
                  hello@thefigcrew.com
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
      <div className="nl-modal" id="careers-modal" hidden>
        <div className="nl-box">
          <button type="button" className="nl-close" aria-label="Close" data-close="">
            <Icon name="x" />
          </button>
          <form className="nl-form" id="careers-form" noValidate>
            <h3>Join the crew</h3>
            <p>Tell us a bit about you — we’ll reach out if a role fits.</p>
            <div className="field">
              <label htmlFor="c-name">Full name</label>
              <input id="c-name" name="name" autoComplete="name" required />
              <span className="err" />
            </div>
            <div className="field">
              <label htmlFor="c-email">Email</label>
              <input id="c-email" name="email" type="email" autoComplete="email" required />
              <span className="err" />
            </div>
            <div className="field">
              <label htmlFor="c-role">Role you’re interested in</label>
              <select id="c-role" name="role">
                <option value="">Select</option>
                <option>Strategy</option>
                <option>Marketing</option>
                <option>Content</option>
                <option>Technology</option>
                <option>Automation & AI</option>
                <option>Operations</option>
                <option>Something else</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="c-location">Location</label>
              <input id="c-location" name="location" autoComplete="address-level2" placeholder="City" required />
              <span className="err" />
            </div>
            <div className="field">
              <label htmlFor="c-cv">
                {"CV "}
                <span className="muted">(PDF or DOC)</span>
              </label>
              <input id="c-cv" name="cv" type="file" accept=".pdf,.doc,.docx" required />
              <span className="err" />
            </div>
            <div className="consents">
              <label className="consent">
                <input type="checkbox" name="consent_future" value="yes" required />
                <span>You can keep my details on file and contact me if a role that fits comes up.</span>
              </label>
              <label className="consent">
                <input type="checkbox" name="consent_marketing" value="yes" />
                <span>
                  {
                    "I’d like to receive occasional emails from The Fig Crew — growth tips, Founder Notes, and updates. You can unsubscribe any time. See our "
                  }
                  <Link href="/policies#privacy" target="_blank" rel="noopener noreferrer">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
            </div>
            <button type="submit" className="btn">
              <span>Send application</span>
              <span className="ar">
                <Icon name="arrow-right" />
              </span>
            </button>
          </form>
          <div className="nl-done">
            <h3>Got it, thank you</h3>
            <p>We’ve got your details — we’ll be in touch if there’s a fit.</p>
          </div>
          <p className="nl-fallback">
            {"Couldn’t send that automatically. "}
            <a href="#" id="careers-mailto">
              Tap here to email us your application
            </a>
            {" instead — please attach your CV to that email."}
          </p>
        </div>
      </div>
      <JsonLd data={breadcrumbs([{ name: "Team", path: "/team/" }])} />
      {people.map((p) => (
        <JsonLd key={p.name} data={p} />
      ))}
    </>
  );
}

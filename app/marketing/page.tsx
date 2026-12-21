import type { Metadata } from "next";
import Link from "next/link";
import { Ring, Spark } from "@/components/brand";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Marketing that earns its keep · The Fig Crew",
  description:
    "Every channel we run is tied to pipeline and revenue. You’ll see what’s working, and stop paying for what isn’t.",
  openGraph: {
    title: "Marketing that earns its keep · The Fig Crew",
    description:
      "Every channel we run is tied to pipeline and revenue. You’ll see what’s working, and stop paying for what isn’t.",
  },
};

export default function MarketingPage() {
  return (
    <>
      <main id="main">
        <section className="phero split">
          <div className="wrap" style={{ position: "relative" }}>
            <div>
              <span className="over" data-reveal="">
                Marketing
              </span>
              <h1 className="h1" data-split="">
                {"Marketing that "}
                <span className="pill">earns</span>
                {" its keep."}
              </h1>
              <p className="lead" data-reveal="">
                Every channel we run is tied to pipeline and revenue. You’ll see what’s working, and stop paying for
                what isn’t.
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
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=72"
                  alt="Marketing analytics dashboard on a laptop screen"
                  loading="eager"
                  decoding="async"
                />
                <span className="tag">
                  <Spark />
                  Measured in revenue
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
                <p className="q">Our ad spend keeps rising. Revenue doesn’t.</p>
              </div>
              <div className="sign" data-reveal="">
                <div className="tile">
                  <Icon name="triangle-alert" />
                </div>
                <p className="q">Every agency report says we’re winning.</p>
              </div>
              <div className="sign" data-reveal="">
                <div className="tile">
                  <Icon name="triangle-alert" />
                </div>
                <p className="q">We show up on Google, but not in AI answers.</p>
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
                  Six levers. One revenue number.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                We pick the levers that fit your buyer, and run them against pipeline and revenue, never clicks or
                followers alone.
              </p>
            </div>
            <div className="caps">
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="trending-up" />
                </div>
                <h3 className="h4">Performance marketing</h3>
                <p>Meta, Google Ads (PPC) and LinkedIn campaigns, run against cost per customer, not cost per click.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="search" />
                </div>
                <h3 className="h4">SEO, AEO & GEO</h3>
                <p>
                  Rank on Google and get cited in AI answers from ChatGPT, Gemini and Perplexity, built on what your
                  buyers actually ask.
                </p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="map-pin" />
                </div>
                <h3 className="h4">Local SEO & Google Business Profile</h3>
                <p>Show up when nearby buyers search, with listings and reviews that convert.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="users" />
                </div>
                <h3 className="h4">Influencer & UGC</h3>
                <p>Creators and real customers who sell for you, sourced, briefed and measured on results.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="message-square" />
                </div>
                <h3 className="h4">Social media management</h3>
                <p>A clear point of view, posted consistently where your buyers are, with replies handled.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="chart-no-axes-combined" />
                </div>
                <h3 className="h4">Attribution & reporting</h3>
                <p>One dashboard connecting every rupee of spend to leads, customers and revenue.</p>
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
                  A marketing engine you can read at a glance.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                Every month you see what we spent, what it brought in, and what we’ll change next. No vanity charts.
              </p>
            </div>
            <div className="gets">
              <div className="get" data-reveal="">
                <h4>A channel plan</h4>
                <p>Where to spend, where to stop, and why.</p>
              </div>
              <div className="get" data-reveal="">
                <h4>Campaigns that ship</h4>
                <p>Built, launched and tuned every week.</p>
              </div>
              <div className="get" data-reveal="">
                <h4>One source of truth</h4>
                <p>Spend, pipeline and revenue on one dashboard.</p>
              </div>
              <div className="get" data-reveal="">
                <h4>Monthly reviews</h4>
                <p>What worked, what didn’t, what’s next.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec white">
          <div className="wrap">
            <div className="head">
              <div>
                <span className="over" data-reveal="">
                  Where the budget goes
                </span>
                <h2 className="h2" data-split="">
                  Five channels. One revenue number.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                Every channel we run reports to the same number: pipeline and revenue. Here’s where most engagements
                start.
              </p>
            </div>
            <div className="grid g3">
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="trending-up" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Performance marketing
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Campaigns run against cost per customer</li>
                  <li>Budget moved to what’s actually working</li>
                  <li>Creative refreshed before it fatigues</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="search" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  SEO, AEO & GEO
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Pages built around what buyers actually ask</li>
                  <li>Citations in AI answers, not just blue links</li>
                  <li>Technical fixes that stop the leaks</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="map-pin" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Local SEO & Google Business Profile
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Listings and reviews that convert nearby search</li>
                  <li>A local page for every location that matters</li>
                  <li>Review requests that actually go out</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="message-square" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Social media management
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>A point of view, posted on a cadence you can keep</li>
                  <li>Replies and DMs handled the same day</li>
                  <li>Organic and paid working off one plan</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="users" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Influencer & UGC
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Creators briefed and measured on sales, not reach</li>
                  <li>Real customer content sourced for ads</li>
                  <li>Renewals based on what sold, not followers</li>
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
                  <Link href="/strategy">
                    <span>Growth Strategy</span>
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
                    Do you replace our current agency?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      Sometimes. Often we start by connecting what you already have, then take over the channels that
                      need it.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    Which channels do you run?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      Meta, Google Ads, LinkedIn, SEO, local SEO, influencer and UGC programmes, and social. We pick by
                      your buyer, not by what we like.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    What are AEO and GEO, and do we need them?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      Answer Engine Optimisation and Generative Engine Optimisation help your business get named in AI
                      answers from tools like ChatGPT, Gemini and Perplexity. As more buyers ask AI before they search,
                      it’s worth building in alongside SEO.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    How soon will we see results?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      Quick wins often show within weeks. Compounding growth takes a quarter or two. We won’t promise
                      overnight.
                    </p>
                  </div>
                </details>
              </div>
              <div className="acc-col">
                <details>
                  <summary>
                    Who owns the ad accounts and data?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      You do. We work inside your accounts, so the history, audiences and data stay with your business.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    Is there a minimum ad budget?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      There’s no fixed minimum. If a budget is too small to learn from, we’ll say so, and suggest where
                      else the money would work harder.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    How do you work with influencers?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      We find creators who fit your buyer, brief them clearly and track what each one brings in, so you
                      renew the ones that sell.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    How do you report?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      One live dashboard and a monthly review: spend, leads, customers and revenue by channel, plus what
                      we’re changing next.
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

import type { Metadata } from "next";
import Link from "next/link";
import { Ring, Spark } from "@/components/brand";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Content that does the selling · The Fig Crew",
  description:
    "Words, reels and videos built around what your buyers need to hear before they say yes. Made to move the numbers, not just fill a calendar.",
  openGraph: {
    title: "Content that does the selling · The Fig Crew",
    description:
      "Words, reels and videos built around what your buyers need to hear before they say yes. Made to move the numbers, not just fill a calendar.",
  },
};

export default function ContentPage() {
  return (
    <>
      <main id="main">
        <section className="phero split">
          <div className="wrap" style={{ position: "relative" }}>
            <div>
              <span className="over" data-reveal="">
                Content production
              </span>
              <h1 className="h1" data-split="">
                {"Content that does the "}
                <span className="pill">selling.</span>
              </h1>
              <p className="lead" data-reveal="">
                Words, reels and videos built around what your buyers need to hear before they say yes. Made to move the
                numbers, not just fill a calendar.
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
                  src="https://images.unsplash.com/photo-1757845524683-611470b2d7ce?auto=format&fit=crop&w=1400&q=72"
                  alt="A filmmaker’s desk with cameras, lenses and editing monitors"
                  loading="eager"
                  decoding="async"
                />
                <span className="tag">
                  <Spark />
                  Made to sell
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
                <p className="q">We post every day. Nothing comes of it.</p>
              </div>
              <div className="sign" data-reveal="">
                <div className="tile">
                  <Icon name="triangle-alert" />
                </div>
                <p className="q">Our content looks nice, but sales never uses it.</p>
              </div>
              <div className="sign" data-reveal="">
                <div className="tile">
                  <Icon name="triangle-alert" />
                </div>
                <p className="q">We can’t keep up with what social needs.</p>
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
                  From one idea to every format.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                One message, produced once and shaped for every place your buyers are: the page, the feed, the inbox and
                the screen.
              </p>
            </div>
            <div className="caps">
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="calendar-range" />
                </div>
                <h3 className="h4">Content strategy & calendar</h3>
                <p>What to say, to whom, where and when, tied to your sales cycle and campaigns.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="pen-line" />
                </div>
                <h3 className="h4">Copywriting & long-form</h3>
                <p>Website copy, blogs, newsletters and sales material written in your buyer’s words.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="layout-grid" />
                </div>
                <h3 className="h4">Social content & carousels</h3>
                <p>Posts and carousels designed to stop the scroll and start conversations.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="clapperboard" />
                </div>
                <h3 className="h4">Reels & short-form video</h3>
                <p>Scripted, shot and edited for Instagram, YouTube Shorts and LinkedIn.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="users" />
                </div>
                <h3 className="h4">UGC & creator content</h3>
                <p>Real customer and creator videos, briefed for ads and organic use.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="video" />
                </div>
                <h3 className="h4">Video production</h3>
                <p>Brand films, product demos, founder videos and ad creatives, from script to final cut.</p>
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
                  Content with a job to do.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                Every piece we make has a place in the funnel and a number it’s meant to move.
              </p>
            </div>
            <div className="gets">
              <div className="get" data-reveal="">
                <h4>A content system</h4>
                <p>Themes, formats and a calendar you can run.</p>
              </div>
              <div className="get" data-reveal="">
                <h4>A steady pipeline</h4>
                <p>Produced in batches, approved every week.</p>
              </div>
              <div className="get" data-reveal="">
                <h4>Assets that sell</h4>
                <p>Creatives ready for ads, sales and social.</p>
              </div>
              <div className="get" data-reveal="">
                <h4>Performance read-outs</h4>
                <p>What landed, and what to make more of.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec white">
          <div className="wrap">
            <div className="head">
              <div>
                <span className="over" data-reveal="">
                  One message, every format
                </span>
                <h2 className="h2" data-split="">
                  From one idea to everywhere it needs to live.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                One message, produced once, then shaped for every place your buyers actually look.
              </p>
            </div>
            <div className="grid g3">
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="pen-line" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Copywriting & long-form
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Website and landing page copy that sells</li>
                  <li>Blogs and newsletters in your buyer’s words</li>
                  <li>Sales one-pagers and case studies</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="layout-grid" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Social content & carousels
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Posts and carousels designed to stop the scroll</li>
                  <li>A calendar your team can actually keep</li>
                  <li>Captions written to start conversations</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="clapperboard" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Reels & short-form video
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Scripted, shot and edited for Reels and Shorts</li>
                  <li>Hooks built to survive the first two seconds</li>
                  <li>One shoot repurposed into a week of posts</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="users" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  UGC & creator content
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Real customer and creator videos, briefed for ads</li>
                  <li>Usage rights agreed before anything is shot</li>
                  <li>Variations tested to find what converts</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="video" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Video production
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Brand films and founder videos, script to final cut</li>
                  <li>Product demos buyers actually finish watching</li>
                  <li>Ad creatives built for testing, not just polish</li>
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
                  <Link href="/marketing">
                    <span>Marketing</span>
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
                    Do you handle shoots end to end?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      Yes. We plan, script, shoot and edit. Locations, crew and talent are agreed in the scope before
                      anything is booked.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    How much content will we get each month?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      It depends on your goals and channels. We agree the volume and formats up front, so there are no
                      surprises.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    Can founders appear without losing hours to it?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      Yes. We batch-record in short sessions and turn one conversation into weeks of posts, clips and
                      articles.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    Will you follow our brand guidelines?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      Always. If you don’t have guidelines yet, we’ll set up simple templates so everything looks like
                      it came from one place.
                    </p>
                  </div>
                </details>
              </div>
              <div className="acc-col">
                <details>
                  <summary>
                    Who owns the content?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      You do: final files and raw footage. For creator and UGC content, we agree usage rights with each
                      creator before we shoot.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    How do you measure content?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>By what it does: saves, shares, replies, clicks, leads and assisted sales, not just views.</p>
                  </div>
                </details>
                <details>
                  <summary>
                    Can you make content for ads as well as organic?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>Yes. We produce variations for testing, so the ads team can find winners faster.</p>
                  </div>
                </details>
                <details>
                  <summary>
                    Do you write long-form and SEO content?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      Yes. Long-form is planned with the SEO, AEO and GEO work, so it ranks and gets cited, not just
                      published.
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

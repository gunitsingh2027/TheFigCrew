import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import Link from "next/link";
import { Ring, Spark } from "@/components/brand";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "The hidden cost of five agencies · Founder Notes · The Fig Crew",
  description:
    "Every agency reports a win, yet the business isn’t growing. The hidden cost of running ads, SEO, social, web and CRM through five vendors.",
  openGraph: {
    siteName: "The Fig Crew",
    images: OG_IMAGE,
    locale: "en_IN",
    type: "website",
    title: "The hidden cost of five agencies · Founder Notes · The Fig Crew",
    description:
      "Every agency reports a win, yet the business isn’t growing. The hidden cost of running ads, SEO, social, web and CRM through five vendors.",
  },
};

export default function NoteHiddenCostOfFiveAgencies() {
  return (
    <>
      <main id="main">
        <section className="art-head">
          <span className="ring" style={{ right: "-10vw", top: "9vw", width: "24vw" }} data-ring="cw">
            <Ring width={26} />
          </span>
          <span className="spark" style={{ right: "20vw", top: "34%", width: "68px" }} data-pop="">
            <Spark />
          </span>
          <div className="wrap" style={{ position: "relative" }}>
            <Link className="back-link" href="/notes" data-reveal="">
              <Icon name="arrow-left" />
              All Founder Notes
            </Link>
            <div style={{ marginTop: "28px" }}>
              <span className="over" data-reveal="">
                Founder Notes · Marketing
              </span>
            </div>
            <h1 className="h1" data-split="">
              The hidden cost of five agencies
            </h1>
            <div className="art-meta" data-reveal="">
              <span>5 min read</span>
              <span>December 2026</span>
              <span>The Fig Crew</span>
            </div>
          </div>
        </section>
        <section>
          <div className="wrap">
            <article className="article" data-reveal="">
              <p className="lede">
                One agency for ads. Another for SEO. A freelancer for social. A developer for the website. Someone else
                for the CRM. Each sends a monthly report, and each report says things are going well. Yet the business
                isn’t growing.
              </p>
              <p>This isn’t because any of them are bad at their job. It’s because nobody’s job is the whole thing.</p>
              <h2>The gaps are where growth falls</h2>
              <p>
                Each vendor optimises for the number they’re measured on. The ads agency gets cheaper clicks. The SEO
                team gets more traffic. The social freelancer gets more followers. All of those can go up while revenue
                stays flat, because nobody owns the path from attention to revenue.
              </p>
              <ul>
                <li>The ads send people to a page the web developer built for a different audience.</li>
                <li>The leads go into a CRM the sales team doesn’t trust, so they keep their own list.</li>
                <li>The SEO content targets keywords the sales team has never heard a customer use.</li>
              </ul>
              <p>Every handover is a chance for something to slip. Five vendors means a lot of handovers.</p>
              <h2>The costs you don’t see on the invoice</h2>
              <p>The retainers are visible. The other costs aren’t:</p>
              <ul>
                <li>
                  <strong>Founder time.</strong>
                  {
                    " You become the integrator, the only person who sees the whole picture. That’s hours every week you’re not spending on the business."
                  }
                </li>
                <li>
                  <strong>Slow decisions.</strong>
                  {" Changing direction means briefing five teams and waiting for five plans."}
                </li>
                <li>
                  <strong>Conflicting advice.</strong>
                  {" Each vendor recommends more of what they sell."}
                </li>
                <li>
                  <strong>No single truth.</strong>
                  {" Five reports, five sets of numbers, no agreement on what’s working."}
                </li>
              </ul>
              <blockquote>When everyone owns a piece, nobody owns the outcome.</blockquote>
              <h2>What to do about it</h2>
              <p>
                You don’t necessarily need fewer vendors. You need one plan and one owner for the outcome. That might be
                someone in-house, or a partner who sits across all of it. Either way:
              </p>
              <ol>
                <li>Agree on one revenue-linked number that every vendor reports against.</li>
                <li>Put everyone on one shared dashboard, not five separate reports.</li>
                <li>Run one monthly review with all of them in the room, looking at the same numbers.</li>
                <li>Name one person who can make the call when priorities conflict.</li>
              </ol>
              <p>The first time you do this, it’s usually obvious within an hour where the real gaps are.</p>
              <div className="art-next">
                <span className="over">Read next</span>
                <h3 className="h3" style={{ margin: "14px 0 18px" }}>
                  <Link href="/note-website-that-sells">Your website looks great. Does it sell?</Link>
                </h3>
                <Link className="link" href="/note-website-that-sells">
                  {"Read the note "}
                  <Icon name="arrow-right" />
                </Link>
              </div>
            </article>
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

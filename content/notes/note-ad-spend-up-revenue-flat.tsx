import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import Link from "next/link";
import { Ring, Spark } from "@/components/brand";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Why ad spend went up and revenue didn’t · Founder Notes · The Fig Crew",
  description:
    "Ad spend up, revenue flat? The four places money leaks between the click and the customer, and how founders can plug each one. A Founder Note.",
  openGraph: {
    siteName: "The Fig Crew",
    images: OG_IMAGE,
    locale: "en_IN",
    type: "website",
    title: "Why ad spend went up and revenue didn’t · Founder Notes · The Fig Crew",
    description:
      "Ad spend up, revenue flat? The four places money leaks between the click and the customer, and how founders can plug each one. A Founder Note.",
  },
};

export default function NoteAdSpendUpRevenueFlat() {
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
              Why ad spend went up and revenue didn’t
            </h1>
            <div className="art-meta" data-reveal="">
              <span>8 min read</span>
              <span>December 2026</span>
              <span>The Fig Crew</span>
            </div>
          </div>
        </section>
        <section>
          <div className="wrap">
            <article className="article" data-reveal="">
              <p className="lede">
                You doubled the ad budget. Clicks went up. Leads went up, a bit. Revenue barely moved. It’s one of the
                most common stories we hear, and the cause is almost never the ads themselves.
              </p>
              <p>
                Ads are the start of a journey, not the whole of it. Between the click and the customer there are
                several steps, and each one can quietly leak money. When spend rises and revenue doesn’t, one of those
                steps is usually broken.
              </p>
              <h2>Leak 1: The landing page</h2>
              <p>
                The ad makes a promise. The page has a few seconds to keep it. If someone clicks an ad about one
                specific problem and lands on a generic homepage, most of them leave.
              </p>
              <ul>
                <li>Does the headline match the ad they clicked?</li>
                <li>Is there one clear next step, or five competing ones?</li>
                <li>Does it load fast on a mid-range phone, on mobile data?</li>
              </ul>
              <h2>Leak 2: The form</h2>
              <p>
                Every extra field costs you leads. Every unclear question costs you more. Ask only what you need to
                start the conversation. Everything else can come later.
              </p>
              <h2>Leak 3: The follow-up</h2>
              <p>
                This is the biggest leak we see. Leads arrive, then sit. In a spreadsheet, an inbox, a CRM nobody
                checks. By the time someone calls, the buyer has moved on or forgotten why they asked.
              </p>
              <blockquote>The fastest, most consistent follow-up usually wins. Not the biggest budget.</blockquote>
              <p>
                Measure the time from form fill to first real contact. If it’s measured in days, fix that before you
                spend another rupee on ads.
              </p>
              <h2>Leak 4: The measurement</h2>
              <p>
                If you can’t trace revenue back to the campaign that started it, you can’t tell good spend from bad. So
                the budget keeps flowing to whatever reports the most clicks, not whatever brings in the most customers.
              </p>
              <p>
                At minimum, you want one view that shows, for each channel: spend, leads, qualified leads, customers and
                revenue. It doesn’t need to be perfect. It needs to be trusted by the people making the decisions.
              </p>
              <h2>A simple audit you can run this week</h2>
              <ol>
                <li>
                  Click your own top three ads on your phone. Note how long the page takes and whether it delivers what
                  the ad promised.
                </li>
                <li>Fill in your own form. Time how long it takes for someone to get back to you.</li>
                <li>
                  Pick last month’s customers and trace each one back to where they first came from. Note how many you
                  can’t trace at all.
                </li>
              </ol>
              <p>
                Whatever is most broken on that list is where your next rupee should go. It’s rarely the ad account.
              </p>
              <div className="art-next">
                <span className="over">Read next</span>
                <h3 className="h3" style={{ margin: "14px 0 18px" }}>
                  <Link href="/note-hidden-cost-of-five-agencies">The hidden cost of five agencies</Link>
                </h3>
                <Link className="link" href="/note-hidden-cost-of-five-agencies">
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

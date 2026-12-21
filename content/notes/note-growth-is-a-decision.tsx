import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import Link from "next/link";
import { Ring, Spark } from "@/components/brand";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Growth isn’t a channel. It’s a decision. · Founder Notes · The Fig Crew",
  description:
    "Why adding marketing channels rarely fixes a growth stall, and the one decision founders need to make first. A Founder Note on growth strategy.",
  openGraph: {
    siteName: "The Fig Crew",
    images: OG_IMAGE,
    locale: "en_IN",
    type: "website",
    title: "Growth isn’t a channel. It’s a decision. · Founder Notes · The Fig Crew",
    description:
      "Why adding marketing channels rarely fixes a growth stall, and the one decision founders need to make first. A Founder Note on growth strategy.",
  },
};

export default function NoteGrowthIsADecision() {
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
                Founder Notes · Strategy
              </span>
            </div>
            <h1 className="h1" data-split="">
              Growth isn’t a channel. It’s a decision.
            </h1>
            <div className="art-meta" data-reveal="">
              <span>6 min read</span>
              <span>December 2026</span>
              <span>The Fig Crew</span>
            </div>
          </div>
        </section>
        <section>
          <div className="wrap">
            <article className="article" data-reveal="">
              <p className="lede">
                When growth stalls, the first instinct is to add something. A new channel, a new agency, a new campaign.
                It feels like progress. It rarely is.
              </p>
              <p>
                Most founders we speak to have already tried three or four of these. Instagram didn’t work, so they
                tried Google. Google got expensive, so they tried LinkedIn. Each one moved the numbers a little, then
                flattened. The team got busier. Revenue didn’t follow.
              </p>
              <p>
                That pattern is a signal. When every channel underperforms in roughly the same way, the channel isn’t
                the problem. Something upstream is.
              </p>
              <h2>Channels amplify. They don’t decide.</h2>
              <p>
                A channel is a loudspeaker. It takes whatever you put into it and makes it louder. If the message is
                sharp and the offer is right, more reach means more revenue. If the message is vague, more reach just
                means more people ignoring it, at a higher cost per person.
              </p>
              <p>So before asking “which channel next?”, it’s worth asking three harder questions:</p>
              <ol>
                <li>
                  <strong>Who exactly is this for?</strong>
                  {" Not a demographic. A specific buyer, with a specific problem, at a specific moment."}
                </li>
                <li>
                  <strong>Why would they choose us now?</strong>
                  {" What changes for them, and why can’t it wait?"}
                </li>
                <li>
                  <strong>What are we willing to stop doing?</strong>
                  {" Every yes to a new channel is a no to doing something else properly."}
                </li>
              </ol>
              <p>
                If the team can’t answer these in one sentence each, and agree on the answers, no channel will save the
                quarter.
              </p>
              <h2>The decision behind the stall</h2>
              <p>
                Most stalls trace back to a decision that was never made, or was made once and quietly abandoned. Who
                the business is really for. Which product leads. Which customers to walk away from. What “good” looks
                like this quarter.
              </p>
              <p>
                When that decision is missing, every team fills the gap with its own answer. Marketing targets one
                buyer, sales chases another, the product roadmap serves a third. Each team is working hard. They’re just
                not working on the same thing.
              </p>
              <blockquote>
                Growth isn’t something you buy more of. It’s something you choose, then line everyone up behind.
              </blockquote>
              <h2>What making the decision looks like</h2>
              <p>It’s less dramatic than it sounds. In practice, it usually means:</p>
              <ul>
                <li>Writing down the one customer you’re building the next two quarters around.</li>
                <li>Naming the one or two channels that customer actually uses, and pausing the rest.</li>
                <li>Agreeing on three numbers that will tell you, within weeks, whether the bet is working.</li>
                <li>Giving one person ownership of each of those numbers.</li>
              </ul>
              <p>
                That’s it. It’s not a 60-slide strategy deck. It’s a page, and the discipline to stick to it long enough
                to learn something.
              </p>
              <h2>Where to start this week</h2>
              <p>
                Pull up your last two quarters of spend and revenue by channel. Then ask your leadership team,
                separately, who your best customer is. If the answers don’t match, you’ve found your starting point, and
                it isn’t a new channel.
              </p>
              <div className="art-next">
                <span className="over">Read next</span>
                <h3 className="h3" style={{ margin: "14px 0 18px" }}>
                  <Link href="/note-positioning-not-pricing">Your pricing isn’t the problem. Your positioning is.</Link>
                </h3>
                <Link className="link" href="/note-positioning-not-pricing">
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

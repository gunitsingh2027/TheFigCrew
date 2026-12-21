import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import Link from "next/link";
import { Ring, Spark } from "@/components/brand";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Your pricing isn’t the problem. Your positioning is. · Founder Notes · The Fig Crew",
  description:
    "Thinking of dropping prices? How to tell a positioning problem from a pricing or traffic problem before you spend another rupee.",
  openGraph: {
    siteName: "The Fig Crew",
    images: OG_IMAGE,
    locale: "en_IN",
    type: "website",
    title: "Your pricing isn’t the problem. Your positioning is. · Founder Notes · The Fig Crew",
    description:
      "Thinking of dropping prices? How to tell a positioning problem from a pricing or traffic problem before you spend another rupee.",
  },
};

export default function NotePositioningNotPricing() {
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
              Your pricing isn’t the problem. Your positioning is.
            </h1>
            <div className="art-meta" data-reveal="">
              <span>7 min read</span>
              <span>December 2026</span>
              <span>The Fig Crew</span>
            </div>
          </div>
        </section>
        <section>
          <div className="wrap">
            <article className="article" data-reveal="">
              <p className="lede">
                “We need to drop our prices” is one of the most expensive sentences a founder can say. Sometimes it’s
                true. More often, price is just where a positioning problem shows up first.
              </p>
              <p>
                When buyers push back on price, they’re rarely saying “this costs too much.” They’re saying “I don’t see
                why this is worth it to me.” Those are different problems with different fixes. Cutting price fixes the
                first. It makes the second worse.
              </p>
              <h2>Three signs it’s positioning, not price</h2>
              <ul>
                <li>
                  <strong>Buyers compare you to the wrong alternatives.</strong>
                  {
                    " If prospects keep benchmarking you against cheaper options you don’t think of as competitors, your message has put you in the wrong category."
                  }
                </li>
                <li>
                  <strong>Your best customers would pay more.</strong>
                  {
                    " Ask them. If the people who love you think you’re underpriced while new prospects think you’re overpriced, the gap is in how you explain your value, not in the value itself."
                  }
                </li>
                <li>
                  <strong>Discounts don’t lift conversion much.</strong>
                  {" If a 15% discount barely moves the close rate, price was never the real objection."}
                </li>
              </ul>
              <h2>Traffic problem or offer problem?</h2>
              <p>
                Before you change price, or buy more reach, work out which problem you actually have. A simple way to
                look at it:
              </p>
              <ul>
                <li>
                  <strong>Low traffic, healthy conversion:</strong>
                  {" the offer works. You need more of the right people seeing it. This is a reach problem."}
                </li>
                <li>
                  <strong>Healthy traffic, low conversion:</strong>
                  {
                    " people are arriving and not buying. This is an offer or positioning problem, and more traffic will only make it more expensive."
                  }
                </li>
                <li>
                  <strong>Low traffic, low conversion:</strong>
                  {" fix the offer first. There’s no point paying to send people to something that doesn’t land."}
                </li>
              </ul>
              <blockquote>
                More traffic shows more people an offer that isn’t landing. Fix the offer, then turn up the volume.
              </blockquote>
              <h2>Sharpening the position</h2>
              <p>
                Good positioning answers three questions in the buyer’s language, not yours: who it’s for, what changes
                for them, and why you rather than the obvious alternative. A few practical steps:
              </p>
              <ol>
                <li>
                  <strong>Talk to your last ten customers.</strong>
                  {
                    " Ask what they were trying to fix, what else they considered, and the exact moment they decided. Write down their words."
                  }
                </li>
                <li>
                  <strong>Find the pattern.</strong>
                  {" The real reason people buy is usually narrower and more specific than the one on your website."}
                </li>
                <li>
                  <strong>Rewrite the first screen of your site</strong>
                  {" using their words. Then the first line of your sales deck. Then your ad copy."}
                </li>
                <li>
                  <strong>Re-test price only after that.</strong>
                  {" You may find you can hold it, or even raise it."}
                </li>
              </ol>
              <h2>When price really is the issue</h2>
              <p>
                Sometimes it is. If your best-fit buyers, clearly positioned, still can’t make the numbers work, look at
                packaging before discounting: smaller entry plans, clearer tiers, or paying for outcomes in stages.
                Price changes are easy to make and hard to undo. Make them last, not first.
              </p>
              <div className="art-next">
                <span className="over">Read next</span>
                <h3 className="h3" style={{ margin: "14px 0 18px" }}>
                  <Link href="/note-ad-spend-up-revenue-flat">Why ad spend went up and revenue didn’t</Link>
                </h3>
                <Link className="link" href="/note-ad-spend-up-revenue-flat">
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

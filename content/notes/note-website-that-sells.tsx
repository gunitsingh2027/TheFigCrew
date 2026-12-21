import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import Link from "next/link";
import { Ring, Spark } from "@/components/brand";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Your website looks great. Does it sell? · Founder Notes · The Fig Crew",
  description:
    "A founder’s checklist for a website that sells, not just one that gets compliments: what to fix so visitors turn into leads and customers.",
  openGraph: {
    siteName: "The Fig Crew",
    images: OG_IMAGE,
    locale: "en_IN",
    type: "website",
    title: "Your website looks great. Does it sell? · Founder Notes · The Fig Crew",
    description:
      "A founder’s checklist for a website that sells, not just one that gets compliments: what to fix so visitors turn into leads and customers.",
  },
};

export default function NoteWebsiteThatSells() {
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
                Founder Notes · Technology
              </span>
            </div>
            <h1 className="h1" data-split="">
              Your website looks great. Does it sell?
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
                A beautiful website gets compliments. A website that sells gets customers. They’re not the same thing,
                and the difference rarely shows up in a design review.
              </p>
              <p>
                Your website is often the first serious conversation a buyer has with your business. It should do the
                job a good salesperson does: understand who’s arrived, show them they’re in the right place, and make
                the next step easy.
              </p>
              <h2>The five-second test</h2>
              <p>Show your homepage to someone who doesn’t know your business for five seconds. Then ask them:</p>
              <ul>
                <li>What does this company do?</li>
                <li>Who is it for?</li>
                <li>What should I do next?</li>
              </ul>
              <p>
                If they can’t answer all three, the first screen needs work. No amount of beautiful design lower down
                will fix it.
              </p>
              <h2>A checklist for a site that sells</h2>
              <ol>
                <li>
                  <strong>One clear promise on the first screen,</strong>
                  {" in your customer’s words, not your industry’s."}
                </li>
                <li>
                  <strong>One primary action,</strong>
                  {" repeated through the page. Not five buttons competing for attention."}
                </li>
                <li>
                  <strong>Proof close to the ask.</strong>
                  {" Results, logos, short quotes, placed right where someone is deciding."}
                </li>
                <li>
                  <strong>Speed on real phones.</strong>
                  {" Most of your visitors are on mobile, often on patchy data. Test it there."}
                </li>
                <li>
                  <strong>Pages for the questions buyers actually ask.</strong>
                  {" Pricing approach, how it works, who it’s for and not for."}
                </li>
                <li>
                  <strong>A form that respects their time.</strong>
                  {" Ask only what you need to start the conversation."}
                </li>
                <li>
                  <strong>Measurement that works.</strong>
                  {" You should know which pages lead to enquiries, and which lose people."}
                </li>
              </ol>
              <blockquote>
                Design is how it looks. Conversion is whether it works. You need both, in that order of importance.
              </blockquote>
              <h2>Fix the journey before you rebuild</h2>
              <p>
                Founders often want a full redesign when the real problem is two or three broken steps. Before you
                commission a new site, look at where visitors drop off today. A clearer headline, a shorter form or a
                faster page can sometimes do more than a six-month rebuild.
              </p>
              <h2>Make it easy to change</h2>
              <p>
                Finally, your team should be able to update the site without waiting a week for a developer. If every
                small change is a ticket, the site will slowly fall out of step with the business. A site you can change
                quickly is a site that keeps selling.
              </p>
              <div className="art-next">
                <span className="over">Read next</span>
                <h3 className="h3" style={{ margin: "14px 0 18px" }}>
                  <Link href="/note-automate-the-boring-middle">Automate the boring middle</Link>
                </h3>
                <Link className="link" href="/note-automate-the-boring-middle">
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

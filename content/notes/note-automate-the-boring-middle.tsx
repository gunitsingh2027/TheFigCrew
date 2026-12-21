import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import Link from "next/link";
import { Ring, Spark } from "@/components/brand";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Automate the boring middle · Founder Notes · The Fig Crew",
  description:
    "Lead routing, follow-ups and reporting: the three automations we set up first for growing businesses, why they matter, and where growth leaks.",
  openGraph: {
    siteName: "The Fig Crew",
    images: OG_IMAGE,
    locale: "en_IN",
    type: "website",
    title: "Automate the boring middle · Founder Notes · The Fig Crew",
    description:
      "Lead routing, follow-ups and reporting: the three automations we set up first for growing businesses, why they matter, and where growth leaks.",
  },
};

export default function NoteAutomateTheBoringMiddle() {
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
                Founder Notes · Automation
              </span>
            </div>
            <h1 className="h1" data-split="">
              Automate the boring middle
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
                Every growing business has a boring middle: the work between a lead arriving and a customer paying that
                nobody enjoys and everybody depends on. It’s usually done by hand. It’s usually where growth quietly
                leaks.
              </p>
              <p>
                Automation gets talked about as if it’s about replacing people. In practice, the best automations do the
                opposite. They take the repetitive work off your team’s plate so they can spend their time on customers.
              </p>
              <h2>1. Lead routing</h2>
              <p>
                When a lead comes in, someone has to decide who handles it. Often that “someone” is a person checking an
                inbox. If they’re busy, on leave or asleep, the lead waits.
              </p>
              <p>
                Routing rules fix this. Based on what the lead tells you, such as location, size, product or budget, it
                goes straight to the right person, with an alert, and gets logged in the CRM. No inbox. No waiting.
              </p>
              <h2>2. Follow-ups</h2>
              <p>
                Most leads don’t buy on the first contact. They need a reminder, an answer, a nudge. Those follow-ups
                are easy to forget when the team is busy.
              </p>
              <ul>
                <li>An instant acknowledgement when someone enquires, so they know they’ve been heard.</li>
                <li>Reminders for your team when a lead hasn’t been contacted, or hasn’t replied in a few days.</li>
                <li>Simple sequences by email or WhatsApp that keep the conversation warm, written in your voice.</li>
              </ul>
              <blockquote>
                The best follow-up system is the one that never forgets, so your team doesn’t have to remember.
              </blockquote>
              <h2>3. Reporting</h2>
              <p>
                In many businesses, someone spends Monday morning pulling numbers from four tools into one spreadsheet.
                By the time it’s done, it’s already out of date, and nobody fully trusts it.
              </p>
              <p>
                Connecting your ad accounts, website, CRM and finance data into one live dashboard removes that work
                entirely. Everyone sees the same numbers, updated automatically, and meetings start with decisions
                instead of reconciliation.
              </p>
              <h2>Before you automate anything</h2>
              <p>Automating a messy process just gives you a faster mess. Before building anything:</p>
              <ol>
                <li>
                  <strong>Map the process as it actually runs,</strong>
                  {" not as it’s supposed to run."}
                </li>
                <li>
                  <strong>Remove steps</strong>
                  {" that don’t need to exist."}
                </li>
                <li>
                  <strong>Agree on the rules,</strong>
                  {" such as who gets which leads and what counts as qualified."}
                </li>
                <li>
                  <strong>Then automate,</strong>
                  {" starting with the step that costs the most time or loses the most leads."}
                </li>
              </ol>
              <p>
                Start with one of these three. Get it working, get your team using it, then move to the next. Small
                wins, shipped weekly, beat a big system that takes a year to launch.
              </p>
              <div className="art-next">
                <span className="over">Read next</span>
                <h3 className="h3" style={{ margin: "14px 0 18px" }}>
                  <Link href="/note-growth-is-a-decision">Growth isn’t a channel. It’s a decision.</Link>
                </h3>
                <Link className="link" href="/note-growth-is-a-decision">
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

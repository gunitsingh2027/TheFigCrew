import type { Metadata } from "next";
import Link from "next/link";
import { Ring, Spark } from "@/components/brand";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Automation & AI workflows · The Fig Crew",
  description:
    "When growth runs on spreadsheets and memory, it stops scaling. We automate the busy middle so your team can do the work that grows.",
  openGraph: {
    title: "Automation & AI workflows · The Fig Crew",
    description:
      "When growth runs on spreadsheets and memory, it stops scaling. We automate the busy middle so your team can do the work that grows.",
  },
};

export default function AutomationPage() {
  return (
    <>
      <main id="main">
        <section className="phero split">
          <div className="wrap" style={{ position: "relative" }}>
            <div>
              <span className="over" data-reveal="">
                Automation & AI workflows
              </span>
              <h1 className="h1" data-split="">
                {"Take the "}
                <span className="pill">manual</span>
                {" work out of growth."}
              </h1>
              <p className="lead" data-reveal="">
                When growth runs on spreadsheets and memory, it stops scaling. We automate the busy middle so your team
                can do the work that grows.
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
                  src="/assets/automation-hero.jpg"
                  alt="Automated workflows and dashboards running across laptops on a desk"
                  loading="eager"
                  decoding="async"
                />
                <span className="tag">
                  <Spark />
                  Runs on its own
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
                <p className="q">Leads sit in a spreadsheet until someone remembers them.</p>
              </div>
              <div className="sign" data-reveal="">
                <div className="tile">
                  <Icon name="triangle-alert" />
                </div>
                <p className="q">Every Monday, someone rebuilds the same report.</p>
              </div>
              <div className="sign" data-reveal="">
                <div className="tile">
                  <Icon name="triangle-alert" />
                </div>
                <p className="q">Everything still runs through the founder.</p>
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
                  If it happens twice a week, it can run itself.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                These are the systems we build most often. Each one starts with a clean process and ends with your team
                using it every day.
              </p>
            </div>
            <div className="caps">
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="database" />
                </div>
                <h3 className="h4">CRM setup & pipelines</h3>
                <p>One clean pipeline from first touch to closed deal, set up in the tool that fits you.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="route" />
                </div>
                <h3 className="h4">Lead routing & follow-ups</h3>
                <p>The right lead to the right person, followed up on time, every time.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="message-circle" />
                </div>
                <h3 className="h4">WhatsApp & email automation</h3>
                <p>Instant replies, reminders and nurture sequences on the channels your customers already use.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="bot" />
                </div>
                <h3 className="h4">AI workflows & agents</h3>
                <p>AI that drafts, summarises, qualifies and tags, with a person checking what matters.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="gauge" />
                </div>
                <h3 className="h4">Live dashboards</h3>
                <p>Reports that build themselves and update in real time.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="plug" />
                </div>
                <h3 className="h4">Integrations & APIs</h3>
                <p>Your tools talking to each other, without copy-paste.</p>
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
                  Systems your team will actually use.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                We map, build, test and hand over, then train your team so everything keeps running when we step back.
              </p>
            </div>
            <div className="gets">
              <div className="get" data-reveal="">
                <h4>A process map</h4>
                <p>Where time goes, and what to automate first.</p>
              </div>
              <div className="get" data-reveal="">
                <h4>Working automations</h4>
                <p>Built, tested and documented.</p>
              </div>
              <div className="get" data-reveal="">
                <h4>Live reporting</h4>
                <p>Numbers you trust, without the Monday scramble.</p>
              </div>
              <div className="get" data-reveal="">
                <h4>A trained team</h4>
                <p>So the system runs without us.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec white">
          <div className="wrap">
            <div className="head">
              <div>
                <span className="over" data-reveal="">
                  Where automation pays off
                </span>
                <h2 className="h2" data-split="">
                  What we automate, team by team.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                Automation pays off fastest where work repeats. Here’s where we usually start, and how it connects to
                the rest of your growth.
              </p>
            </div>
            <div className="grid g3">
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="trending-up" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Sales
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Lead routing by region, size or product</li>
                  <li>Follow-up reminders and sequences</li>
                  <li>Proposal and quote drafts</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="megaphone" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Marketing
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Lead scoring and tagging</li>
                  <li>Campaign reporting across channels</li>
                  <li>Content repurposing and scheduling</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="workflow" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Operations
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Customer onboarding checklists</li>
                  <li>Order and inventory alerts</li>
                  <li>Hand-offs between teams</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="receipt-indian-rupee" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Finance
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Payment reminders</li>
                  <li>Invoice and collections tracking</li>
                  <li>Weekly revenue snapshots</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="headphones" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Support
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>WhatsApp and email auto-replies</li>
                  <li>Ticket routing and tagging</li>
                  <li>AI-drafted answers for review</li>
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
                  <Link href="/content">
                    <span>Content</span>
                    <Icon name="arrow-right" />
                  </Link>
                  <Link href="/technology">
                    <span>Technology</span>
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
                    Which tools do you work with?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      HubSpot, Zoho, Google Workspace, Zapier, Make, n8n, WhatsApp Business and more. We start with what
                      you have.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    Do we need a CRM first?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      No. If you don’t have one, we’ll recommend and set up the simplest one that fits how you sell.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    Will AI replace our team?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>No. It takes the repetitive work off their plate so they can focus on customers and growth.</p>
                  </div>
                </details>
                <details>
                  <summary>
                    Can you automate WhatsApp?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>Yes, through the WhatsApp Business Platform and within Meta’s rules on templates and consent.</p>
                  </div>
                </details>
              </div>
              <div className="acc-col">
                <details>
                  <summary>
                    How soon will something be live?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      We aim to ship the first useful automation early, so you see value before the bigger build is
                      finished.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    What happens if something breaks?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      Every automation is documented and monitored. We agree a support plan for fixes and changes before
                      we hand over.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    Is our data safe?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      We follow least-access principles, document every integration, and hand over full ownership of
                      accounts and data.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    Do we own what you build?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>Yes. Workflows, accounts and documentation are set up in your name.</p>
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

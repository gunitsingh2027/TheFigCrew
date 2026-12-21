import type { Metadata } from "next";
import Link from "next/link";
import { Ring, Spark } from "@/components/brand";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Websites & products that sell · The Fig Crew",
  description:
    "Your site is your hardest-working salesperson, or your most expensive brochure. We build for the first one.",
  openGraph: {
    title: "Websites & products that sell · The Fig Crew",
    description:
      "Your site is your hardest-working salesperson, or your most expensive brochure. We build for the first one.",
  },
};

export default function TechnologyPage() {
  return (
    <>
      <main id="main">
        <section className="phero split">
          <div className="wrap" style={{ position: "relative" }}>
            <div>
              <span className="over" data-reveal="">
                Technology
              </span>
              <h1 className="h1" data-split="">
                {"Websites and products that "}
                <span className="pill">sell.</span>
              </h1>
              <p className="lead" data-reveal="">
                Your site is your hardest-working salesperson, or your most expensive brochure. We build for the first
                one.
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
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=72"
                  alt="Code on a laptop screen on a busy desk"
                  loading="eager"
                  decoding="async"
                />
                <span className="tag">
                  <Spark />
                  Built to convert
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
                <p className="q">The website looks fine. It just doesn’t sell.</p>
              </div>
              <div className="sign" data-reveal="">
                <div className="tile">
                  <Icon name="triangle-alert" />
                </div>
                <p className="q">Every small change needs a developer and a week.</p>
              </div>
              <div className="sign" data-reveal="">
                <div className="tile">
                  <Icon name="triangle-alert" />
                </div>
                <p className="q">Our store gets traffic, but carts don’t check out.</p>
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
                  Built to convert. Built to last.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                We design, build and look after the digital front door of your business, with every page built around
                one next step.
              </p>
            </div>
            <div className="caps">
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="layout-template" />
                </div>
                <h3 className="h4">Web design</h3>
                <p>Clear, fast, on-brand pages built around one next step.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="code-xml" />
                </div>
                <h3 className="h4">Web development</h3>
                <p>Custom builds and CMS setups your team can actually update.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="panels-top-left" />
                </div>
                <h3 className="h4">Landing pages & CRO</h3>
                <p>Pages tested and tuned to turn clicks into leads.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="shopping-bag" />
                </div>
                <h3 className="h4">E-commerce</h3>
                <p>Stores built to convert, with payments, inventory and integrations.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="smartphone" />
                </div>
                <h3 className="h4">Mobile apps</h3>
                <p>Apps that solve a real customer job, not a feature list.</p>
              </div>
              <div className="cap" data-reveal="">
                <div className="tile">
                  <Icon name="shield-check" />
                </div>
                <h3 className="h4">Maintenance, hosting & security</h3>
                <p>Domains, hosting, updates and security, looked after.</p>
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
                  A site that works as hard as your best salesperson.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                Not a handover and goodbye. You get a site you can change, numbers you can read and a plan for what to
                fix next.
              </p>
            </div>
            <div className="gets">
              <div className="get" data-reveal="">
                <h4>A conversion plan</h4>
                <p>Where visitors drop-off, and the fixes in order.</p>
              </div>
              <div className="get" data-reveal="">
                <h4>Design that sells</h4>
                <p>On-brand, fast and built around one action.</p>
              </div>
              <div className="get" data-reveal="">
                <h4>A build you own</h4>
                <p>Clean code and a CMS your team can run.</p>
              </div>
              <div className="get" data-reveal="">
                <h4>Ongoing care</h4>
                <p>Updates, hosting and security handled.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec white">
          <div className="wrap">
            <div className="head">
              <div>
                <span className="over" data-reveal="">
                  One build, every surface
                </span>
                <h2 className="h2" data-split="">
                  Built to convert, wherever buyers land.
                </h2>
              </div>
              <p className="lead" data-reveal="">
                The website is where every other discipline meets the buyer. Here’s how we build each surface.
              </p>
            </div>
            <div className="grid g3">
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="layout-template" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Web design
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Clear, fast, on-brand pages built around one next step</li>
                  <li>Mobile-first, since most buyers arrive on a phone</li>
                  <li>A design system your team can extend</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="code-xml" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Web development
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Custom builds and CMS setups your team can update</li>
                  <li>Clean code, documented and handed over</li>
                  <li>Performance budgets enforced, not just promised</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="panels-top-left" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Landing pages & CRO
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Pages tested and tuned to turn clicks into leads</li>
                  <li>Forms shortened until people actually finish them</li>
                  <li>A/B tests that end in a decision</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="shopping-bag" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  E-commerce
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Stores built to convert, not just to look good</li>
                  <li>Payments, inventory and shipping wired up properly</li>
                  <li>Checkout fixed where carts actually drop</li>
                </ul>
              </div>
              <div className="card" data-reveal="">
                <div className="tile">
                  <Icon name="smartphone" />
                </div>
                <h3 className="h4" style={{ margin: "24px 0 12px" }}>
                  Mobile apps
                </h3>
                <ul style={{ margin: "0", paddingLeft: "1.1em", color: "var(--g600)", display: "grid", gap: "8px" }}>
                  <li>Apps that solve one real customer job</li>
                  <li>Built for the app stores, not just the demo</li>
                  <li>Update cycles your team can keep up with</li>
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
                    Do you only build new sites?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>No. Often the fastest win is fixing the journey on the site you already have.</p>
                  </div>
                </details>
                <details>
                  <summary>
                    Which platforms do you use?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>Whatever fits the job and your team: custom builds, WordPress, Shopify, Webflow and more.</p>
                  </div>
                </details>
                <details>
                  <summary>
                    How long does a website take?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      It depends on scope. You’ll get a timeline with milestones in the proposal, and see work in
                      progress every week.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    Will we be able to edit it ourselves?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>Yes. We set up a CMS and show your team how to update pages without a developer.</p>
                  </div>
                </details>
              </div>
              <div className="acc-col">
                <details>
                  <summary>
                    Can you move us from our old site without losing rankings?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      Yes. We map old pages to new ones, set up redirects and check search performance after launch.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    Is SEO part of the build?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      Yes: fast pages, clean structure, proper metadata and content built for how people search,
                      including AI answers.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    Can you look after hosting and maintenance?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>Yes: domains, hosting, updates, backups and security.</p>
                  </div>
                </details>
                <details>
                  <summary>
                    Who owns the code and accounts?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>You do. Domains, hosting, code and analytics are set up in your name.</p>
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

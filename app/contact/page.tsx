import type { Metadata } from "next";
import Link from "next/link";
import { Ring, Spark } from "@/components/brand";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Book a discovery call · The Fig Crew",
  description:
    "Book a discovery call with The Fig Crew. Tell us where growth is stuck and we’ll come ready to ask the real question.",
  openGraph: {
    title: "Book a discovery call · The Fig Crew",
    description:
      "Book a discovery call with The Fig Crew. Tell us where growth is stuck and we’ll come ready to ask the real question.",
  },
};

export default function ContactPage() {
  return (
    <>
      <main id="main">
        <section className="deco">
          <span className="ring" style={{ right: "-14vw", bottom: "-6vw", width: "30vw" }} data-ring="cw">
            <Ring width={26} />
          </span>
          <div className="wrap book">
            <div>
              <span className="over" data-reveal="">
                Book a discovery call
              </span>
              <h1 className="h1" data-split="">
                {"Let’s find your "}
                <span className="pill">breakthrough.</span>
              </h1>
              <p className="lead" data-reveal="">
                Tell us where growth is stuck. We’ll come to the call having read it, ready to ask the real question.
              </p>
              <ol className="next" data-reveal="">
                <li>
                  <div>
                    <b>Tell us what’s stuck</b>
                    <p>Three short steps. About two minutes.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>We read it before we call</b>
                    <p>So the first conversation isn’t spent on basics.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>One honest conversation</b>
                    <p>No pitch deck. If we’re not the right fit, we’ll say so.</p>
                  </div>
                </li>
              </ol>
              <div className="direct" data-reveal="">
                <a href="mailto:hello@thefigcrew.com">
                  <Icon name="mail" />
                  hello@thefigcrew.com
                </a>
                <a
                  href="https://wa.me/919711293173?text=Hi%20The%20Fig%20Crew%2C%20I%27d%20like%20to%20talk%20about%20growing%20my%20business."
                  target="_blank"
                  rel="noopener"
                >
                  <Icon name="message-circle" />
                  Message us on WhatsApp
                </a>
                <a href="https://www.linkedin.com/company/thefigcrew/">
                  <Icon name="linkedin" />
                  The Fig Crew on LinkedIn
                </a>
              </div>
            </div>
            <div className="fcard" data-reveal="">
              <form id="book" noValidate>
                <div className="fhead">
                  <span className="fstep" aria-live="polite">
                    Step 1 of 3
                  </span>
                  <span className="fstep">About 2 minutes</span>
                </div>
                <div className="fbar">
                  <i />
                </div>
                <div className="step">
                  <h2>Where’s growth stuck?</h2>
                  <p>Pick any that apply.</p>
                  <div className="chips" role="group" aria-label="Where growth is stuck" />
                  <div className="field" style={{ marginTop: "22px" }}>
                    <label htmlFor="note">
                      {"Anything else we should know? "}
                      <span className="muted">(optional)</span>
                    </label>
                    <textarea id="note" name="note" placeholder="Sales have been flat for two quarters…" />
                  </div>
                  <div className="facts">
                    <span />
                    <button type="button" className="btn" data-next="">
                      <span>Next</span>
                      <span className="ar">
                        <Icon name="arrow-right" />
                      </span>
                    </button>
                  </div>
                </div>
                <div className="step" hidden>
                  <h2>About you and the business</h2>
                  <p>So we can come prepared.</p>
                  <div className="fgrid">
                    <div className="field">
                      <label htmlFor="name">Your name</label>
                      <input id="name" name="name" autoComplete="name" required />
                      <span className="err" />
                    </div>
                    <div className="field">
                      <label htmlFor="company">Company</label>
                      <input id="company" name="company" autoComplete="organization" required />
                      <span className="err" />
                    </div>
                    <div className="field">
                      <label htmlFor="site">
                        {"Website "}
                        <span className="muted">(optional)</span>
                      </label>
                      <input id="site" name="site" type="url" inputMode="url" placeholder="https://" />
                    </div>
                    <div className="field">
                      <label htmlFor="role">Your role</label>
                      <select id="role" name="role">
                        <option value="">Select</option>
                        <option>Founder / CEO</option>
                        <option>CMO / Head of marketing</option>
                        <option>COO / Operations</option>
                        <option>Other leadership</option>
                      </select>
                    </div>
                    <div className="field full">
                      <label htmlFor="rev">Monthly revenue</label>
                      <select id="rev" name="rev">
                        <option value="">Select</option>
                        <option>Under ₹50 lakh</option>
                        <option>₹50 lakh – ₹1 crore</option>
                        <option>₹1 – 5 crore</option>
                        <option>Over ₹5 crore</option>
                        <option>Prefer not to say</option>
                      </select>
                    </div>
                  </div>
                  <div className="facts">
                    <button type="button" className="back" data-back="">
                      <Icon name="arrow-left" />
                      Back
                    </button>
                    <button type="button" className="btn" data-next="">
                      <span>Next</span>
                      <span className="ar">
                        <Icon name="arrow-right" />
                      </span>
                    </button>
                  </div>
                </div>
                <div className="step" hidden>
                  <h2>How should we reach you?</h2>
                  <p>We’ll reply to set a time that suits you.</p>
                  <div className="fgrid">
                    <div className="field">
                      <label htmlFor="email">Work email</label>
                      <input id="email" name="email" type="email" autoComplete="email" required />
                      <span className="err" />
                    </div>
                    <div className="field">
                      <label htmlFor="phone">
                        {"Phone or WhatsApp "}
                        <span className="muted">(optional)</span>
                      </label>
                      <input id="phone" name="phone" type="tel" autoComplete="tel" />
                    </div>
                    <div className="field full">
                      <label htmlFor="time">Best time for a call</label>
                      <select id="time" name="time">
                        <option value="">Select</option>
                        <option>Mornings (IST)</option>
                        <option>Afternoons (IST)</option>
                        <option>Evenings (IST)</option>
                        <option>Any time</option>
                      </select>
                    </div>
                  </div>
                  <div className="consents">
                    <label className="consent">
                      <input type="checkbox" name="consent_marketing" value="yes" />
                      <span>
                        {
                          "I’d like to receive occasional emails from The Fig Crew — growth tips, Founder Notes, and updates. You can unsubscribe any time. See our "
                        }
                        <Link href="/policies#privacy" target="_blank" rel="noopener">
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>
                  </div>
                  <div className="facts">
                    <button type="button" className="back" data-back="">
                      <Icon name="arrow-left" />
                      Back
                    </button>
                    <button type="submit" className="btn" data-magnetic="">
                      <span>Book my discovery call</span>
                      <span className="ar">
                        <Icon name="calendar-check" />
                      </span>
                    </button>
                  </div>
                </div>
              </form>
              <div className="done" hidden>
                <div className="burst">
                  <Spark />
                </div>
                <h2>
                  {"Nice one, "}
                  <span className="d-name" />.
                </h2>
                <p className="d-sent" hidden>
                  Got it. We’ll read it properly and reply to set a time.
                </p>
                <div className="d-mail">
                  <p>Your note is ready. Send it to us from your email app and we’ll reply to set a time.</p>
                  <div className="acts">
                    <a className="btn" href="#">
                      <span>Send to hello@thefigcrew.com</span>
                      <span className="ar">
                        <Icon name="send" />
                      </span>
                    </a>
                    <button type="button" className="btn ghost d-copy" style={{ padding: "0 26px" }}>
                      Copy details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="sec dark" data-nav="dark">
          <div className="wrap" style={{ maxWidth: "1100px" }}>
            <span className="over" data-reveal="">
              Before you book
            </span>
            <h2 className="h2" data-split="" style={{ margin: "20px 0 48px" }}>
              Fair questions.
            </h2>
            <div className="acc" data-reveal="">
              <div className="acc-col">
                <details>
                  <summary>
                    What happens on the discovery call?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      We ask about your numbers, your team and your customers, and share an honest first read on where
                      growth might be stuck. No slides, no hard sell.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>
                    Who will I speak to?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>One of our founders. The people you meet are the people who do the work.</p>
                  </div>
                </details>
              </div>
              <div className="acc-col">
                <details>
                  <summary>
                    Do you work with businesses globally?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>Yes. We work with founders across India, the UAE, Australia, Canada, the US and Europe.</p>
                  </div>
                </details>
                <details>
                  <summary>
                    What does an engagement cost?
                    <span className="pm" />
                  </summary>
                  <div className="ans">
                    <p>
                      It depends on the constraint and the mix of work it takes to fix it. We’ll scope it with you after
                      the diagnostic, so you only pay for what moves the numbers.
                    </p>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

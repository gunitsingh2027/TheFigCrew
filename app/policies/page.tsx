import type { Metadata } from "next";
import { OG_IMAGE, EMAIL } from "@/lib/site";
import { Icon } from "@/components/icons";

import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";

export const metadata: Metadata = {
  alternates: { canonical: "/policies/" },
  // Terms of use below is still a placeholder; the privacy policy itself is real and indexable.
  title: "Policies · The Fig Crew",
  description:
    "Privacy policy and terms of use for The Fig Crew, the growth consulting firm operated by The Five Misfits LLP. Contact hello@thefigcrew.com with questions.",
  openGraph: {
    siteName: "The Fig Crew",
    images: OG_IMAGE,
    locale: "en_IN",
    type: "website",
    title: "Policies · The Fig Crew",
    description:
      "Privacy policy and terms of use for The Fig Crew, the growth consulting firm operated by The Five Misfits LLP. Contact hello@thefigcrew.com with questions.",
  },
};

export default function PoliciesPage() {
  return (
    <>
      <main id="main">
        <section className="phero">
          <div className="wrap">
            <span className="over">Policies</span>
            <h1 className="h1" style={{ margin: "24px 0 28px" }}>
              Privacy and terms.
            </h1>
            <div className="legal-doc">
              <div className="notice">
                <Icon name="info" />
                <span>
                  Terms of use below are still a placeholder. Carry over the current terms of use from
                  thefigcrew.com, reviewed by your legal advisor, before launch.
                </span>
              </div>
              <h2 id="privacy">Privacy policy</h2>
              <p className="fine doc-meta">The Fig Crew (thefigcrew.com) · Last updated: 21 December 2026</p>

              <h3>Who we are</h3>
              <p>
                The Fig Crew is run by The Five Misfits LLP, registered office at C/O Dinesh Chandra Bhatt,
                Bhagwanpur Jai Singh, Haldwani, Uttarakhand Police jurisdiction, Haldwani, Nainital&ndash; 263139,
                Uttarakhand, India (&ldquo;The Fig Crew&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). We decide how and
                why the personal data described here is used. This policy covers thefigcrew.com and the enquiries,
                subscriptions and job applications you send us through it, by email or on WhatsApp.
              </p>
              <p>
                We handle personal data in line with applicable Indian law, including the Information Technology Act,
                2000 and its rules, and the Digital Personal Data Protection Act, 2023 and the 2025 Rules as their
                provisions come into force.
              </p>

              <h3>What we collect and why</h3>
              <p>We collect what you choose to send us.</p>
              <div className="tbl-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>When you</th>
                      <th>We collect</th>
                      <th>We use it to</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Ask for a discovery call</td>
                      <td>
                        Name, company, work email. Optionally: website, role, monthly revenue range, phone or
                        WhatsApp number, preferred call time, where your growth is stuck and your notes
                      </td>
                      <td>Reply, prepare for and arrange the call, and follow up on your enquiry</td>
                    </tr>
                    <tr>
                      <td>Subscribe to Founder Notes or tick the marketing box</td>
                      <td>Email address, and your name if you gave it with an enquiry or application</td>
                      <td>Send growth tips, Founder Notes and updates</td>
                    </tr>
                    <tr>
                      <td>Apply to join the crew</td>
                      <td>Name, email, city, role of interest and your CV, including whatever it contains</td>
                      <td>
                        Assess your application, contact you, and keep your details for suitable roles if you agree
                      </td>
                    </tr>
                    <tr>
                      <td>Email, call or WhatsApp us</td>
                      <td>Your contact details and the content of the conversation</td>
                      <td>Respond and keep a record of the exchange</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Our servers or hosting provider may also record technical information, such as IP address, browser
                type, pages requested and time of visit, to deliver the website and keep it secure.
              </p>
              <p>
                Please do not send sensitive information we have not asked for, such as government ID numbers, bank
                or card details, or health information.
              </p>

              <h3>Consent and your choices</h3>
              <p>
                We use your data on the basis of your consent, or where the law otherwise permits it, for example
                when you give it to us yourself for a specific purpose or when we must meet a legal duty.
              </p>
              <p>
                Marketing emails are optional. You do not need to accept them to book a call or apply for a role. You
                can withdraw any consent at any time by using the unsubscribe link in our emails or by writing to{" "}
                {EMAIL}. Withdrawal does not affect what was lawfully done before it.
              </p>

              <h3>Cookies, browser storage and third parties</h3>
              <p>We do not use advertising or analytics cookies.</p>
              <p>
                The website uses your browser&rsquo;s session storage to remember that you have already seen the
                opening animation, to handle page transitions and to carry your selections from our growth check into
                the booking form. It is cleared when you close the browser tab.
              </p>
              <p>
                Some images and videos load from Unsplash and Mixkit. Those services receive your IP address and
                basic browser details when the files load. Links to WhatsApp, LinkedIn, Instagram and Facebook take
                you to services with their own privacy policies.
              </p>

              <h3>Who we share data with</h3>
              <p>We do not sell your personal data. We share it only with:</p>
              <ul>
                <li>
                  Service providers who help us run the website, receive form submissions, send email, store files
                  and manage enquiries, and who may use it only to provide those services to us.
                </li>
                <li>Professional advisers, such as lawyers and auditors, where needed.</li>
                <li>Courts, regulators or law enforcement agencies where the law requires it.</li>
                <li>A successor business, if ours is merged, reorganised or transferred, subject to this policy.</li>
              </ul>
              <p>
                Some of these providers may process data outside India. Where they do, we follow the restrictions
                that Indian law places on such transfers.
              </p>

              <h3>How long we keep it</h3>
              <div className="tbl-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Data</th>
                      <th>Kept for</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Enquiries from people who do not become clients</td>
                      <td>24 months after our last contact</td>
                    </tr>
                    <tr>
                      <td>Client records</td>
                      <td>
                        The length of the engagement and as long afterwards as tax, accounting and legal duties
                        require
                      </td>
                    </tr>
                    <tr>
                      <td>Newsletter subscription</td>
                      <td>Until you unsubscribe</td>
                    </tr>
                    <tr>
                      <td>Job applications and CVs</td>
                      <td>12 months, unless you join us or ask us to delete them sooner</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                After these periods we delete or anonymise the data. We may keep limited records longer where the law
                requires it or a dispute is open, including a note of your unsubscribe request so that we do not
                email you again.
              </p>

              <h3>Security</h3>
              <p>
                We use reasonable technical and organisational safeguards to protect personal data and limit access
                to people who need it. No method of sending or storing data is completely secure. If a breach affects
                your data, we will notify you and the authorities as the law requires.
              </p>

              <h3>Your rights</h3>
              <p>You may ask us to:</p>
              <ul>
                <li>tell you what personal data we hold about you and how we use and share it;</li>
                <li>correct, complete or update it;</li>
                <li>erase it, unless the law requires us to keep it;</li>
                <li>stop using it where you have withdrawn consent; and</li>
                <li>record a person you nominate to exercise your rights if you die or become incapacitated.</li>
              </ul>
              <p>
                Some of these rights take legal effect as the 2023 Act comes into force. Write to {EMAIL} to use
                them. We may need to confirm your identity first.
              </p>

              <h3>Children</h3>
              <p>
                Our website and services are meant for adults running or working in businesses. We do not knowingly
                collect personal data from anyone under 18. If you believe a child has sent us data, tell us and we
                will delete it.
              </p>

              <h3>Grievances and contact</h3>
              <p>
                Grievance Officer: Gaurav Bhatt
                <br />
                The Five Misfits LLP, C/O Dinesh Chandra Bhatt, Bhagwanpur Jai Singh, Haldwani, Uttarakhand Police
                jurisdiction, Haldwani, Nainital&ndash; 263139, Uttarakhand, India
                <br />
                Email: {EMAIL}
              </p>
              <p>
                We will acknowledge your complaint within 7 days and aim to resolve it within one month. Once the
                relevant provisions of the 2023 Act are in force, you may also complain to the Data Protection Board
                of India if our response does not resolve the matter.
              </p>

              <h3>Changes to this policy</h3>
              <p>
                We may update this policy. The latest version will appear on this page with a new date, and we will
                tell you about significant changes where the law requires it.
              </p>

              <h2 id="terms">Terms of use</h2>
              <p>This section will set out the terms that apply to using thefigcrew.com and its content.</p>
              <h2>Contact</h2>
              <p>Questions about these policies: {EMAIL}</p>
            </div>
          </div>
        </section>
      </main>
      <JsonLd data={breadcrumbs([{ name: "Policies", path: "/policies/" }])} />
    </>
  );
}

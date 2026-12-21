import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { Icon } from "@/components/icons";

import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/schema";

export const metadata: Metadata = {
  alternates: { canonical: "/policies/" },
  // Placeholder text until the real policies are published: keep it out of search results.
  robots: { index: false, follow: true },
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
                  Placeholder page. Carry over the current privacy policy and terms of use from thefigcrew.com, reviewed
                  by your legal advisor, before launch.
                </span>
              </div>
              <h2 id="privacy">Privacy policy</h2>
              <p>
                This section will explain what information The Five Misfits LLP collects through this website, why, how
                it is used and stored, and how visitors can ask for it to be changed or deleted.
              </p>
              <h2 id="terms">Terms of use</h2>
              <p>This section will set out the terms that apply to using thefigcrew.com and its content.</p>
              <h2>Contact</h2>
              <p>Questions about these policies: hello@thefigcrew.com</p>
            </div>
          </div>
        </section>
      </main>
      <JsonLd data={breadcrumbs([{ name: "Policies", path: "/policies/" }])} />
    </>
  );
}

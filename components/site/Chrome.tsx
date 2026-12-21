import Link from "next/link";
import { Bloom } from "@/components/brand";
import { Icon } from "@/components/icons";
import { EMAIL, SOCIAL, WHATSAPP_URL } from "@/lib/site";

/* First-visit preloader: petals fly in while the counter runs to 100. */
export function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <Bloom petal="lp" />
      <div className="meta">
        <span>The Fig Crew</span>
        <span>
          {"Finding the breakthrough "}
          <b>000</b>
        </span>
      </div>
    </div>
  );
}

/* Page-transition curtain. */
export function Curtain() {
  return (
    <div className="curtain" aria-hidden="true">
      <Bloom petal="cp" fill="#fff" />
      <span className="cap">Find the breakthrough</span>
    </div>
  );
}

export function SocialLinks({ style }: { style?: React.CSSProperties }) {
  return (
    <div className="soc" style={style}>
      <a href={SOCIAL.linkedin} aria-label="LinkedIn">
        <Icon name="linkedin" />
      </a>
      <a href={SOCIAL.instagram} aria-label="Instagram">
        <Icon name="instagram" />
      </a>
      <a href={SOCIAL.facebook} aria-label="Facebook">
        <Icon name="facebook" />
      </a>
    </div>
  );
}

const DRAWER_NAV = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/approach", label: "Approach" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/notes", label: "Founder Notes" },
  { href: "/contact", label: "Book a call" },
];

/* Full-screen mobile menu, opened by the burger in the header. */
export function Drawer() {
  return (
    <div className="drawer" id="drawer">
      <Bloom className="bloomx" petal="x" />
      <ul>
        {DRAWER_NAV.map((l) => (
          <li key={l.href}>
            <Link className="big" href={l.href}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="foot">
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <SocialLinks />
      </div>
    </div>
  );
}

const FOOT_SERVICES = [
  { href: "/strategy", label: "Growth Strategy" },
  { href: "/marketing", label: "Marketing" },
  { href: "/content", label: "Content" },
  { href: "/technology", label: "Technology" },
  { href: "/automation", label: "Automation" },
  { href: "/services", label: "All services" },
];
const FOOT_COMPANY = [
  { href: "/about", label: "About" },
  { href: "/approach", label: "Approach" },
  { href: "/team", label: "Team" },
  { href: "/notes", label: "Founder Notes" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="foot" data-nav="dark">
      <div className="wrap">
        <div className="top">
          <div>
            <p className="say">Stuck? Let’s find the one move that gets you moving.</p>
            <Link className="btn " href="/contact" data-magnetic="">
              <span>Book a discovery call</span>
              <span className="ar">
                <Icon name="arrow-right" />
              </span>
            </Link>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              {FOOT_SERVICES.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              {FOOT_COMPANY.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Talk to the crew</h4>
            <ul>
              <li>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  WhatsApp us
                </a>
              </li>
            </ul>
            <SocialLinks style={{ marginTop: "24px" }} />
          </div>
        </div>
        <div className="legal">
          <span>
            {"© "}
            <span className="yr">{new Date().getFullYear()}</span>
            {" The Fig Crew · The Five Misfits LLP"}
          </span>
          <span>
            <Link href="/policies">Privacy policy</Link>
            {" · "}
            <Link href="/policies#terms">Terms of use</Link>
          </span>
        </div>
      </div>
      <div className="huge" aria-hidden="true">
        Find the breakthrough.
      </div>
    </footer>
  );
}

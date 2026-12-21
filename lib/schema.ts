/* schema.org structured data shared across pages (Organization, WebSite, Service, Person, Breadcrumbs, Article). */
import { EMAIL, SITE_URL, SOCIAL } from "@/lib/site";

const ORG_ID = `${SITE_URL}/#organization`;
const abs = (path: string) => new URL(path, SITE_URL).toString();

export const AREAS = ["India", "United Arab Emirates", "Australia", "Canada", "New Zealand", "United States"];

export const organization = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: "The Fig Crew",
  legalName: "The Five Misfits LLP",
  url: SITE_URL,
  logo: abs("/assets/favicon.svg"),
  image: abs("/assets/apple-touch-icon-180.png"),
  description:
    "Founder-led growth consulting firm. We find why growth stalled, then fix strategy, marketing, technology and automation, side by side until it works.",
  slogan: "Find the breakthrough.",
  email: EMAIL,
  areaServed: AREAS.map((name) => ({ "@type": "Country", name })),
  knowsAbout: [
    "Growth strategy consulting",
    "Growth diagnostic",
    "Fractional CMO",
    "Performance marketing",
    "Google Ads",
    "Search engine optimisation (SEO)",
    "Answer engine optimisation (AEO)",
    "Generative engine optimisation (GEO)",
    "Content marketing",
    "Conversion rate optimisation",
    "Web design and development",
    "AI workflow automation",
    "CRM implementation",
  ],
  sameAs: [SOCIAL.linkedin, SOCIAL.instagram, SOCIAL.facebook],
  contactPoint: { "@type": "ContactPoint", contactType: "sales", email: EMAIL, url: abs("/contact/") },
};

export const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "The Fig Crew",
  url: SITE_URL,
  publisher: { "@id": ORG_ID },
  inLanguage: "en-IN",
};

export function breadcrumbs(items: { name: string; path: string }[]) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function service(s: { name: string; serviceType: string; path: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.serviceType,
    description: s.description,
    url: abs(s.path),
    provider: { "@id": ORG_ID },
    areaServed: AREAS.map((name) => ({ "@type": "Country", name })),
  };
}

export const FOUNDERS = [
  {
    name: "Mohit Handa",
    jobTitle: "Co-founder",
    sameAs: ["https://www.linkedin.com/in/mohit-handa/"],
    knowsAbout: ["Marketing", "SEO", "Revenue growth"],
  },
  {
    name: "Gaurav Bhatt",
    jobTitle: "Co-founder",
    sameAs: ["https://www.linkedin.com/in/gaurav-bhatt-business-growth-partner/"],
    knowsAbout: ["Operations", "Business systems", "Growth"],
  },
  {
    name: "Gunit Singh",
    jobTitle: "Co-founder",
    sameAs: [] as string[],
    knowsAbout: ["Strategy", "Operations", "Data"],
  },
];

export const people = FOUNDERS.map((p) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: p.name,
  jobTitle: p.jobTitle,
  worksFor: { "@id": ORG_ID },
  knowsAbout: p.knowsAbout,
  ...(p.sameAs.length ? { sameAs: p.sameAs } : {}),
}));

export function article(a: { headline: string; description?: string; path: string; section: string; date: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.headline,
    description: a.description,
    articleSection: a.section,
    datePublished: a.date,
    url: abs(a.path),
    mainEntityOfPage: abs(a.path),
    inLanguage: "en-IN",
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand";
import { Icon } from "@/components/icons";

export const MAIN_NAV = [
  { href: "/services", label: "Services" },
  { href: "/approach", label: "Approach" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/notes", label: "Founder Notes" },
];

export function Header() {
  const path = usePathname();
  return (
    <header className="nav">
      <div className="wrap bar">
        <Link className="logo" href="/" aria-label="The Fig Crew home">
          <Logo />
        </Link>
        <nav aria-label="Main">
          <ul className="menu">
            {MAIN_NAV.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={path.replace(/\/+$/, "") === l.href ? "page" : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="cta">
          <Link className="btn sm" href="/contact" data-magnetic="">
            <span>Book a call</span>
            <span className="ar">
              <Icon name="arrow-right" />
            </span>
          </Link>
          <button className="burger" aria-label="Menu" aria-expanded="false" aria-controls="drawer">
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

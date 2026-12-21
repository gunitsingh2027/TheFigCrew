import type { Metadata } from "next";
import Link from "next/link";
import { Spark } from "@/components/brand";

export const metadata: Metadata = { title: "Page not found · The Fig Crew", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <main
      id="main"
      style={{
        minHeight: "100svh",
        display: "grid",
        placeItems: "center",
        textAlign: "center",
        padding: "140px 40px 80px",
      }}
    >
      <div>
        <div style={{ width: "120px", margin: "0 auto 32px", color: "#FF5A1F" }}>
          <Spark />
        </div>
        <h1 className="h1">Hmm. That page moved.</h1>
        <p className="lead" style={{ margin: "20px auto 36px" }}>
          Let’s get you somewhere useful.
        </p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
          <Link className="btn" href="/" style={{ padding: "0 26px" }}>
            <span>Go home</span>
          </Link>
          <Link className="btn ghost" href="/contact" style={{ padding: "0 26px" }}>
            <span>Book a call</span>
          </Link>
        </div>
      </div>
    </main>
  );
}

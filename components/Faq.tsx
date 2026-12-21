import { JsonLd } from "@/components/JsonLd";

export type FaqItem = { q: string; a: string };

/* FAQ accordion (two columns) plus matching FAQPage structured data for search and AI answers. */
export function Faq({ items }: { items: FaqItem[] }) {
  const half = Math.ceil(items.length / 2);
  const cols = [items.slice(0, half), items.slice(half)];
  return (
    <>
      <div className="acc" data-reveal="">
        {cols.map((col, i) => (
          <div className="acc-col" key={i}>
            {col.map((f) => (
              <details key={f.q}>
                <summary>
                  {f.q}
                  <span className="pm" />
                </summary>
                <div className="ans">
                  <p>{f.a}</p>
                </div>
              </details>
            ))}
          </div>
        ))}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </>
  );
}

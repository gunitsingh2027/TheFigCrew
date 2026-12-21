import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { getNote, NOTES } from "@/content/notes";
import { article, breadcrumbs } from "@/lib/schema";

/* Founder Notes articles live at the site root (/note-…/), as they did on the static site. */

export const dynamicParams = false;

export function generateStaticParams() {
  return NOTES.map((n) => ({ slug: n.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = getNote((await params).slug);
  if (!note) return {};
  const path = `/${note.slug}/`;
  return {
    ...note.metadata,
    title: { absolute: `${note.headline} | The Fig Crew` },
    alternates: { canonical: path },
    openGraph: {
      ...note.metadata.openGraph,
      siteName: "The Fig Crew",
      images: OG_IMAGE,
      locale: "en_IN",
      type: "article",
      url: path,
      section: note.section,
    },
  };
}

export default async function NotePage({ params }: Props) {
  const note = getNote((await params).slug);
  if (!note) notFound();
  const { Body } = note;
  const path = `/${note.slug}/`;
  return (
    <>
      <Body />
      <JsonLd
        data={article({
          headline: note.headline,
          description: note.metadata.description ?? undefined,
          path,
          section: note.section,
          date: note.date,
        })}
      />
      <JsonLd
        data={breadcrumbs([
          { name: "Founder Notes", path: "/notes/" },
          { name: note.headline, path },
        ])}
      />
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNote, NOTES } from "@/content/notes";

/* Founder Notes articles live at the site root (/note-…), as they did on the static site. */

export const dynamicParams = false;

export function generateStaticParams() {
  return NOTES.map((n) => ({ slug: n.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = getNote((await params).slug);
  return note ? note.metadata : {};
}

export default async function NotePage({ params }: Props) {
  const note = getNote((await params).slug);
  if (!note) notFound();
  const { Body } = note;
  return <Body />;
}

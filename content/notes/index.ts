import type { Metadata } from "next";
import type { ComponentType } from "react";
import NoteAdSpendUpRevenueFlat, { metadata as NoteAdSpendUpRevenueFlatMeta } from "./note-ad-spend-up-revenue-flat";
import NoteAutomateTheBoringMiddle, {
  metadata as NoteAutomateTheBoringMiddleMeta,
} from "./note-automate-the-boring-middle";
import NoteGrowthIsADecision, { metadata as NoteGrowthIsADecisionMeta } from "./note-growth-is-a-decision";
import NoteHiddenCostOfFiveAgencies, {
  metadata as NoteHiddenCostOfFiveAgenciesMeta,
} from "./note-hidden-cost-of-five-agencies";
import NotePositioningNotPricing, { metadata as NotePositioningNotPricingMeta } from "./note-positioning-not-pricing";
import NoteWebsiteThatSells, { metadata as NoteWebsiteThatSellsMeta } from "./note-website-that-sells";

export type Note = {
  slug: string;
  Body: ComponentType;
  metadata: Metadata;
  headline: string;
  section: string;
  /** publication date (ISO 8601) */
  date: string;
};

export const NOTES: Note[] = [
  {
    slug: "note-ad-spend-up-revenue-flat",
    Body: NoteAdSpendUpRevenueFlat,
    metadata: NoteAdSpendUpRevenueFlatMeta,
    headline: "Why ad spend went up and revenue didn’t",
    section: "Marketing",
    date: "2026-12",
  },
  {
    slug: "note-automate-the-boring-middle",
    Body: NoteAutomateTheBoringMiddle,
    metadata: NoteAutomateTheBoringMiddleMeta,
    headline: "Automate the boring middle",
    section: "Automation",
    date: "2026-12",
  },
  {
    slug: "note-growth-is-a-decision",
    Body: NoteGrowthIsADecision,
    metadata: NoteGrowthIsADecisionMeta,
    headline: "Growth isn’t a channel. It’s a decision.",
    section: "Strategy",
    date: "2026-12",
  },
  {
    slug: "note-hidden-cost-of-five-agencies",
    Body: NoteHiddenCostOfFiveAgencies,
    metadata: NoteHiddenCostOfFiveAgenciesMeta,
    headline: "The hidden cost of five agencies",
    section: "Marketing",
    date: "2026-12",
  },
  {
    slug: "note-positioning-not-pricing",
    Body: NotePositioningNotPricing,
    metadata: NotePositioningNotPricingMeta,
    headline: "Your pricing isn’t the problem. Your positioning is.",
    section: "Strategy",
    date: "2026-12",
  },
  {
    slug: "note-website-that-sells",
    Body: NoteWebsiteThatSells,
    metadata: NoteWebsiteThatSellsMeta,
    headline: "Your website looks great. Does it sell?",
    section: "Technology",
    date: "2026-12",
  },
];

export const getNote = (slug: string) => NOTES.find((n) => n.slug === slug);

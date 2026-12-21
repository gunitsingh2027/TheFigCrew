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

export type Note = { slug: string; Body: ComponentType; metadata: Metadata };

export const NOTES: Note[] = [
  { slug: "note-ad-spend-up-revenue-flat", Body: NoteAdSpendUpRevenueFlat, metadata: NoteAdSpendUpRevenueFlatMeta },
  {
    slug: "note-automate-the-boring-middle",
    Body: NoteAutomateTheBoringMiddle,
    metadata: NoteAutomateTheBoringMiddleMeta,
  },
  { slug: "note-growth-is-a-decision", Body: NoteGrowthIsADecision, metadata: NoteGrowthIsADecisionMeta },
  {
    slug: "note-hidden-cost-of-five-agencies",
    Body: NoteHiddenCostOfFiveAgencies,
    metadata: NoteHiddenCostOfFiveAgenciesMeta,
  },
  { slug: "note-positioning-not-pricing", Body: NotePositioningNotPricing, metadata: NotePositioningNotPricingMeta },
  { slug: "note-website-that-sells", Body: NoteWebsiteThatSells, metadata: NoteWebsiteThatSellsMeta },
];

export const getNote = (slug: string) => NOTES.find((n) => n.slug === slug);

import { useLocale } from "next-intl";
import type { Locale } from "@/i18n/config";
// Page copy for each locale. Short interface strings (buttons, labels) live in
// messages/<locale>.json instead.
import en from "./en.json";
import vi from "./vi.json";

type CareerRoute = (typeof en)["careerRoute"];
type CareerStation = CareerRoute["stations"][number];

export type SiteContent = Omit<typeof en, "careerRoute"> & {
  careerRoute: Omit<CareerRoute, "stations"> & {
    // Not every station has a company site (e.g. a personal product).
    stations: (Omit<CareerStation, "website"> & { website?: string })[];
  };
};

// Typed against en.json, so a section or field missing from another locale's
// file is a type error.
const contentByLocale: Record<Locale, SiteContent> = { en, vi };

export function getContent(locale: Locale): SiteContent {
  const content = contentByLocale[locale];
  return {
    ...content,
    projects: {
      ...content.projects,
      items: content.projects.items.filter((project) => !("hidden" in project && project.hidden === true)),
    },
  };
}

export function getFeaturedProjects(items: SiteContent["projects"]["items"]): SiteContent["projects"]["items"] {
  return items
    .filter((project) => "featured" in project && project.featured === true)
    .sort((left, right) => {
      const leftOrder = "featuredOrder" in left && typeof left.featuredOrder === "number"
        ? left.featuredOrder
        : Number.MAX_SAFE_INTEGER;
      const rightOrder = "featuredOrder" in right && typeof right.featuredOrder === "number"
        ? right.featuredOrder
        : Number.MAX_SAFE_INTEGER;
      return leftOrder - rightOrder;
    });
}

/**
 * Content for the locale currently selected in LocaleProvider. Client
 * Components only — it re-renders them in place when the language changes.
 */
export function useContent(): SiteContent {
  return getContent(useLocale());
}

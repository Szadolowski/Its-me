import type { MetadataRoute } from "next";
import { locales, navigation, pageHref } from "@/data/navigation";
import { profile } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return navigation.flatMap(({ id }) =>
    locales.map((locale) => ({
      url: new URL(pageHref(locale, id), profile.url).href,
      alternates: {
        languages: {
          en: new URL(pageHref("en", id), profile.url).href,
          pl: new URL(pageHref("pl", id), profile.url).href,
        },
      },
    })),
  );
}

import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/site";
import { getGearItems } from "@/services/gear";

const PAGES = ["/", "/gear", "/about", "/contact"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const gear = await getGearItems({ limit: 1000 }).catch(() => null);

  return [
    ...PAGES.map((path) => ({ url: new URL(path, SITE_URL).href })),
    ...(gear?.items ?? []).map(({ id }) => ({
      url: new URL(`/gear/${id}`, SITE_URL).href,
    })),
  ];
}

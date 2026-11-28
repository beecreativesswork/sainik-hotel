import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/hotelData";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      images: [
        `${SITE_URL}/images/hero_thali.webp`,
        `${SITE_URL}/images/menu_sukka.webp`,
        `${SITE_URL}/images/menu_chinese.webp`,
        `${SITE_URL}/images/menu_north_indian.webp`,
        `${SITE_URL}/images/menu_snacks.webp`,
        `${SITE_URL}/images/dining_rush.webp`,
      ],
    },
  ];
}

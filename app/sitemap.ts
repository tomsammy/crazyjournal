import { MetadataRoute } from "next";
import { getAllJournals } from "@/lib/journals";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://crazyjournal.ng";
  const journals = getAllJournals();

  const journalUrls: MetadataRoute.Sitemap = journals.map((j) => ({
    url: `${baseUrl}/journals/${j.slug}`,
    lastModified: new Date(j.created),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/feed`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/write`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    ...journalUrls,
  ];
}

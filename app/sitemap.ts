import type { MetadataRoute } from "next";

import { assessments } from "@/lib/assessments";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://onetimelabs.net";
  const assessmentUrls = Object.keys(assessments).map((type) => ({
    url: `${base}/assess/${type}`,
    changeFrequency: "monthly" as const,
    priority: type === "vendor-migration" || type === "itam" ? 0.95 : 0.75,
  }));

  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/services/private-it`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/services/itam`, changeFrequency: "monthly", priority: 0.99 },
    { url: `${base}/itam`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/business`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/enterprise`, changeFrequency: "weekly", priority: 0.75 },
    { url: `${base}/vendor-migration`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${base}/assess`, changeFrequency: "weekly", priority: 0.95 },
    ...assessmentUrls,
    { url: `${base}/managed-print-services`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${base}/consulting`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/custom-development`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/software`, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/creator-tools`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/teleprompter`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/ivan-khanine`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/pricing`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/contribute`, changeFrequency: "monthly", priority: 0.65 },
    { url: `${base}/invest`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/products/tvm`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${base}/products/otles`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/products/roffle`, changeFrequency: "weekly", priority: 0.5 },
    { url: `${base}/products/tasks`, changeFrequency: "weekly", priority: 0.5 },
    { url: `${base}/toolkits`, changeFrequency: "weekly", priority: 0.5 },
    { url: `${base}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/terms`, changeFrequency: "yearly", priority: 0.2 },
  ];
}

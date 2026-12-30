import type { Metadata } from "next";
import { PERSONAL_INFO } from "../data/portfolioData";

// Keep canonical URLs stable across local builds and branch previews.
export const siteUrl = "https://satyamkumar.site";

export const profile = {
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: PERSONAL_INFO.name,
  url: `${siteUrl}/`,
  image: `${siteUrl}${PERSONAL_INFO.avatar}`,
  jobTitle: PERSONAL_INFO.title,
  description: PERSONAL_INFO.shortBio,
  worksFor: { "@type": "Organization", name: PERSONAL_INFO.currentCompany },
  alumniOf: { "@type": "CollegeOrUniversity", name: PERSONAL_INFO.educationSchool },
  sameAs: [PERSONAL_INFO.github, PERSONAL_INFO.linkedin],
};

export const homePreview = {
  url: "/og.png",
  alt: "Satyam Kumar, backend systems and AI agents, with his pixel portrait",
};

export function pageMetadata(
  path: string, title: string, description: string,
  preview = homePreview, type: "website" | "article" = "website",
): Metadata {
  const images = [{ ...preview, width: 1200, height: 630 }];
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: {
      type, title, description, images, url: path,
      locale: "en_IN", siteName: PERSONAL_INFO.name,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

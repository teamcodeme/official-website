/** Public site details used for SEO and link previews. Change SITE_URL if the live domain changes. */
export const SITE_URL = "https://www.teamcodeme.com";
export const SITE_NAME = "Team CodeMe";
export const SITE_TITLE =
  "Team CodeMe — Software Development & Digital Solutions Company in Sri Lanka";
export const SITE_DESCRIPTION =
  "Websites, custom software, business automation, AI tools, e-commerce and digital marketing for startups and growing businesses. Remote-first from Sri Lanka.";
export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.jpg`,
  width: "1200",
  height: "630",
  type: "image/jpeg",
  alt: "Team CodeMe — Websites, Custom Software, Automation & AI, Digital Marketing",
};

/** Open Graph and Twitter tags so shared links show a title, description and image. */
export function socialMeta({
  title = SITE_TITLE,
  description = SITE_DESCRIPTION,
  url = `${SITE_URL}/`,
}: { title?: string; description?: string; url?: string } = {}) {
  return [
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: "en_US" },
    { property: "og:url", content: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: OG_IMAGE.url },
    { property: "og:image:secure_url", content: OG_IMAGE.url },
    { property: "og:image:type", content: OG_IMAGE.type },
    { property: "og:image:width", content: OG_IMAGE.width },
    { property: "og:image:height", content: OG_IMAGE.height },
    { property: "og:image:alt", content: OG_IMAGE.alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: OG_IMAGE.url },
    { name: "twitter:image:alt", content: OG_IMAGE.alt },
  ];
}

import type { Metadata } from "next";
import { languages, type Lang } from "./copy";

export const SITE_URL = "https://y2mate.in";
export const SITE_NAME = "Y2mate.in";

/** English lives at the root, every other language under its own prefix. */
export const pathFor = (lang: Lang) => (lang === "en" ? "/" : `/${lang}`);
export const urlFor = (lang: Lang) => new URL(pathFor(lang), SITE_URL).href;

// Shown in search results. Describe only what the tool can do today.
const text: Record<Lang, { title: string; description: string; locale: string }> = {
  en: {
    title: "Y2mate.in: Save Video and Audio Files from a Link",
    description: "Paste a direct link to an MP4, WebM, MOV, MP3, M4A or WAV file, preview it and save the original to your device. Free, with no sign-up and nothing to install.",
    locale: "en_US",
  },
  de: {
    title: "Y2mate.in: Video und Audio per Link speichern",
    description: "Füge einen direkten Link zu einer MP4-, WebM-, MOV-, MP3-, M4A- oder WAV-Datei ein, sieh sie dir an und speichere das Original. Kostenlos und ohne Anmeldung.",
    locale: "de_DE",
  },
  es: {
    title: "Y2mate.in: guarda vídeo y audio desde un enlace",
    description: "Pega un enlace directo a un archivo MP4, WebM, MOV, MP3, M4A o WAV, míralo y guarda el original en tu dispositivo. Gratis, sin registro y sin instalar nada.",
    locale: "es_ES",
  },
  fr: {
    title: "Y2mate.in : enregistrer vidéo et audio par lien",
    description: "Collez un lien direct vers un fichier MP4, WebM, MOV, MP3, M4A ou WAV, vérifiez-le et enregistrez l’original. Gratuit, sans inscription ni installation.",
    locale: "fr_FR",
  },
};

export const languageUrls = {
  ...Object.fromEntries(languages.map((l) => [l.code, urlFor(l.code)])),
  "x-default": urlFor("en"),
};

export function pageMetadata(lang: Lang): Metadata {
  const { title, description, locale } = text[lang];
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE_NAME }];
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title,
    description,
    alternates: { canonical: urlFor(lang), languages: languageUrls },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url: urlFor(lang),
      title,
      description,
      locale,
      alternateLocale: languages.filter((l) => l.code !== lang).map((l) => text[l.code].locale),
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
  };
}

/** schema.org data for search engines. */
export function structuredData(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: SITE_NAME, inLanguage: languages.map((l) => l.code) },
      {
        "@type": "WebApplication",
        "@id": `${urlFor(lang)}#app`,
        url: urlFor(lang),
        name: SITE_NAME,
        description: text[lang].description,
        inLanguage: lang,
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
    ],
  };
}

import type { Lang } from "./copy";
import Home from "./home";
import { structuredData } from "./seo";

export function LocalizedHome({ lang }: { lang: Lang }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(lang)).replace(/</g, "\\u003c") }} />
      <Home lang={lang} />
    </>
  );
}

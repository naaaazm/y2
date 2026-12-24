import type { ReactNode } from "react";
import { languages, type Lang } from "../copy";
import { Document } from "../document";

// Only the listed languages exist; anything else is a 404. English is at "/".
export const dynamicParams = false;

export function generateStaticParams() {
  return languages.filter((l) => l.code !== "en").map((l) => ({ lang: l.code }));
}

export default async function TranslatedLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <Document lang={lang as Lang}>{children}</Document>;
}

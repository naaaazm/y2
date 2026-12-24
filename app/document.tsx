import type { ReactNode } from "react";
import type { Lang } from "./copy";
import "./globals.css";

/** The page shell shared by the English and the translated root layouts. */
export function Document({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang}>
      <body className="antialiased">{children}</body>
    </html>
  );
}

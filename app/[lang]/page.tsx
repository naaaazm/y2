import type { Lang } from "../copy";
import { LocalizedHome } from "../localized-home";
import { pageMetadata } from "../seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  return pageMetadata((await params).lang as Lang);
}

export default async function Page({ params }: Props) {
  return <LocalizedHome lang={(await params).lang as Lang} />;
}

import { LocalizedHome } from "../localized-home";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata("en");

export default function Page() {
  return <LocalizedHome lang="en" />;
}

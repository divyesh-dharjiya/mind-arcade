import type { Metadata } from "next";
import HomeHub from "@/components/HomeHub";
import JsonLd from "@/components/JsonLd";
import { GAMES } from "@/lib/games";
import { siteSchema } from "@/lib/seo";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", url: "/", title: SITE_TITLE, description: SITE_DESCRIPTION },
};

export default function Home() {
  return (
    <>
      <JsonLd data={siteSchema(GAMES)} />
      <HomeHub />
    </>
  );
}

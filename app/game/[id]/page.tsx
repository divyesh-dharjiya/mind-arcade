import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import LevelMap from "@/components/LevelMap";
import { GAMES, getGame } from "@/lib/games";
import { gameDescription, gameSchema } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return GAMES.map((g) => ({ id: g.id }));
}

export async function generateMetadata({ params }: PageProps<"/game/[id]">): Promise<Metadata> {
  const { id } = await params;
  const game = getGame(id);
  if (!game) return { title: "Game" };
  const title = `${game.name} — play free online`;
  const description = gameDescription(game);
  const path = `/game/${game.id}`;
  // Setting openGraph here replaces the inherited one, so name the site-wide share image
  // (app/opengraph-image.tsx) explicitly.
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE_NAME} — ${game.name} and more brain games` };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", url: path, title: `${title} · ${SITE_NAME}`, description, images: [image] },
    twitter: { card: "summary_large_image", title: `${title} · ${SITE_NAME}`, description, images: [image.url] },
  };
}

export default async function GamePage({ params }: PageProps<"/game/[id]">) {
  const { id } = await params;
  const game = getGame(id);
  if (!game) notFound();
  return (
    <>
      <JsonLd data={gameSchema(game)} />
      <LevelMap gameId={game.id} />
    </>
  );
}

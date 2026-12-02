import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlayScreen from "@/components/PlayScreen";
import { GAMES, getGame } from "@/lib/games";

export const dynamicParams = false;

export function generateStaticParams() {
  return GAMES.flatMap((g) =>
    Array.from({ length: g.levels }, (_, i) => ({ id: g.id, level: String(i + 1) })),
  );
}

export async function generateMetadata({ params }: PageProps<"/game/[id]/[level]">): Promise<Metadata> {
  const { id, level } = await params;
  const game = getGame(id);
  if (!game) return { title: "Play" };
  const n = Number(level);
  // The rule being played: the last world that starts at or before this level.
  const world = [...game.concepts].reverse().find((c) => c.level <= n) ?? game.concepts[0];
  return {
    title: `${game.name} · Level ${level}`,
    description: world ? `${game.name} level ${level}: ${world.title}. ${world.text}` : game.tagline,
    // Hundreds of near-identical level screens: keep them out of search results, but let
    // crawlers follow their links back to the game pages, which are indexed.
    robots: { index: false, follow: true },
  };
}

export default async function PlayPage({ params }: PageProps<"/game/[id]/[level]">) {
  const { id, level } = await params;
  const game = getGame(id);
  const n = Number(level);
  if (!game || !Number.isInteger(n) || n < 1 || n > game.levels) notFound();
  // Keyed so moving to the next level always starts a fresh game.
  return <PlayScreen key={`${game.id}-${n}`} gameId={game.id} level={n} />;
}

import type { GameMeta } from "./games";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./site";

/** One-sentence summary of a game for meta descriptions and structured data. */
export function gameDescription(game: GameMeta) {
  const worlds = game.concepts.map((c) => c.title.toLowerCase()).join(", ");
  return `${game.tagline} ${game.levels} levels across ${game.concepts.length} worlds (${worlds}). Free to play in your browser, no sign-up.`;
}

export function gameSchema(game: GameMeta) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    "@id": `${SITE_URL}/game/${game.id}#game`,
    name: game.name,
    url: `${SITE_URL}/game/${game.id}`,
    description: gameDescription(game),
    genre: ["Puzzle", game.category],
    gamePlatform: "Web browser",
    applicationCategory: "Game",
    operatingSystem: "Any",
    playMode: "SinglePlayer",
    inLanguage: "en",
    isAccessibleForFree: true,
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}

export function siteSchema(games: GameMeta[]) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${SITE_NAME} games`,
      numberOfItems: games.length,
      itemListElement: games.map((g, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}/game/${g.id}`,
        name: g.name,
      })),
    },
  ];
}

import { GAMES, TOTAL_LEVELS } from "./games";

/** Live deployment; used when no site URL is configured so canonical URLs never point at localhost. */
const PRODUCTION_URL = "https://mind-arcade-nine.vercel.app";

// An explicit NEXT_PUBLIC_SITE_URL wins, then the production domain Vercel exposes at build time
// (it follows a custom domain automatically), then the known live URL.
const vercelProductionHost =
  process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Public origin for canonical URLs, the sitemap and robots.txt. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelProductionHost ? `https://${vercelProductionHost}` : PRODUCTION_URL)
).replace(/\/$/, "");

export const SITE_NAME = "Mind Arcade";
export const SITE_TITLE = `${SITE_NAME} — ${GAMES.length} free brain games with ${TOTAL_LEVELS} levels`;
export const SITE_DESCRIPTION = `Play ${GAMES.length} free brain-training puzzle games in your browser — ${GAMES.map((g) => g.name).join(", ")} — with ${TOTAL_LEVELS} levels that add a new rule every world.`;

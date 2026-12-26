import { CODECHEF } from "../data/codechef";

type CodeChefStat = (typeof CODECHEF.stats)[number];

interface CodeChefStatsResult {
  live: boolean;
  stats: CodeChefStat[];
}

const API = `https://codechef-stats-api-two.vercel.app/${CODECHEF.handle}`;

const getStars = (rating: number) =>
  [1400, 1600, 1800, 2000, 2200, 2500].filter((minimum) => rating >= minimum)
    .length + 1;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const isPositiveNumber = (value: unknown): value is number =>
  typeof value === "number" && value > 0;

export async function getCodechefStats(): Promise<CodeChefStatsResult> {
  const fallback: CodeChefStatsResult = { live: false, stats: CODECHEF.stats };

  try {
    const response = await fetch(API, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.error(
        `CodeChef stats request failed with HTTP ${response.status}`,
      );
      return fallback;
    }

    const payload: unknown = await response.json();
    const data =
      isRecord(payload) && isRecord(payload.data) ? payload.data : null;
    const { currentRating, totalContests, totalSolved } = data ?? {};

    if (
      !isPositiveNumber(currentRating) ||
      !isPositiveNumber(totalContests) ||
      !isPositiveNumber(totalSolved)
    ) {
      console.error("CodeChef stats response had an invalid data shape");
      return fallback;
    }

    const liveValues: Record<string, string> = {
      Rating: String(currentRating),
      Stars: `${getStars(currentRating)}★`,
      Contests: String(totalContests),
      "Problems solved": String(totalSolved),
    };

    return {
      live: true,
      stats: CODECHEF.stats.map((stat) => ({
        ...stat,
        value: liveValues[stat.label] ?? stat.value,
      })),
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn("CodeChef stats unavailable; using fallback:", message);
    return fallback;
  }
}

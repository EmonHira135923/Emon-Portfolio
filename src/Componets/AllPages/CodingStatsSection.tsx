import { CODECHEF } from "../../data/codechef";
import type { IconType } from "react-icons";
import { SiCodechef, SiCodeforces } from "react-icons/si";

const HANDLE = "Emon_135923";
const PROFILE = `https://codeforces.com/profile/${HANDLE}`;

interface User {
  rating?: number;
  maxRating?: number;
  rank?: string;
}

interface Submission {
  id: number;
  contestId?: number;
  verdict?: string | null;
  programmingLanguage: string;
  problem: { contestId?: number; index: string; name: string };
}

interface Platform {
  name: string;
  handle: string;
  profile: string;
  note: string;
  icon: IconType;
  rating: number | string;
  maxRating: number | string;
  badge: string;
  contests: number;
  solved: number;
  recent: {
    id: number;
    name: string;
    language: string;
    result: string;
    url: string;
  }[];
}

class CodeforcesApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CodeforcesApiError";
  }
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const isUser = (value: unknown): value is User =>
  isRecord(value) &&
  (value.rating === undefined || typeof value.rating === "number") &&
  (value.maxRating === undefined || typeof value.maxRating === "number") &&
  (value.rank === undefined || typeof value.rank === "string");

const isUserList = (value: unknown): value is User[] =>
  Array.isArray(value) && value.every(isUser);

const isSubmission = (value: unknown): value is Submission => {
  if (!isRecord(value) || !isRecord(value.problem)) return false;

  return (
    typeof value.id === "number" &&
    (value.contestId === undefined || typeof value.contestId === "number") &&
    (value.verdict === undefined ||
      value.verdict === null ||
      typeof value.verdict === "string") &&
    typeof value.programmingLanguage === "string" &&
    (value.problem.contestId === undefined ||
      typeof value.problem.contestId === "number") &&
    typeof value.problem.index === "string" &&
    typeof value.problem.name === "string"
  );
};

const isSubmissionList = (value: unknown): value is Submission[] =>
  Array.isArray(value) && value.every(isSubmission);

const isContestList = (value: unknown): value is unknown[] =>
  Array.isArray(value);

async function cf<T>(
  path: string,
  isResult: (value: unknown) => value is T,
): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`https://codeforces.com/api/${path}`, {
      next: { revalidate: 3600 },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown network error";
    throw new CodeforcesApiError(`Codeforces request failed: ${message}`);
  }

  if (!response.ok) {
    throw new CodeforcesApiError(
      `Codeforces request failed with HTTP ${response.status}`,
    );
  }

  let payload: unknown;

  try {
    payload = await response.json();
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Invalid JSON response";
    throw new CodeforcesApiError(`Codeforces response could not be read: ${message}`);
  }

  if (
    !isRecord(payload) ||
    payload.status !== "OK" ||
    !isResult(payload.result)
  ) {
    const message =
      isRecord(payload) && typeof payload.comment === "string"
        ? payload.comment
        : "Codeforces returned an invalid response";
    throw new CodeforcesApiError(message);
  }

  return payload.result;
}

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 2100));

async function getCodeforces(): Promise<Platform | null> {
  try {
    const [user] = await cf(
      `user.info?handles=${encodeURIComponent(HANDLE)}`,
      isUserList,
    );
    if (!user) {
      throw new CodeforcesApiError("Codeforces returned no user profile");
    }

    await wait();
    const submissions = await cf<Submission[]>(
      `user.status?handle=${encodeURIComponent(HANDLE)}`,
      isSubmissionList,
    );
    await wait();
    const contests = await cf<unknown[]>(
      `user.rating?handle=${encodeURIComponent(HANDLE)}`,
      isContestList,
    );

    const solved = new Set(
      submissions
        .filter(
          (submission) =>
            submission.verdict === "OK" &&
            submission.problem.contestId !== undefined,
        )
        .map(
          (submission) =>
            `${submission.problem.contestId}-${submission.problem.index}`,
        ),
    );

    return {
      name: "Codeforces",
      handle: HANDLE,
      profile: PROFILE,
      note: "Live data, refreshed hourly",
      icon: SiCodeforces,
      rating: user.rating ?? "Unrated",
      maxRating: user.maxRating ?? "Unrated",
      badge: user.rank ?? "Unrated",
      contests: contests.length,
      solved: solved.size,
      recent: submissions.slice(0, 5).map((submission) => ({
        id: submission.id,
        name: submission.problem.name,
        language: submission.programmingLanguage,
        result:
          submission.verdict === "OK"
            ? "Accepted"
            : (submission.verdict ?? "testing").replace(/_/g, " ").toLowerCase(),
        url:
          submission.contestId === undefined
            ? PROFILE
            : `https://codeforces.com/contest/${submission.contestId}/submission/${submission.id}`,
      })),
    };
  } catch (error) {
    if (!(error instanceof CodeforcesApiError)) throw error;

    console.error("Could not load Codeforces stats:", error.message);
    return null;
  }
}

const codechef: Platform = {
  ...CODECHEF,
  name: "CodeChef",
  handle: CODECHEF.handle,
  note: `Last updated: ${CODECHEF.updatedOn}`,
  icon: SiCodechef,
};

const PlatformCard = ({ platform }: { platform: Platform }) => {
  const Icon = platform.icon;
  const stats = [
    { label: "Current rating", value: platform.rating },
    { label: "Max rating", value: platform.maxRating },
    { label: "Badge", value: platform.badge },
    { label: "Contests", value: platform.contests },
    { label: "Problems solved", value: platform.solved },
  ];

  return (
    <article className="min-w-0 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6">
      <header className="flex min-w-0 flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-xl font-bold text-white">{platform.name}</h3>
          <p className="mt-1 text-sm text-white/40">{platform.note}</p>
        </div>
        <a
          href={platform.profile}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${platform.name} profile for ${platform.handle}`}
          className="inline-flex min-h-11 max-w-full min-w-0 items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-bold text-white/75 transition-colors duration-200 hover:border-cyan-400/30 hover:bg-cyan-500/[0.08] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
        >
          <Icon aria-hidden="true" className="shrink-0 text-cyan-400" />
          <span className="min-w-0 break-all">{platform.handle}</span>
        </a>
      </header>

      <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map(({ label, value }) => (
          <div
            key={label}
            className="min-w-0 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3"
          >
            <dt className="text-xs text-white/40">{label}</dt>
            <dd className="mt-1 break-words text-xl font-bold capitalize text-white">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <h4 className="mt-6 font-semibold text-white">Recent submissions</h4>
      <ul className="mt-2 divide-y divide-white/[0.08]">
        {platform.recent.map((submission) => (
          <li
            key={submission.id}
            className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-1 py-3 text-sm sm:grid-cols-[minmax(0,1fr)_auto_auto]"
          >
            <a
              href={submission.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-w-0 [overflow-wrap:anywhere] text-white hover:text-cyan-300"
            >
              {submission.name}
            </a>
            <span className="text-right text-xs text-white/40 sm:text-sm">
              {submission.language}
            </span>
            <SubmissionResult result={submission.result} />
          </li>
        ))}
      </ul>
    </article>
  );
};

const SubmissionResult = ({ result }: { result: string }) => {
  const normalizedResult =
    result.charAt(0).toUpperCase() + result.slice(1).toLowerCase();
  const color =
    normalizedResult === "Accepted" ? "text-emerald-400" : "text-rose-400";

  return (
    <span className={`col-span-2 capitalize ${color} sm:col-span-1 sm:text-right`}>
      {normalizedResult}
    </span>
  );
};

const CodingStatsSection = async () => {
  const codeforces = await getCodeforces();
  const platforms = codeforces ? [codeforces, codechef] : [codechef];

  return (
    <section
      id="coding-stats"
      className="relative scroll-mt-24 overflow-hidden bg-[#050508] px-6 py-24 sm:px-10 md:py-32 md:px-16 lg:px-24 xl:px-32"
    >
      <div className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-cyan-500/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-16 -right-20 h-80 w-80 rounded-full bg-purple-500/[0.07] blur-[120px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        <div className="mb-10 flex items-center gap-3 md:mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-white/30 md:text-sm">
            Competitive Programming
          </span>
          <span className="h-px flex-1 bg-white/[0.06]" />
        </div>

        <div className="mb-10 max-w-3xl md:mb-12">
          <h2 className="text-4xl font-black tracking-tighter text-white sm:text-5xl md:text-6xl">
            My online judge journey
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/40 sm:text-base">
            Data from Codeforces and CodeChef.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {platforms.map((platform) => (
            <PlatformCard key={platform.name} platform={platform} />
          ))}
        </div>

        {!codeforces && (
          <p className="mt-4 text-sm text-white/45">
            Codeforces stats are unavailable right now.
          </p>
        )}
      </div>
    </section>
  );
};

export default CodingStatsSection;

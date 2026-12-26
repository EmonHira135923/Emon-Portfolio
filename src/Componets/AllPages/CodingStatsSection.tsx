import { CODECHEF } from "../../data/codechef";
import { getCodechefStats } from "../../lib/codechef";
import { FiActivity, FiExternalLink } from "react-icons/fi";

const HANDLE = "Emon_135923";
const PROFILE = `https://codeforces.com/profile/${HANDLE}`;

interface User {
  rating?: number;
  maxRating?: number;
  rank?: string;
}

interface Submission {
  id: number;
  creationTimeSeconds: number;
  verdict?: string | null;
  programmingLanguage: string;
  problem: { contestId?: number; index: string; name: string };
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
  (value.maxRating === undefined || typeof value.maxRating === "number");

const isUserList = (value: unknown): value is User[] =>
  Array.isArray(value) && value.every(isUser);

const isSubmission = (value: unknown): value is Submission => {
  if (!isRecord(value) || !isRecord(value.problem)) return false;

  return (
    typeof value.id === "number" &&
    typeof value.creationTimeSeconds === "number" &&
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

async function getStats() {
  try {
    const [user] = await cf(
      `user.info?handles=${encodeURIComponent(HANDLE)}`,
      isUserList,
    );
    if (!user) {
      throw new CodeforcesApiError("Codeforces returned no user profile");
    }

    await new Promise<void>((resolve) => setTimeout(resolve, 2100));
    const submissions = await cf(
      `user.status?handle=${encodeURIComponent(HANDLE)}`,
      isSubmissionList,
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

    return { user, submissions, solved: solved.size };
  } catch (error) {
    if (!(error instanceof CodeforcesApiError)) throw error;

    console.error("Could not load Codeforces stats:", error.message);
    return null;
  }
}

const CodingStatsSection = async () => {
  const [data, codechef] = await Promise.all([
    getStats(),
    getCodechefStats(),
  ]);

  const stats = data
    ? [
        { label: "Current rating", value: data.user.rating ?? "Unrated" },
        { label: "Max rating", value: data.user.maxRating ?? "Unrated" },
        { label: "Problems solved", value: data.solved },
        { label: "Submissions", value: data.submissions.length },
      ]
    : [];

  return (
    <section
      id="coding-stats"
      className="relative scroll-mt-24 overflow-hidden bg-[#050508] px-6 py-20 sm:px-10 md:py-28 lg:px-24"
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
          <FiActivity className="text-xl text-cyan-400 md:text-2xl" />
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

        <h3 className="flex items-center gap-2 text-lg font-bold text-white sm:text-xl">
          Codeforces
        </h3>
        {data ? (
          <>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {stats.map(({ label, value }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition-colors duration-200 hover:border-cyan-400/20 sm:p-5"
                >
                  <p className="text-xs text-white/40 sm:text-sm">{label}</p>
                  <p className="mt-2 break-words text-2xl font-bold text-white sm:text-3xl">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 sm:mt-5 sm:p-5">
              <h3 className="font-semibold text-white">
                Recent submissions
              </h3>
              <ul className="mt-3 divide-y divide-white/[0.06]">
                {data.submissions.slice(0, 5).map((submission) => (
                  <li
                    key={submission.id}
                    className="grid gap-1 py-3 text-sm sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:items-center sm:gap-4"
                  >
                    <span className="break-words text-white">
                      {submission.problem.name}
                    </span>
                    <span className="text-xs text-white/40 sm:text-sm">
                      {submission.programmingLanguage} ·{" "}
                      {new Date(
                        submission.creationTimeSeconds * 1000,
                      ).toLocaleDateString("en-GB", {
                        timeZone: "Asia/Dhaka",
                      })}
                    </span>
                    <span className="capitalize text-cyan-300 sm:text-right">
                      {submission.verdict === "OK"
                        ? "Accepted"
                        : (submission.verdict ?? "testing")
                            .replace(/_/g, " ")
                            .toLowerCase()}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : (
          <p className="mt-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 text-sm text-white/45">
            Live stats are unavailable right now.
          </p>
        )}

        <a
          href={PROFILE}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white/75 transition-colors duration-200 hover:border-cyan-400/30 hover:bg-cyan-500/[0.12] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
        >
          View Codeforces profile
          <FiExternalLink aria-hidden="true" />
        </a>

        <div className="mt-12 border-t border-white/[0.06] pt-10">
          <h3 className="text-lg font-bold text-white sm:text-xl">CodeChef</h3>
          <p className="mt-1 text-sm text-white/40">
            {codechef.live
              ? "Live data, refreshed hourly"
              : `Last updated: ${CODECHEF.updatedOn}`}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {codechef.stats.map(({ label, value }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition-colors duration-200 hover:border-cyan-400/20 sm:p-5"
              >
                <p className="text-xs text-white/40 sm:text-sm">{label}</p>
                <p className="mt-2 break-words text-2xl font-bold text-white sm:text-3xl">
                  {value}
                </p>
              </div>
            ))}
          </div>
          <ul className="mt-4 flex flex-wrap gap-2">
            {CODECHEF.badges.map((badge) => (
              <li
                key={badge}
                className="rounded-lg border border-[#26324B] bg-[#131C31] px-3 py-2 text-sm text-[#F1F5F9]"
              >
                {badge}
              </li>
            ))}
          </ul>
          <a
            href={CODECHEF.profile}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white/75 transition-colors duration-200 hover:border-cyan-400/30 hover:bg-cyan-500/[0.12] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            View CodeChef profile
            <FiExternalLink aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CodingStatsSection;

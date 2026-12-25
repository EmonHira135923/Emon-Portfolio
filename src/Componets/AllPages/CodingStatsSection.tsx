import { CODECHEF } from "../../data/codechef";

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
  const data = await getStats();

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
      className="scroll-mt-24 bg-[#0B1120] px-6 py-20 sm:px-10 lg:px-24"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-semibold text-[#60A5FA]">
          Competitive Programming
        </p>
        <h2 className="text-3xl font-bold text-[#F1F5F9] sm:text-4xl">
          My online judge journey
        </h2>
        <p className="mt-4 text-[#94A3B8]">
          Codeforces data is live. CodeChef data is updated manually.
        </p>

        <h3 className="mt-8 text-xl font-semibold text-[#F1F5F9]">
          Codeforces
        </h3>
        {data ? (
          <>
            <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {stats.map(({ label, value }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-[#26324B] bg-[#131C31] p-5"
                >
                  <p className="text-sm text-[#94A3B8]">{label}</p>
                  <p className="mt-2 text-3xl font-bold text-[#F1F5F9]">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-[#26324B] bg-[#131C31] p-5">
              <h3 className="font-semibold text-[#F1F5F9]">
                Recent submissions
              </h3>
              <ul className="mt-3 divide-y divide-[#26324B]">
                {data.submissions.slice(0, 5).map((submission) => (
                  <li
                    key={submission.id}
                    className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                  >
                    <span className="text-[#F1F5F9]">
                      {submission.problem.name}
                    </span>
                    <span className="text-[#94A3B8]">
                      {submission.programmingLanguage} ·{" "}
                      {new Date(
                        submission.creationTimeSeconds * 1000,
                      ).toLocaleDateString("en-GB", {
                        timeZone: "Asia/Dhaka",
                      })}
                    </span>
                    <span className="capitalize text-[#60A5FA]">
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
          <p className="mt-8 text-[#94A3B8]">
            Live stats are unavailable right now.
          </p>
        )}

        <a
          href={PROFILE}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block rounded-[10px] bg-[#2563EB] px-5 py-3 font-semibold text-white hover:bg-[#1D4ED8]"
        >
          View Codeforces profile
        </a>

        <h3 className="mt-12 text-xl font-semibold text-[#F1F5F9]">
          CodeChef
        </h3>
        <p className="mt-1 text-sm text-[#94A3B8]">
          Last updated: {CODECHEF.updatedOn}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {CODECHEF.stats.map(({ label, value }) => (
            <div
              key={label}
              className="rounded-2xl border border-[#26324B] bg-[#131C31] p-5"
            >
              <p className="text-sm text-[#94A3B8]">{label}</p>
              <p className="mt-2 text-3xl font-bold text-[#F1F5F9]">{value}</p>
            </div>
          ))}
        </div>
        <a
          href={CODECHEF.profile}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block rounded-[10px] bg-[#2563EB] px-5 py-3 font-semibold text-white hover:bg-[#1D4ED8]"
        >
          View CodeChef profile
        </a>
      </div>
    </section>
  );
};

export default CodingStatsSection;

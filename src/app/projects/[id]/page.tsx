import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiExternalLink, FiGithub } from "react-icons/fi";
import { PROJECT_CATEGORIES } from "../../../data/projects";

const PROJECTS = PROJECT_CATEGORIES.flatMap((category) => category.projects);

export function generateStaticParams() {
  return PROJECTS.map(({ id }) => ({ id }));
}

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { id } = await params;
  const project = PROJECTS.find((item) => item.id === id);

  if (!project) {
    notFound();
  }

  const hasSuggestedNotes = project.detailNotesSource === "suggested";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050508]">
      <div className="pointer-events-none absolute left-[-10%] top-0 h-[500px] w-[500px] rounded-full bg-cyan-500/[0.06] blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-[-8%] h-[450px] w-[450px] rounded-full bg-purple-600/[0.06] blur-[130px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pb-24 pt-28 sm:px-10 md:px-16 md:pt-36">
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-white/50 transition-colors hover:text-cyan-300"
        >
          <FiArrowLeft aria-hidden="true" />
          All Projects
        </Link>

        <article className="overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025]">
          <div className="relative aspect-video w-full bg-white/[0.03]">
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover"
            />
          </div>

          <div className="space-y-10 p-6 sm:p-8 md:p-12">
            <header className="space-y-5">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
                Project Details
              </p>
              <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
                {project.title}
              </h1>
              <p className="max-w-3xl text-sm leading-relaxed text-white/55 sm:text-base md:text-lg">
                {project.fullDescription}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                {project.liveLink ? (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 px-5 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
                  >
                    Live Project <FiExternalLink aria-hidden="true" />
                  </a>
                ) : null}
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-bold text-white/75 transition-colors hover:border-cyan-400/30 hover:text-white"
                >
                  GitHub Repository <FiGithub aria-hidden="true" />
                </a>
              </div>
            </header>

            <section aria-labelledby="tech-stack-heading">
              <h2
                id="tech-stack-heading"
                className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white/40"
              >
                Tech Stack
              </h2>
              <ul className="flex flex-wrap gap-2">
                {project.techStack.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-lg border border-cyan-400/15 bg-cyan-500/[0.06] px-3 py-2 text-sm font-semibold text-cyan-100/80"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </section>

            <div className="grid gap-8 md:grid-cols-2">
              <section aria-labelledby="challenges-heading">
                <h2
                  id="challenges-heading"
                  className="mb-4 text-xl font-bold text-white"
                >
                  {hasSuggestedNotes
                    ? "Potential Technical Challenges"
                    : "Challenges"}
                </h2>
                {hasSuggestedNotes ? (
                  <p className="mb-4 text-sm leading-relaxed text-white/40">
                    These are suggestions based on the project scope, not
                    owner-provided accounts of personal experience.
                  </p>
                ) : null}
                <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-white/55 sm:text-base">
                  {project.challenges?.map((challenge) => (
                    <li key={challenge}>{challenge}</li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="improvements-heading">
                <h2
                  id="improvements-heading"
                  className="mb-4 text-xl font-bold text-white"
                >
                  {hasSuggestedNotes
                    ? "Suggested Future Improvements"
                    : "Future Improvements"}
                </h2>
                <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-white/55 sm:text-base">
                  {project.futureImprovements?.map((improvement) => (
                    <li key={improvement}>{improvement}</li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}

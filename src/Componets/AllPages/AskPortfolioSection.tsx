import { FiTerminal } from "react-icons/fi";
import { BLOG_STORIES } from "../../data/blog";
import { EDUCATION } from "../../data/education";
import { PROJECT_CATEGORIES } from "../../data/projects";
import { SKILLS } from "../../data/skills";
import AskPortfolioTerminal, {
  type PortfolioQuestion,
} from "./AskPortfolioTerminal";

const categories = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "tools", label: "Tools" },
] as const;

const questions: PortfolioQuestion[] = [
  {
    id: "skills",
    label: "My skills",
    command: "skills --list",
    lines: categories.map(({ id, label }) => {
      const skills = SKILLS.filter((skill) => skill.category === id)
        .map((skill) => skill.label)
        .join(", ");
      return `${label}: ${skills}`;
    }),
  },
  {
    id: "projects",
    label: "My projects",
    command: "projects --list",
    lines: PROJECT_CATEGORIES.flatMap(({ projects }) =>
      projects.map(
        ({ title, techStack }) => `${title} — ${techStack.join(", ")}`,
      ),
    ),
  },
  {
    id: "education",
    label: "My education",
    command: "education --list",
    lines: EDUCATION.map(
      ({ level, institution, year }) => `${level} — ${institution} — ${year}`,
    ),
  },
  {
    id: "blog",
    label: "My blog",
    command: "blog --list",
    lines: BLOG_STORIES.map(({ title, excerpt }) => `${title} — ${excerpt}`),
  },
];

const AskPortfolioSection = () => (
  <section
    id="ask-portfolio"
    className="relative scroll-mt-24 bg-[#050508] px-6 py-20 sm:px-10 md:px-16 md:py-28 lg:px-24 xl:px-32"
  >
    <div className="mx-auto max-w-[1400px]">
      <div className="mb-8 max-w-2xl">
        <div className="mb-4 flex items-center gap-3">
          <FiTerminal className="text-xl text-cyan-400" />
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
            Ask the Portfolio
          </span>
        </div>
        <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl">
          Explore my work
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-white/40 sm:text-base">
          Choose a prompt to explore information from the skills, projects,
          education, and blog data on this portfolio.
        </p>
      </div>
      <AskPortfolioTerminal questions={questions} />
    </div>
  </section>
);

export default AskPortfolioSection;

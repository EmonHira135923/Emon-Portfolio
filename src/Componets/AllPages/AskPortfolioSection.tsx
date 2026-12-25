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
    label: "Skills",
    question: "What are your skills?",
    items: categories.map(({ id, label }) => ({
      title: label,
      tags: SKILLS.filter((skill) => skill.category === id).map(
        (skill) => skill.label,
      ),
    })),
  },
  {
    id: "projects",
    label: "Projects",
    question: "What have you built?",
    items: PROJECT_CATEGORIES.flatMap(({ projects }) =>
      projects.map(({ title, techStack }) => ({
        title,
        tags: [...techStack],
      })),
    ),
  },
  {
    id: "education",
    label: "Education",
    question: "Where did you study?",
    items: EDUCATION.map(({ level, institution, year }) => ({
      title: level,
      text: `${institution} · ${year}`,
    })),
  },
  {
    id: "blog",
    label: "Blog",
    question: "What is your story?",
    items: BLOG_STORIES.map(({ title, excerpt }) => ({
      title,
      text: excerpt,
    })),
  },
];

const AskPortfolioSection = () => (
  <section
    id="ask-portfolio"
    className="scroll-mt-24 bg-[#0B1120] px-6 py-20 sm:px-10 lg:px-24"
  >
    <div className="mx-auto max-w-6xl">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="mb-3 text-sm font-semibold text-[#60A5FA]">
          Ask the Portfolio
        </p>
        <h2 className="text-3xl font-bold text-[#F1F5F9] sm:text-4xl">
          What would you like to know?
        </h2>
        <p className="mt-4 text-[#94A3B8]">
          Pick a question to learn about my skills, projects, education and
          journey.
        </p>
      </div>
      <AskPortfolioTerminal questions={questions} />
    </div>
  </section>
);

export default AskPortfolioSection;
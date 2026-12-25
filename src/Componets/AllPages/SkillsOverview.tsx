// SkillsOverview.jsx
import { FiCode, FiGrid, FiServer, FiTool } from "react-icons/fi";
import type { Skill } from "../../data/types";
import { getSkillIcon } from "../../lib/skillIcons";
import { SKILLS } from "../../data/skills";

const SectionLabel = ({ icon, text }: { icon: React.ReactNode; text: string }) => (
  <div className="flex items-center gap-3 mb-10 md:mb-14">
    <span className="text-cyan-400 text-xl md:text-2xl">{icon}</span>
    <span className="text-xs md:text-sm font-bold tracking-[0.25em] uppercase text-white/30">
      {text}
    </span>
    <span className="flex-1 h-px bg-white/[0.06]" />
  </div>
);

const SkillOverviewCard = ({ icon, label, color, desc }: Skill) => (
  <div
    className="
      flex flex-col gap-3
      p-5 md:p-6
      rounded-2xl
      border border-white/[0.07] bg-white/[0.025]
      hover:border-cyan-400/25 hover:bg-cyan-500/[0.06]
      hover:scale-[1.025]
      transition-all duration-200 group
    "
  >
    <div className="flex items-center gap-3">
      <span
        className={`text-3xl md:text-4xl ${color} group-hover:scale-110 transition-transform duration-200`}
      >
        {getSkillIcon(icon)}
      </span>
      <span className="text-white/85 text-base md:text-[17px] font-semibold tracking-wide">
        {label}
      </span>
    </div>
    <p className="text-white/35 text-sm md:text-[15px] leading-relaxed">
      {desc}
    </p>
  </div>
);

const SKILL_GROUPS = [
  { category: "frontend", label: "Frontend", icon: <FiCode /> },
  { category: "backend", label: "Backend", icon: <FiServer /> },
  { category: "tools", label: "Tools", icon: <FiTool /> },
] as const;

const SkillsOverview = () => {
  return (
    <div>
      <SectionLabel icon={<FiGrid />} text="Skills Overview" />
      <div className="space-y-10 md:space-y-14">
        {SKILL_GROUPS.map(({ category, label, icon }) => {
          const skills = SKILLS.filter((skill) => skill.category === category);

          return (
            <section key={category} aria-label={`${label} skills`}>
              <div className="mb-4 flex items-center gap-3">
                <span className="text-cyan-400 text-lg">{icon}</span>
                <h3 className="text-white/75 text-sm md:text-base font-bold tracking-widest uppercase">
                  {label}
                </h3>
                <span className="rounded-full border border-white/[0.08] px-2.5 py-0.5 text-xs text-white/35">
                  {skills.length}
                </span>
                <span className="h-px flex-1 bg-white/[0.06]" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">
                {skills.map((skill) => (
                  <SkillOverviewCard key={skill.id} {...skill} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

export default SkillsOverview;

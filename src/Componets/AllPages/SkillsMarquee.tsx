import type { Skill } from "../../data/types";
import { getSkillIcon } from "../../lib/skillIcons";
import { SKILLS } from "../../data/skills";

const SkillCard = ({ icon, label, color }: Skill) => (
  <div className="flex-shrink-0 flex items-center gap-3 px-4 py-3 sm:px-5 sm:py-3.5 md:px-6 md:py-4 rounded-xl border border-white/[0.07] bg-white/[0.03] hover:border-cyan-400/25 hover:bg-cyan-500/[0.06] transition-all duration-200 group mx-2 md:mx-2.5">
    <span className={`text-2xl sm:text-3xl md:text-4xl ${color} group-hover:scale-110 transition-transform duration-200`}>
      {getSkillIcon(icon)}
    </span>
    <span className="text-white/50 text-sm sm:text-base md:text-[17px] font-semibold tracking-wide group-hover:text-white/85 transition-colors duration-200 whitespace-nowrap">
      {label}
    </span>
  </div>
);

const SkillsMarquee = () => {
  const skills = SKILLS;
  const doubled = [...skills, ...skills];

  return (
    <div className="w-full overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-r from-[#050508] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 md:w-28 bg-gradient-to-l from-[#050508] to-transparent z-10 pointer-events-none" />
          <div className="flex mb-3 md:mb-4" style={{ animation: "marquee-left 35s linear infinite" }}>
            {doubled.map((skill, index) => (
              <SkillCard key={`r1-${index}`} {...skill} />
            ))}
          </div>
          <div className="flex" style={{ animation: "marquee-right 35s linear infinite" }}>
            {[...doubled].reverse().map((skill, index) => (
              <SkillCard key={`r2-${index}`} {...skill} />
            ))}
          </div>
      <style>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};

export default SkillsMarquee;

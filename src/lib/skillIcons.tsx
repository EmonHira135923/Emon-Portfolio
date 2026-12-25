import type { ReactNode } from "react";
import { FaCss3Alt } from "react-icons/fa";
import { FiCode } from "react-icons/fi";
import {
  PiMicrosoftExcelLogo,
  PiMicrosoftPowerpointLogo,
  PiMicrosoftWordLogo,
} from "react-icons/pi";
import {
  SiC,
  SiCplusplus,
  SiPython,
  SiPhp,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiMongodb,
  SiTypescript,
  SiPostgresql,
  SiDrizzle,
  SiFirebase,
  SiGit,
  SiGithub,
  SiCanva,
  SiNotion,
  SiCodeforces,
  SiCodechef,
  SiLeetcode,
  SiHackerrank,
} from "react-icons/si";

const ICONS: Record<string, ReactNode> = {
  c: <SiC />,
  cpp: <SiCplusplus />,
  oop: <FiCode />,
  python: <SiPython />,
  php: <SiPhp />,
  javascript: <SiJavascript />,
  typescript: <SiTypescript />,
  html: <SiHtml5 />,
  css: <FaCss3Alt />,
  tailwind: <SiTailwindcss />,
  react: <SiReact />,
  nextjs: <SiNextdotjs />,
  node: <SiNodedotjs />,
  mongodb: <SiMongodb />,
  postgresql: <SiPostgresql />,
  drizzle: <SiDrizzle />,
  firebase: <SiFirebase />,
  git: <SiGit />,
  github: <SiGithub />,
  canva: <SiCanva />,
  notion: <SiNotion />,
  excel: <PiMicrosoftExcelLogo />,
  word: <PiMicrosoftWordLogo />,
  powerpoint: <PiMicrosoftPowerpointLogo />,
  codeforces: <SiCodeforces />,
  codechef: <SiCodechef />,
  leetcode: <SiLeetcode />,
  hackerrank: <SiHackerrank />,
};

export function getSkillIcon(icon: string): ReactNode {
  return ICONS[icon] ?? null;
}

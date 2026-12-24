import type { Skill } from "../types";

export const SKILLS: Skill[] = [
  { id: "c", icon: "c", label: "C", color: "text-blue-400", category: "backend", desc: "Foundation of systems programming. Builds understanding of memory management, pointers, and low-level computer operation." },
  { id: "cpp", icon: "cpp", label: "C++", color: "text-blue-500", category: "backend", desc: "Used with object-oriented programming and the STL for competitive programming and high-performance systems." },
  { id: "python", icon: "python", label: "Python", color: "text-yellow-400", category: "backend", desc: "Used for rapid development, automation, data analysis, Machine Learning and AI." },
  { id: "php", icon: "php", label: "PHP", color: "text-indigo-400", category: "backend", desc: "Server-side web programming used by Laravel and WordPress-driven systems." },
  { id: "javascript", icon: "javascript", label: "JavaScript", color: "text-yellow-300", category: "frontend", desc: "Essential for interactive browser interfaces, APIs and full-stack applications." },
  { id: "html", icon: "html", label: "HTML5", color: "text-orange-400", category: "frontend", desc: "Provides the semantic structure of webpages." },
  { id: "css", icon: "css", label: "CSS3", color: "text-sky-400", category: "frontend", desc: "Provides styling, layouts, responsiveness and visual animation." },
  { id: "tailwind", icon: "tailwind", label: "Tailwind CSS", color: "text-cyan-400", category: "frontend", desc: "Utility-first CSS framework for rapidly building custom interfaces." },
  { id: "react", icon: "react", label: "React", color: "text-cyan-300", category: "frontend", desc: "Component-driven UI library for dynamic web interfaces." },
  { id: "nextjs", icon: "nextjs", label: "Next.js", color: "text-white", category: "frontend", desc: "Full-stack React framework with routing, rendering and server capabilities." },
  { id: "node", icon: "node", label: "Node.js", color: "text-green-400", category: "backend", desc: "JavaScript server runtime for APIs and real-time applications." },
  { id: "mongodb", icon: "mongodb", label: "MongoDB", color: "text-green-500", category: "backend", desc: "Document database for flexible JSON-like application data." },
  { id: "laravel", icon: "laravel", label: "Laravel", color: "text-red-400", category: "backend", desc: "PHP framework for authentication, routing and backend APIs." },
  { id: "firebase", icon: "firebase", label: "Firebase", color: "text-amber-400", category: "backend", desc: "Backend-as-a-service platform with authentication, database and hosting." },
  { id: "git", icon: "git", label: "Git", color: "text-orange-500", category: "tools", desc: "Distributed version control for tracking and collaborating on code." },
  { id: "github", icon: "github", label: "GitHub", color: "text-white", category: "tools", desc: "Code hosting, open source collaboration and team workflows." },
  { id: "canva", icon: "canva", label: "Canva", color: "text-cyan-500", category: "tools", desc: "Design tool for graphics and presentations." },
  { id: "notion", icon: "notion", label: "Notion", color: "text-white", category: "tools", desc: "Workspace for notes, planning and documentation." },
  { id: "excel", icon: "excel", label: "Excel", color: "text-green-400", category: "tools", desc: "Spreadsheet tool for data analysis and workflow automation." },
  { id: "word", icon: "word", label: "Word", color: "text-blue-400", category: "tools", desc: "Word processor for reports and documentation." },
  { id: "powerpoint", icon: "powerpoint", label: "PowerPoint", color: "text-orange-500", category: "tools", desc: "Presentation tool for slides, charts and visual explanations." },
  { id: "codeforces", icon: "codeforces", label: "Codeforces", color: "text-orange-400", category: "tools", desc: "Competitive programming platform for contests and algorithm practice." },
  { id: "codechef", icon: "codechef", label: "CodeChef", color: "text-amber-500", category: "tools", desc: "Global competitive programming community with contests and coding challenges." },
  { id: "leetcode", icon: "leetcode", label: "LeetCode", color: "text-yellow-400", category: "tools", desc: "Platform for algorithm practice and technical interview preparation." },
  { id: "hackerrank", icon: "hackerrank", label: "HackerRank", color: "text-green-400", category: "tools", desc: "Platform for programming practice, contests and technical interviews." }
];

import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import type { BlogStory } from "../../data/types";

const BlogCard = ({ story }: { story: BlogStory }) => (
  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/25 hover:bg-cyan-500/[0.035]">
    <div className="mb-5 flex flex-wrap gap-2">
      {story.tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-cyan-400/15 bg-cyan-500/[0.06] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-300/80"
        >
          {tag}
        </span>
      ))}
    </div>
    <h2 className="text-xl md:text-2xl font-black tracking-tight text-white">
      {story.title}
    </h2>
    <p className="mt-4 flex-1 text-sm md:text-base leading-relaxed text-white/40">
      {story.excerpt}
    </p>
    <Link
      href={`/blog/${story.id}`}
      className="mt-7 inline-flex w-fit items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-bold text-white/70 transition-colors hover:border-cyan-400/25 hover:text-cyan-300"
    >
      Read Story
      <FiArrowUpRight className="text-base" />
    </Link>
  </article>
);

export default BlogCard;

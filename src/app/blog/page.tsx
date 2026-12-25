import type { Metadata } from "next";
import BlogCard from "../../Componets/AllPages/BlogCard";
import { BLOG_STORIES } from "../../data/blog";

export const metadata: Metadata = {
  title: "Blog | Emon Hossain Hira",
  description:
    "Personal stories about learning software development and studying computer science.",
};

export default function BlogPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050508]">
      <div className="pointer-events-none absolute left-[-10%] top-0 h-[500px] w-[500px] rounded-full bg-cyan-500/[0.05] blur-[140px]" />
      <div className="pointer-events-none absolute right-[-8%] top-1/3 h-[450px] w-[450px] rounded-full bg-purple-600/[0.05] blur-[120px]" />
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 pb-24 pt-28 sm:px-10 md:px-16 md:pt-36 lg:px-24 xl:px-32">
        <header className="mb-14 max-w-3xl md:mb-20">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400 md:text-sm">
            Blog
          </p>
          <h1 className="mt-5 text-5xl font-black leading-[0.95] tracking-tighter text-white sm:text-6xl md:text-8xl">
            Notes from
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400 bg-clip-text text-transparent">
              my journey
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/40 md:text-lg">
            Real experiences from learning software development and studying
            computer science.
          </p>
        </header>

        {BLOG_STORIES.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {BLOG_STORIES.map((story) => (
              <BlogCard key={story.id} story={story} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-5 py-4 text-center text-white/40">
            Stories are coming soon.
          </p>
        )}
      </div>
    </main>
  );
}

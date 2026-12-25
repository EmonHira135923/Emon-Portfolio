import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";
import { BLOG_STORIES } from "../../../data/blog";

interface BlogStoryPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return BLOG_STORIES.map((story) => ({ id: story.id }));
}

export async function generateMetadata({
  params,
}: BlogStoryPageProps): Promise<Metadata> {
  const { id } = await params;
  const story = BLOG_STORIES.find((item) => item.id === id);

  return story ? { title: `${story.title} | Blog` } : { title: "Story not found" };
}

export default async function BlogStoryPage({ params }: BlogStoryPageProps) {
  const { id } = await params;
  const story = BLOG_STORIES.find((item) => item.id === id);

  if (!story) {
    notFound();
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050508]">
      <div className="pointer-events-none absolute left-[-10%] top-0 h-[500px] w-[500px] rounded-full bg-cyan-500/[0.05] blur-[140px]" />
      <article className="relative z-10 mx-auto w-full max-w-[900px] px-6 pb-24 pt-28 sm:px-10 md:px-16 md:pt-36">
        <Link
          href="/blog"
          className="mb-10 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-white/60 transition-colors hover:border-cyan-400/25 hover:text-cyan-300"
        >
          <FiArrowLeft />
          All stories
        </Link>

        <div className="mb-6 flex flex-wrap gap-2">
          {story.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-cyan-400/15 bg-cyan-500/[0.06] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-300/80"
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-4xl font-black leading-tight tracking-tighter text-white sm:text-5xl md:text-6xl">
          {story.title}
        </h1>
        <p className="mt-6 border-b border-white/[0.07] pb-8 text-base leading-relaxed text-white/40 md:text-lg">
          {story.excerpt}
        </p>

        <div className="mt-8 space-y-6">
          {story.paragraphs.map((paragraph, index) => (
            <p
              key={`${story.id}-${index}`}
              className="text-base leading-[1.9] text-white/65 md:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </main>
  );
}

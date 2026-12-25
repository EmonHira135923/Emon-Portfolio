import { FiVideo } from "react-icons/fi";
import { videoUrl } from "../../data/video";

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsedUrl = new URL(url);
    let videoId: string | null = null;

    if (parsedUrl.hostname === "youtu.be") {
      videoId = parsedUrl.pathname.split("/").filter(Boolean)[0] ?? null;
    } else if (
      ["youtube.com", "www.youtube.com", "m.youtube.com"].includes(
        parsedUrl.hostname,
      )
    ) {
      if (parsedUrl.pathname === "/watch") {
        videoId = parsedUrl.searchParams.get("v");
      } else if (parsedUrl.pathname.startsWith("/embed/")) {
        videoId = parsedUrl.pathname.split("/")[2] ?? null;
      }
    }

    if (!videoId || !/^[\w-]{11}$/.test(videoId)) {
      return null;
    }

    return `https://www.youtube-nocookie.com/embed/${videoId}`;
  } catch {
    return null;
  }
}

const VideoResumeSection = () => {
  const embedUrl = videoUrl ? getYouTubeEmbedUrl(videoUrl) : null;

  return (
    <section
      id="video-resume"
      className="relative scroll-mt-24 py-20 md:py-32 bg-[#050508] overflow-hidden"
      aria-labelledby="video-resume-heading"
    >
      <div className="absolute left-[-10%] top-8 w-[360px] h-[360px] bg-cyan-500/[0.07] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute right-[-8%] bottom-10 w-[320px] h-[320px] bg-purple-500/[0.07] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 xl:px-32">
        <div className="flex items-center gap-3 mb-8 md:mb-10">
          <FiVideo className="text-cyan-400 text-xl md:text-2xl" />
          <span className="text-xs md:text-sm font-bold tracking-[0.25em] uppercase text-white/30">
            Video Resume
          </span>
          <span className="flex-1 h-px bg-white/[0.06]" />
        </div>

        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-8 md:p-12">
          <h2
            id="video-resume-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-white text-center mb-8"
          >
            A quick introduction
          </h2>
          {embedUrl ? (
            <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-black aspect-video">
              <iframe
                src={embedUrl}
                title="Emon Hossain Hira video resume"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="mx-auto flex aspect-video w-full max-w-4xl items-center justify-center rounded-2xl border border-dashed border-cyan-400/20 bg-gradient-to-br from-cyan-500/[0.06] to-purple-500/[0.06] px-5 text-center">
              <p className="text-base sm:text-lg md:text-xl font-semibold text-white/50">
                Video resume coming soon
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default VideoResumeSection;

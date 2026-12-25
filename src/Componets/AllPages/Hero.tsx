"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiDownload, FiExternalLink } from "react-icons/fi";

const DESIGNATION = "Full Stack Developer | Competitive Programmer";

const Hero = () => {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (displayed.length === DESIGNATION.length) return;

    const timer = setTimeout(
      () => setDisplayed(DESIGNATION.slice(0, displayed.length + 1)),
      60,
    );
    return () => clearTimeout(timer);
  }, [displayed]);

  return (
    <section className="relative min-h-screen flex items-center bg-[#050508] overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[-20%] left-[-15%] w-[300px] sm:w-[450px] md:w-[600px] h-[300px] sm:h-[450px] md:h-[600px] bg-cyan-500/[0.07] rounded-full blur-[100px] md:blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[250px] sm:w-[380px] md:w-[500px] h-[250px] sm:h-[380px] md:h-[500px] bg-purple-600/[0.07] rounded-full blur-[90px] md:blur-[120px] pointer-events-none" />

      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.15]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Top center line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 md:h-36 bg-gradient-to-b from-cyan-400/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 xl:px-32 flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-16 lg:gap-24 py-24 md:py-32">
        {/* LEFT */}
        <div className="flex-1 space-y-7 md:space-y-9 text-center md:text-left items-center md:items-start flex flex-col">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 py-1.5 sm:px-4 rounded-full border border-cyan-500/20 bg-cyan-500/[0.06] backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
            </span>
            <span className="text-cyan-400 text-[10px] sm:text-[11px] md:text-xs font-bold tracking-[0.18em] uppercase">
              Open to Work
            </span>
          </div>

          {/* Name */}
          <div className="space-y-2">
            <p className="text-white/30 text-[10px] sm:text-xs md:text-sm font-semibold tracking-[0.25em] uppercase">
              👋 Hello, I&apos;m
            </p>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[96px] font-black tracking-tighter leading-[0.92]">
              <span className="text-white">Emon Hossain</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-purple-400">
                Hira
              </span>
            </h1>
          </div>

          {/* Typewriter */}
          <div className="flex items-center justify-center md:justify-start gap-2 h-8 md:h-10">
            <span className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-white/60 font-mono tracking-wide">
              {displayed}
            </span>
            <span className="w-[2px] h-5 md:h-6 lg:h-7 bg-cyan-400 rounded-full animate-pulse" />
          </div>

          {/* Description */}
          <p className="text-white/35 text-sm sm:text-[15px] md:text-base lg:text-lg leading-[1.85] max-w-[480px] lg:max-w-[560px]">
            I build web applications with TypeScript, Next.js and Node.js, and
            sharpen my problem-solving through competitive programming in C++.
            I&apos;m a CSE student at BUBT with a Diploma in CSE, and my next
            goal is AI and machine learning.
          </p>

          {/* CTAs */}
          <div className="grid w-full max-w-[560px] grid-cols-1 gap-3 pt-1 sm:grid-cols-2 md:flex md:max-w-none md:flex-wrap md:items-center md:justify-start">
            <Link
              href="/projects"
              className="group relative inline-flex min-h-12 w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 px-5 text-sm font-bold text-white transition-all duration-200 hover:shadow-[0_0_24px_rgba(0,200,255,0.22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 sm:text-base md:w-auto"
            >
              <span className="relative z-10">View Projects</span>
              <FiArrowRight className="relative z-10 transition-transform duration-200 group-hover:translate-x-1" />
              <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </Link>

            <Link
              href="https://drive.google.com/file/d/1zRbi1kMt7dDfP_XoC5KGP2cJuPDNZyoG/view"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-5 text-sm font-bold text-white/75 transition-colors duration-200 hover:border-cyan-400/30 hover:bg-cyan-500/[0.08] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 sm:text-base md:w-auto"
            >
              View Resume
              <FiExternalLink aria-hidden="true" />
            </Link>

            <Link
              href="https://drive.google.com/uc?export=download&id=1zRbi1kMt7dDfP_XoC5KGP2cJuPDNZyoG"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-5 text-sm font-bold text-white/75 transition-colors duration-200 hover:border-cyan-400/30 hover:bg-cyan-500/[0.08] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 sm:col-span-2 sm:text-base md:col-span-1 md:w-auto"
            >
              Download Resume
              <FiDownload aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* RIGHT — Image */}
        <div className="relative flex-shrink-0 flex items-center justify-center">
          {/* Spinning dashed ring */}
          <div
            className="absolute w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] md:w-[360px] md:h-[360px] lg:w-[420px] lg:h-[420px] rounded-full border border-dashed border-cyan-500/15 animate-spin"
            style={{ animationDuration: "20s" }}
          />

          {/* Static outer ring */}
          <div className="absolute w-[210px] h-[210px] sm:w-[270px] sm:h-[270px] md:w-[330px] md:h-[330px] lg:w-[385px] lg:h-[385px] rounded-full border border-white/[0.06]" />

          {/* Glow */}
          <div className="absolute w-44 h-44 sm:w-56 sm:h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full bg-gradient-to-tr from-cyan-500/15 to-purple-500/15 blur-2xl" />

          {/* Photo */}
          <div className="relative w-40 h-40 sm:w-52 sm:h-52 md:w-64 md:h-64 lg:w-72 lg:h-72 xl:w-80 xl:h-80 rounded-full overflow-hidden border-2 border-white/[0.08] shadow-[0_0_80px_rgba(0,200,255,0.12)]">
            <Image
              src="https://i.ibb.co.com/bjLbt66j/Emon-image.jpg"
              alt="Emon Hossain Hira"
              fill
              className="object-cover object-top scale-105"
              priority
            />
          </div>

          {/* Available badge */}
          <div className="absolute -bottom-1 -right-2 sm:bottom-1 sm:right-0 md:-bottom-1 md:-right-2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0c0c18] border border-cyan-400/20 shadow-[0_0_20px_rgba(0,200,255,0.08)]">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white/70 text-[10px] sm:text-[11px] md:text-xs font-semibold">
              Available
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

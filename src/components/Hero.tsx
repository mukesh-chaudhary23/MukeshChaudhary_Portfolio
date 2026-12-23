"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDownRight, Mail, Terminal, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:pb-28 lg:pt-24"
    >
      {/* Ambient Orange-Peach Glow + Subtle Dot Grid */}
      <div className="pointer-events-none absolute inset-0 bg-dot-grid [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-16 h-[340px] w-[540px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,85,0,0.22)_0%,rgba(255,133,71,0.08)_42%,transparent_72%)] blur-3xl"
      />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Top Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 rounded-full border border-[#262626] bg-[#141414]/90 px-4 py-1.5 text-xs font-medium text-[#A1A1AA] shadow-[0_0_30px_-10px_rgba(255,85,0,0.25)] sm:text-sm"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
          </span>
          <span className="text-white/90">
            Open to Full Stack Developer &amp; Software Engineering Opportunities
          </span>
        </motion.div>

        {/* Centerpiece: 3D Developer Avatar Placeholder with Orange Ambient Backlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-9 mb-8"
        >
          {/* Ambient Orange Backlight Glow */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2.25rem] bg-[radial-gradient(circle,rgba(255,85,0,0.48)_0%,rgba(255,133,71,0.16)_52%,transparent_76%)] blur-2xl"
          />

          <motion.div
            whileHover={{ y: -4, rotateX: 3, rotateY: -3 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="group relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-[2rem] border border-[#FF5500]/40 bg-gradient-to-b from-[#1D1612] via-[#141414] to-[#0E0E0E] p-1 shadow-[0_20px_50px_-12px_rgba(255,85,0,0.38)] sm:h-44 sm:w-44"
          >
            {/* Inner Rim Light */}
            <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[1.7rem] border border-white/[0.07] bg-[#121212]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(255,85,0,0.28),transparent_65%)]" />

              <Image
                src="/mukesh-profile.webp"
                alt="Mukesh Chaudhary"
                fill
                priority
                sizes="(max-width: 640px) 144px, 176px"
                className="relative z-10 object-cover object-top"
              />
            </div>
          </motion.div>

          {/* Floating Mini Pill */}
          <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#262626] bg-[#141414] px-3 py-1 font-mono text-[11px] text-[#A1A1AA] shadow-lg">
            <Terminal className="h-3 w-3 text-[#FF5500]" />
            <span>Developer • India</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-4xl text-4xl font-extrabold tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.6rem] lg:leading-[1.08]"
        >
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-white via-white to-[#FF8547] bg-clip-text text-transparent">
            Mukesh Chaudhary
          </span>{" "}
          <span className="text-[#FF5500]">—</span> Full Stack MERN Developer
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
        >
          Final-year B.Tech CSE student at KIET and passionate Full Stack MERN Developer, building scalable web applications and exploring AI and Blockchain technologies.
        </motion.p>

        {/* Dual CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col items-center gap-3.5 sm:flex-row sm:justify-center"
        >
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5500] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_-6px_rgba(255,85,0,0.65)] transition-all duration-200 hover:-translate-y-1 hover:bg-[#ff6a1f] hover:shadow-[0_12px_36px_-6px_rgba(255,85,0,0.75)] sm:w-auto"
          >
            <Mail className="h-4 w-4" />
            <span>Get in Touch</span>
          </a>

          <a
            href="/resume.pdf"
            download
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#FF5500]/50 bg-[#141414] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-1 hover:bg-[#1a1a1a] sm:w-auto"
          >
            <ArrowDownRight className="h-4 w-4 text-[#FF5500]" />
            <span>Download Resume</span>
          </a>

          <a
            href="#projects"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#262626] bg-[#141414] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-1 hover:border-[#FF5500]/50 hover:bg-[#1a1a1a] sm:w-auto"
          >
            <Sparkles className="h-4 w-4 text-[#FF5500]" />
            <span>Explore Projects</span>
            <ArrowDownRight className="h-4 w-4 text-[#A1A1AA]" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

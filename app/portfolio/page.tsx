"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

type Project = {
  name: string;
  tagline: string;
  status: string;
  statusColor: string;
  description: string;
  stack: string[];
  images: { src: string; alt: string }[];
  imageFit?: "cover" | "contain";
};

const projects: Project[] = [
  {
    name: "Reel Recall",
    tagline: "Movie & TV vowel-puzzle trivia",
    status: "In Development — Android build, Play Store listing prepared",
    statusColor: "bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-500/20 dark:text-yellow-300 dark:border-yellow-500/40",
    description:
      "Every title has its vowels and spaces stripped out — THNDRCTS becomes THUNDERCATS — and players restore them with a color-coded six-key vowel keyboard against the clock. Eight ways to play across a library of 5,000+ movies and TV titles: daily Classic sets, Competition rounds with time-bonus scoring, in-person Knockout, live Linked Phones multiplayer, and untimed Endurance and Continuous modes, plus full stats, streaks, achievements and an \"Entertainment DNA\" profile.",
    stack: ["React", "TypeScript", "Vite", "Supabase", "Capacitor (Android)", "Cloudflare"],
    images: [
      { src: "/portfolio/reel-recall-1.png", alt: "Reel Recall puzzle screen — restoring vowels in THUNDERCATS" },
      { src: "/portfolio/reel-recall-2.png", alt: "Reel Recall mode select — Classic, Competition, Categories, Continuous" },
      { src: "/portfolio/reel-recall-3.png", alt: "Reel Recall stats screen — streaks, accuracy and top categories" },
    ],
  },
  {
    name: "Circles",
    tagline: "Investment research, journaling & trusted-community platform",
    status: "In Development",
    statusColor: "bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-500/20 dark:text-yellow-300 dark:border-yellow-500/40",
    description:
      "Not a brokerage — no trade execution, no financial advice. Circles is a place to research stocks, track a portfolio, journal predictions, and learn alongside a small trusted circle of people instead of the open internet. Row Level Security enforces privacy at the database layer: shares, cost basis, gains/losses, private notes and predictions are never readable by anyone else, no matter what the UI shows.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase (Postgres, Auth, RLS)", "Vercel"],
    images: [{ src: "/portfolio/circles-logo.png", alt: "Circles logo — Explore, Learn, Invest, Together" }],
    imageFit: "contain",
  },
  {
    name: "Reloc",
    tagline: "Relocation decision platform — personal & occupational",
    status: "Prototype",
    statusColor: "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-500/20 dark:text-blue-300 dark:border-blue-500/40",
    description:
      "A working prototype of a relocation decision platform: search and compare curated destinations, personalize a cost-of-living estimate to your household, save a destination, and turn it into a move plan with a dynamic date-driven checklist, document inventory and cost tracker. A parallel Occupational track covers the employer side of sponsoring a foreign national's relocation — licensing, compliance and onboarding — as general cross-border guidance. Every figure in the prototype is an explicitly labeled placeholder pending real sourced data, by design.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase (Postgres, Auth, RLS)"],
    images: [{ src: "/portfolio/reloc-logo.webp", alt: "Reloc logo — relocating between two points on the globe" }],
    imageFit: "contain",
  },
  {
    name: "CryptoGeek",
    tagline: "Pop-culture cryptogram game",
    status: "In Development",
    statusColor: "bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-500/20 dark:text-yellow-300 dark:border-yellow-500/40",
    description:
      "Decipher famous quotes daily: numbers stand in for letters, and cracking one number reveals every occurrence of that letter across the puzzle — so repeated letters still take real work to solve. Puzzles span categories like pop culture, cinema, sci-fi, fantasy and philosophy, with a Puzzle of the Day, level progression, and stat tracking for streaks and solves.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Genkit (Google AI)", "Firebase"],
    images: [{ src: "/portfolio/cryptogeek-logo.png", alt: "CryptoGeek logo — pop culture cryptogram game" }],
    imageFit: "contain",
  },
];

export default function PortfolioPage() {
  return (
    <div className="min-h-[calc(100vh-80px)] p-4 md:p-8 mt-16 md:mt-24">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">Portfolio</span>
          </h1>
          <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto text-base md:text-lg bg-white/70 dark:bg-black/40 rounded-full px-4 py-2 inline-block backdrop-blur-sm">
            Four apps currently in progress — games and tools built end to end, from data model to UI.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              className="glass bg-white/90 dark:bg-gray-800/90 rounded-[2rem] overflow-hidden flex flex-col"
            >
              {/* Visual area */}
              <div
                className={`relative w-full ${
                  project.images.length > 1 ? "grid grid-cols-3 gap-px bg-black/20" : "bg-black/20"
                } ${project.imageFit === "contain" ? "h-64 flex items-center justify-center p-8" : "h-72 sm:h-80"}`}
              >
                {project.images.length > 1 ? (
                  project.images.map((img) => (
                    <div key={img.src} className="relative h-72 sm:h-80">
                      <Image src={img.src} alt={img.alt} fill className="object-cover object-top" />
                    </div>
                  ))
                ) : (
                  <Image
                    src={project.images[0].src}
                    alt={project.images[0].alt}
                    fill
                    className={project.imageFit === "contain" ? "object-contain p-6" : "object-cover"}
                  />
                )}
              </div>

              {/* Content */}
              <div className="p-6 md:p-8 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-3 mb-1 flex-wrap">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{project.name}</h2>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full border whitespace-nowrap ${project.statusColor}`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-sm font-medium text-blue-600 dark:text-blue-300 mb-4">{project.tagline}</p>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-5 flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-gray-400 text-sm mt-12">
          More on my{" "}
          <a
            href="https://github.com/MarcelDWill"
            className="underline text-blue-400 hover:text-blue-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          .
        </p>
      </div>
    </div>
  );
}

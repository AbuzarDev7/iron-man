"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { ArrowUpRight } from "@phosphor-icons/react";

// dynamically import — avoids SSR issues with WebGL
const IronManViewer = dynamic(
  () => import("@/components/ui/IronManViewer").then((m) => m.IronManViewer),
  { ssr: false }
);

const SUITS = [
  {
    id: "mk1",
    mark: "I",
    name: "Mark I",
    year: "2008",
    location: "Kunar Province, Afghanistan",
    description: "Built in a cave with a box of scraps. Crude but undeniable proof of concept.",
    status: "Destroyed",
    statusColor: "bg-red-500/80",
    specs: ["Flamethrower", "Missile Launcher", "Manual Flight"],
    arc: "MKTI-001",
  },
  {
    id: "mk3",
    mark: "III",
    name: "Mark III",
    year: "2008",
    location: "Malibu, California",
    description: "First gold-titanium alloy chassis. Solved the icing issue at 30,000 ft.",
    status: "Archived",
    statusColor: "bg-accent/80",
    specs: ["Repulsors", "Unibeam", "Supersonic Flight"],
    arc: "MKTIII-003",
  },
  {
    id: "mk44",
    mark: "XLIV",
    name: "Hulkbuster",
    year: "2015",
    location: "Johannesburg, South Africa",
    description: "Heavy-duty modular armor. Veronica drop system. Designed for one target.",
    status: "Decommissioned",
    statusColor: "bg-zinc-400/60",
    specs: ["Prehensile Parts", "Veronica Sync", "Class-100 Strength"],
    arc: "MKTXLIV-044",
  },
  {
    id: "mk85",
    mark: "LXXXV",
    name: "Mark LXXXV",
    year: "2023",
    location: "Lake Compound, New York",
    description: "Advanced nanotech. The final configuration. Its last act saved the universe.",
    status: "Retired",
    statusColor: "bg-blue-400/70",
    specs: ["Nanotechnology", "Energy Shields", "Infinity Stone Housing"],
    arc: "MKTLXXXV-085",
  },
];

function SuitCard({
  suit,
  index,
  isActive,
  onClick,
}: {
  suit: (typeof SUITS)[0];
  index: number;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`group w-full text-left card-surface p-5 transition-all duration-300 cursor-pointer ${
        isActive
          ? "border-accent/50 shadow-[0_0_40px_-12px_rgba(201,152,31,0.3)]"
          : "hover:border-white/14"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-600">
            {suit.arc}
          </span>
          <h3
            className={`font-sans text-lg font-semibold tracking-tight transition-colors duration-200 ${
              isActive ? "text-accent" : "text-foreground group-hover:text-accent"
            }`}
          >
            {suit.name}
          </h3>
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-zinc-500">
            {suit.year} — {suit.location}
          </span>
        </div>
        <div className="flex flex-col items-end gap-2 shrink-0">
          <div className={`h-1.5 w-1.5 rounded-full ${suit.statusColor} shadow-[0_0_8px_currentColor]`} />
          <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-zinc-600">
            {suit.status}
          </span>
        </div>
      </div>

      {isActive && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="overflow-hidden"
        >
          <p className="mt-4 font-sans text-sm leading-relaxed text-zinc-400">
            {suit.description}
          </p>
          <div className="mt-4 h-px bg-white/[0.06]" />
          <ul className="mt-3 flex flex-col gap-1.5">
            {suit.specs.map((spec) => (
              <li
                key={spec}
                className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400 before:mr-2 before:text-accent before:content-['>']"
              >
                {spec}
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </motion.button>
  );
}

export function SuitArchive() {
  const containerRef = useRef<HTMLElement>(null!);
  const [activeSuit, setActiveSuit] = useState<string>("mk85");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section
      id="archive"
      ref={containerRef}
      className="relative overflow-hidden bg-background border-t border-white/[0.05]"
    >
      {/* parallax ambient glow */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ y: bgY }}
      >
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(201,152,31,0.05) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      <div className="relative mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
        {/* header */}
        <motion.div
          className="flex flex-col items-center text-center gap-5 mb-16 md:mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <EyebrowBadge>Hall of Armor // Secure Database</EyebrowBadge>
          <h2 className="font-sans text-4xl font-semibold leading-[0.95] tracking-tighter text-foreground md:text-6xl lg:text-7xl">
            The{" "}
            <span className="text-accent">Archive.</span>
          </h2>
          <p className="max-w-[46ch] font-sans text-base leading-relaxed text-zinc-400">
            J.A.R.V.I.S. preserved blueprints for every iteration — from the cave
            in Afghanistan to the final nanotech suit that saved the universe.
          </p>
        </motion.div>

        {/* main grid: 3D viewer + suit cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_420px] lg:gap-12 xl:gap-16">
          {/* 3D Viewer panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div
              className="relative w-full overflow-hidden rounded-2xl border border-white/[0.07]"
              style={{
                height: "clamp(380px, 55vw, 680px)",
                background:
                  "radial-gradient(ellipse at 50% 60%, rgba(20,18,14,1) 0%, rgba(8,8,10,1) 100%)",
                boxShadow:
                  "0 0 0 1px rgba(255,255,255,0.04) inset, 0 32px 80px -20px rgba(0,0,0,0.8)",
              }}
            >
              <IronManViewer />
            </div>

            {/* caption below canvas */}
            <div className="mt-4 flex items-center justify-between px-1">
              <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-zinc-600">
                Interactive — Drag to orbit
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-accent/60">
                Nano-tech // Active
              </span>
            </div>
          </motion.div>

          {/* Suit cards */}
          <div className="order-1 flex flex-col gap-3 lg:order-2 lg:max-h-[680px] lg:overflow-y-auto lg:pr-1"
            style={{ scrollbarWidth: "none" }}
          >
            <div className="mb-1 flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-600">
                {SUITS.length} Iterations Logged
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-accent/60">
                J.A.R.V.I.S. Archive
              </span>
            </div>

            {SUITS.map((suit, i) => (
              <SuitCard
                key={suit.id}
                suit={suit}
                index={i}
                isActive={activeSuit === suit.id}
                onClick={() =>
                  setActiveSuit(activeSuit === suit.id ? "" : suit.id)
                }
              />
            ))}

            {/* CTA */}
            <motion.a
              href="#footer"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="group mt-3 inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-foreground backdrop-blur-md transition-all duration-200 hover:border-accent/40 hover:bg-accent/[0.06] hover:text-accent active:translate-y-[1px]"
            >
              Full Mission Log
              <ArrowUpRight
                size={12}
                weight="bold"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}

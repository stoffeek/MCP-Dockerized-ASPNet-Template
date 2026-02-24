"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const lineVariants = {
  hidden: { opacity: 0, scaleX: 0 },
  visible: { opacity: 1, scaleX: 1, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const titleVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const, delay: 0.15 } },
};

const subtitleVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const, delay: 0.35 } },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.5 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

const footerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, delay: 0.9 } },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] overflow-hidden">
      {/* Bakgrund: subtil gradient + grid */}
      <div
        className="fixed inset-0 -z-10"
        aria-hidden
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(201,162,39,0.12),transparent)]" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <main className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 sm:px-8 md:px-12">
        {/* Dekorativ linje ovanför titel */}
        <motion.div
          className="mb-8 h-px w-16 bg-[var(--accent)] origin-left"
          variants={lineVariants}
          initial="hidden"
          animate="visible"
        />

        {/* Hero-titel med display-typsnitt */}
        <motion.h1
          className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl text-center max-w-5xl"
          style={{ fontFamily: "var(--font-syne), var(--font-geist-sans), sans-serif" }}
          variants={titleVariants}
          initial="hidden"
          animate="visible"
        >
          Portfolio
        </motion.h1>

        <motion.p
          className="mt-6 text-lg sm:text-xl text-[var(--muted)] max-w-md text-center font-light"
          variants={subtitleVariants}
          initial="hidden"
          animate="visible"
        >
          Välkommen. Logga in eller skapa konto för att komma åt dina projekt.
        </motion.p>

        {/* Knappgrupp */}
        <motion.div
          className="mt-14 flex flex-col sm:flex-row gap-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <Link
              href="/login"
              className="group flex h-14 min-w-[200px] items-center justify-center rounded-full border border-[var(--border)] bg-white/5 px-8 text-base font-medium text-white transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--background)]"
            >
              Logga in
            </Link>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Link
              href="/register"
              className="flex h-14 min-w-[200px] items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--accent)] px-8 text-base font-medium text-[var(--background)] transition-colors hover:bg-[var(--accent-hover)] hover:border-[var(--accent-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--background)]"
            >
              Registrera
            </Link>
          </motion.div>
        </motion.div>

        {/* Liten footer-text */}
        <motion.p
          className="mt-24 text-sm text-[var(--muted)]"
          variants={footerVariants}
          initial="hidden"
          animate="visible"
        >
          Byggd med Next.js
        </motion.p>
      </main>
    </div>
  );
}

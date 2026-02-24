"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const headerVariants = {
  hidden: { y: -16, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

const navVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.15 },
  },
};

const navItemVariants = {
  hidden: { opacity: 0, x: -8 },
  visible: { opacity: 1, x: 0 },
};

export default function Header() {
  return (
    <motion.header
      className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-md"
      variants={headerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8">
        {/* Logo / hemsida-länk */}
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-white transition-colors hover:text-[var(--accent)]"
          style={{ fontFamily: "var(--font-syne), var(--font-geist-sans), sans-serif" }}
        >
          Portfolio
        </Link>

        {/* Navigation */}
        <motion.nav
          className="flex items-center gap-1 sm:gap-2"
          aria-label="Huvudnavigering"
          variants={navVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span variants={navItemVariants}>
            <Link
              href="/"
              className="rounded-md px-3 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:bg-white/5 hover:text-white"
            >
              Hem
            </Link>
          </motion.span>
          <motion.span variants={navItemVariants}>
            <Link
              href="/login"
              className="rounded-md px-3 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:bg-white/5 hover:text-white"
            >
              Logga in
            </Link>
          </motion.span>
          <motion.span variants={navItemVariants}>
            <Link
              href="/register"
              className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--background)] transition-colors hover:bg-[var(--accent-hover)]"
            >
              Registrera
            </Link>
          </motion.span>
        </motion.nav>
      </div>
    </motion.header>
  );
}

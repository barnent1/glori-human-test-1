"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 min-h-screen">
      <main className="flex flex-col items-center gap-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl font-bold text-white"
        >
          Welcome to Next.js + Tailwind + Framer Motion
        </motion.h1>
        <p className="text-lg text-white/90">
          This page is styled with Tailwind CSS and animated with Framer Motion.
        </p>
      </main>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-gray-900 text-white">
      <main className="flex flex-col items-center gap-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="flex items-center gap-3"
        >
          <Heart className="w-8 h-8 text-rose-500" />
          <h1 className="text-3xl font-bold">Hello from Next.js + Tailwind + Framer Motion</h1>
        </motion.div>
        <p className="text-lg text-gray-300">
          This page uses Tailwind CSS utilities, Framer Motion animations, and Lucide icons.
        </p>
      </main>
    </div>
  );
}

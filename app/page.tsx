"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gradient-to-br from-slate-50 to-slate-200 p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col items-center gap-4 rounded-2xl bg-white p-10 shadow-lg"
      >
        <Heart className="h-12 w-12 text-rose-500" />
        <h1 className="text-3xl font-bold text-slate-800">
          Scaffold Ready
        </h1>
        <p className="text-center text-slate-600">
          Next.js + Tailwind CSS + Framer Motion + Lucide React
        </p>
      </motion.div>
    </div>
  );
}

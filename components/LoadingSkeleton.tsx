"use client";

import { motion } from "framer-motion";

export default function LoadingSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0.5 }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
        >
          <div className="aspect-[4/3] bg-white/10" />
          <div className="space-y-3 p-5">
            <div className="h-5 w-2/3 rounded bg-white/10" />
            <div className="h-4 w-full rounded bg-white/5" />
            <div className="h-4 w-4/5 rounded bg-white/5" />
            <div className="flex justify-between pt-2">
              <div className="h-6 w-16 rounded bg-white/10" />
              <div className="h-9 w-24 rounded bg-white/10" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

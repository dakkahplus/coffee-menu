"use client";

import { motion } from "framer-motion";
import { categories } from "@/lib/data";
import CategoryCard from "@/components/CategoryCard";

export default function Home() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="mb-6 inline-flex items-center justify-center rounded-2xl border border-[#8B5E3C]/30 bg-[#8B5E3C]/10 px-6 py-3">
            <span className="text-4xl">☕</span>
          </div>
          <h1 className="font-playfair text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Dakkah Coffee Menu
          </h1>
          <p className="mt-4 text-xl text-white/70 sm:text-2xl">
            Crafted with passion ☕
          </p>
        </motion.div>
      </section>

      {/* Category Grid */}
      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-10 font-playfair text-2xl font-semibold text-white sm:text-3xl"
          >
            Explore Our Menu
          </motion.h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => (
              <CategoryCard key={category.id} category={category} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

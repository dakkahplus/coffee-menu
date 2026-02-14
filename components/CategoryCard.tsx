"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Category } from "@/lib/data";

interface CategoryCardProps {
  category: Category;
  index: number;
}

export default function CategoryCard({ category, index }: CategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/menu/${category.slug}`}>
        <motion.article
          whileHover={{ scale: 1.03, y: -4 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all duration-300 hover:border-[#8B5E3C]/50 hover:bg-white/[0.07] hover:shadow-xl hover:shadow-[#8B5E3C]/10"
        >
          <div className="relative h-48 overflow-hidden rounded-xl">
            <Image
              src={category.image}
              alt={category.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f]/90 via-[#0f0f0f]/40 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="font-playfair text-xl font-semibold text-white">
                {category.name}
              </h3>
              <p className="mt-1 text-sm text-white/70">{category.description}</p>
            </div>
          </div>
        </motion.article>
      </Link>
    </motion.div>
  );
}

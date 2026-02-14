"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { MenuItem } from "@/lib/data";

interface ProductCardProps {
  item: MenuItem;
  index: number;
}

export default function ProductCard({ item, index }: ProductCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ scale: 1.02, y: -2 }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md transition-all duration-300 hover:border-[#8B5E3C]/40 hover:bg-white/[0.06] hover:shadow-xl hover:shadow-black/20"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent opacity-60" />
      </div>
      <div className="p-5">
        <h3 className="font-playfair text-lg font-semibold text-white">
          {item.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-white/60">
          {item.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-semibold text-[#8B5E3C]">
            ${item.price.toFixed(2)}
          </span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-lg bg-[#8B5E3C] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#a87048]"
          >
            Add to cart
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

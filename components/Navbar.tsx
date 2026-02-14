"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useCart } from "./CartProvider";

export default function Navbar() {
  const { openCart } = useCart();

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#0f0f0f]/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-semibold tracking-tight text-[#8B5E3C] transition-colors hover:text-[#a87048]"
        >
          <span className="text-2xl">☕</span>
          Dakkah Coffee
        </Link>
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            Menu
          </Link>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={openCart}
            className="rounded-lg border border-[#8B5E3C]/50 bg-[#8B5E3C]/10 px-4 py-2 text-sm font-medium text-[#8B5E3C] transition-colors hover:bg-[#8B5E3C]/20"
            aria-label="Open cart"
          >
            Cart
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
}

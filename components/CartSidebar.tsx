"use client";

import { motion, AnimatePresence } from "framer-motion";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 z-50 h-full w-full max-w-sm border-l border-white/10 bg-[#0f0f0f]/95 backdrop-blur-xl"
          >
            <div className="flex h-16 items-center justify-between border-b border-white/10 px-6">
              <h3 className="font-playfair text-lg font-semibold text-white">
                Your Cart
              </h3>
              <button
                onClick={onClose}
                className="rounded-lg p-2 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close cart"
              >
                ✕
              </button>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
              <span className="mb-4 text-5xl text-white/20">🛒</span>
              <p className="text-white/60">Your cart is empty</p>
              <p className="mt-2 text-sm text-white/40">
                Add items from our menu to get started
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

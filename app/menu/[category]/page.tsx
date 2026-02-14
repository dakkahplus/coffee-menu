import { notFound } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  getCategoryBySlug,
  getItemsByCategory,
} from "@/lib/data";
import ProductCard from "@/components/ProductCard";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { category } = await params;
  const categoryData = getCategoryBySlug(category);
  if (!categoryData) return { title: "Category Not Found" };
  return {
    title: `${categoryData.name} | Dakkah Coffee Menu`,
    description: categoryData.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const categoryData = getCategoryBySlug(category);
  const items = getItemsByCategory(category);

  if (!categoryData) {
    notFound();
  }

  return (
    <div className="relative min-h-screen">
      {/* Header */}
      <section className="border-b border-white/5 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/"
              className="mb-6 inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-[#8B5E3C]"
            >
              ← Back to Menu
            </Link>
            <h1 className="font-playfair text-3xl font-bold text-white sm:text-4xl">
              {categoryData.name}
            </h1>
            <p className="mt-2 text-lg text-white/70">
              {categoryData.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <ProductCard key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

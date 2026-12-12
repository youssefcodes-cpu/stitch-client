import { MotionConfig, motion } from "motion/react";
import type { Product } from "../types/store";

interface ProductsSectionProps {
  products: Product[];
  onSelectProduct: (productId: string) => void;
}

export default function ProductsSection({
  products,
  onSelectProduct,
}: ProductsSectionProps) {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="products"
        className="relative bg-[#ffffff] border-t border-[var(--cream-dark)] py-16 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 bg-grain opacity-[0.12] mix-blend-multiply"
        />

        <div className="relative z-10 max-w-[780px] mx-auto px-6 sm:px-8">
          {/* Minimal Section Top Row */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-baseline justify-between pb-5 border-b border-[var(--cream-dark)]"
          >
            <h2 className="font-hn text-xs font-bold uppercase tracking-[0.08em] text-[var(--midnight)]">
              Collection
            </h2>
            <span className="text-xs text-[var(--navy-soft)] tabular-nums">
              02 Pieces
            </span>
          </motion.div>

          {/* Compact Equal-Height 2-Column Catalog */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.68,
                  delay: index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(product.id)}
                  className="group w-full text-left flex flex-col cursor-pointer"
                >
                  <div className="w-full aspect-[4/4.5] bg-[var(--cream)] overflow-hidden flex items-center justify-center">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                        product.imageFit === "cover"
                          ? "object-cover"
                          : "object-contain p-5 mix-blend-multiply"
                      }`}
                    />
                  </div>

                  <div className="pt-3 flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-semibold text-[var(--midnight)] group-hover:text-[var(--blood)] transition-colors duration-200">
                        {product.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-[var(--navy-soft)]">
                        {product.colorway}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-[var(--midnight)] tabular-nums shrink-0">
                      {product.price}dt
                    </span>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

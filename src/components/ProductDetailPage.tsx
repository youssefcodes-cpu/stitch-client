import { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { ArrowLeft, Minus, Plus } from "lucide-react";
import { SIZE_GUIDE } from "../data/products";
import type { GarmentSize, Product } from "../types/store";

interface ProductDetailPageProps {
  product: Product;
  otherProducts: Product[];
  onBack: () => void;
  onSelectProduct: (productId: string) => void;
  onAddToCart: (product: Product, size: GarmentSize, quantity: number) => void;
}

export default function ProductDetailPage({
  product,
  otherProducts,
  onBack,
  onSelectProduct,
  onAddToCart,
}: ProductDetailPageProps) {
  const [selectedSize, setSelectedSize] = useState<GarmentSize>("L");
  const [quantity, setQuantity] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const currentMedia =
    product.gallery[activeImageIdx] ?? product.gallery[0];
  const sizeMeasurements =
    SIZE_GUIDE.find((s) => s.size === selectedSize) ?? SIZE_GUIDE[2];

  const handleAdd = () => {
    onAddToCart(product, selectedSize, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        key={product.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="relative min-h-screen bg-[var(--cream)] pt-28 sm:pt-32 pb-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 bg-grain opacity-[0.18] mix-blend-multiply"
        />

        <div className="relative z-10 max-w-[1080px] mx-auto px-6 sm:px-10">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--midnight)] hover:opacity-60 transition-opacity duration-200 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Back</span>
          </button>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: Clean Image Gallery */}
            <div className="lg:col-span-6 flex flex-col gap-3">
              <div className="w-full aspect-[4/4.5] max-h-[540px] bg-[var(--cream-dark)]/40 overflow-hidden flex items-center justify-center">
                <img
                  src={currentMedia.src}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full ${
                    currentMedia.fit === "cover"
                      ? "object-cover"
                      : "object-contain p-5 sm:p-8 mix-blend-multiply"
                  }`}
                />
              </div>

              {product.gallery.length > 1 && (
                <div className="flex items-center gap-3">
                  {product.gallery.map((media, idx) => {
                    const active = idx === activeImageIdx;
                    return (
                      <button
                        key={media.label}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        className={`w-20 cursor-pointer transition-opacity ${
                          active
                            ? "opacity-100 ring-1 ring-[var(--midnight)]"
                            : "opacity-60 hover:opacity-100"
                        }`}
                      >
                        <div className="aspect-square bg-[#ffffff] overflow-hidden flex items-center justify-center">
                          <img
                            src={media.src}
                            alt={media.label}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain p-1.5"
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right: Unboxed Editorial Purchase Column */}
            <div className="lg:col-span-6 pt-1">
              <p className="text-xs uppercase tracking-[0.06em] text-[var(--navy-soft)]">
                {product.colorway}
              </p>

              <div className="mt-2 flex items-baseline justify-between gap-4">
                <h1 className="font-hn text-2xl sm:text-3xl font-bold tracking-tight text-[var(--midnight)]">
                  {product.name}
                </h1>
                <span className="text-xl sm:text-2xl font-bold text-[var(--midnight)] tabular-nums shrink-0">
                  {product.price}dt
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--navy-soft)]">
                {product.description}
              </p>

              {/* Size Selector */}
              <div className="mt-8">
                <div className="flex items-center justify-between text-xs text-[var(--midnight)]">
                  <span className="font-semibold uppercase tracking-[0.06em]">
                    Size
                  </span>
                  <span className="tabular-nums text-[var(--navy-soft)]">
                    {sizeMeasurements.chest} × {sizeMeasurements.length}
                  </span>
                </div>

                <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                  {SIZE_GUIDE.map(({ size }) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`h-11 text-xs font-bold uppercase tracking-wider border transition-colors duration-200 cursor-pointer ${
                          active
                            ? "bg-[var(--midnight)] text-[#ffffff] border-[var(--midnight)]"
                            : "bg-transparent text-[var(--midnight)] border-[var(--cream-dark)] hover:border-[var(--midnight)]"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="mt-6 flex items-stretch gap-3">
                <div className="inline-flex items-center border border-[var(--cream-dark)] shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-12 inline-flex items-center justify-center text-[var(--midnight)] hover:bg-[#ffffff]/60 transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-xs font-bold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="w-11 h-12 inline-flex items-center justify-center text-[var(--midnight)] hover:bg-[#ffffff]/60 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 bg-[var(--blood)] hover:bg-[var(--blood-hover)] active:bg-[var(--blood-dark)] text-[#ffffff] font-bold text-xs uppercase tracking-[0.08em] py-3.5 px-6 whitespace-nowrap transition-colors duration-200 cursor-pointer"
                >
                  {justAdded
                    ? "Added to Bag"
                    : `Add to Cart — ${product.price * quantity}dt`}
                </button>
              </div>

              {/* Clean Details List */}
              <ul className="mt-8 pt-6 border-t border-[var(--cream-dark)] space-y-2 text-xs text-[var(--midnight)]">
                {product.specs.map((spec) => (
                  <li key={spec.label} className="flex justify-between gap-4">
                    <span className="text-[var(--navy-soft)]">{spec.label}</span>
                    <span className="font-medium text-right">{spec.value}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 pt-4 border-t border-[var(--cream-dark)] text-xs text-[var(--navy-soft)]">
                {product.care}
              </p>
            </div>
          </div>

          {/* Other Product Link */}
          {otherProducts.length > 0 && (
            <div className="mt-16 pt-8 border-t border-[var(--cream-dark)]">
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--navy-soft)]">
                More
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {otherProducts.map((other) => (
                  <button
                    key={other.id}
                    type="button"
                    onClick={() => {
                      setActiveImageIdx(0);
                      setQuantity(1);
                      onSelectProduct(other.id);
                    }}
                    className="group flex items-center gap-4 text-left cursor-pointer"
                  >
                    <div className="w-20 h-24 bg-[#ffffff] shrink-0 overflow-hidden flex items-center justify-center">
                      <img
                        src={other.image}
                        alt={other.name}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full ${
                          other.imageFit === "cover"
                            ? "object-cover"
                            : "object-contain p-2"
                        }`}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[var(--midnight)] group-hover:text-[var(--blood)] transition-colors">
                        {other.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--navy-soft)] tabular-nums">
                        {other.price}dt
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.section>
    </MotionConfig>
  );
}

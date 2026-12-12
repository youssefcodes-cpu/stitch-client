import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowUpRight, Minus, Plus, Trash2, X } from "lucide-react";
import type { CartItem, GarmentSize, Product } from "../types/store";

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  products: Product[];
  onClose: () => void;
  onSelectProduct: (productId: string) => void;
  onUpdateQty: (id: string, size: GarmentSize, delta: number) => void;
  onRemoveItem: (id: string, size: GarmentSize) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  open,
  items,
  products,
  onClose,
  onSelectProduct,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const handleClose = () => {
    setOrderConfirmed(false);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOrderConfirmed(false);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    setOrderConfirmed(true);
    onClearCart();
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={handleClose}
              className="fixed inset-0 bg-[var(--midnight)]/70"
              aria-hidden="true"
            />

            {/* Slide-Over Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md bg-[var(--cream)] text-[var(--midnight)] h-full flex flex-col border-l border-[var(--cream-dark)] shadow-[-16px_0_48px_rgba(11,12,16,0.22)]"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-6 py-5 bg-[var(--midnight)] text-[#ffffff] border-b border-[var(--navy-soft)]">
                <h2 className="font-display text-lg font-black tracking-tight">
                  Your Bag
                </h2>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close bag"
                  className="w-10 h-10 inline-flex items-center justify-center text-[var(--cream)] hover:text-[#ffffff] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="flex-1 overflow-y-auto p-6">
                {orderConfirmed ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="bg-[#ffffff] border border-[var(--cream-dark)] p-6"
                  >
                    <h3 className="font-hn text-xl font-bold text-[var(--midnight)]">
                      Order Confirmed
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--navy-soft)]">
                      We got your order and will reach out to confirm delivery.
                    </p>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="mt-6 w-full bg-[var(--midnight)] hover:bg-[var(--navy)] text-[#ffffff] font-bold text-xs uppercase tracking-wider py-3.5 transition-colors cursor-pointer"
                    >
                      Continue
                    </button>
                  </motion.div>
                ) : items.length === 0 ? (
                  <div className="flex flex-col gap-5">
                    <div>
                      <p className="font-hn text-lg font-bold text-[var(--midnight)]">
                        Your bag is empty
                      </p>
                    </div>

                    <div className="flex flex-col gap-3">
                      {products.map((product) => (
                        <button
                          key={product.id}
                          type="button"
                          onClick={() => {
                            handleClose();
                            onSelectProduct(product.id);
                          }}
                          className="group flex items-center gap-4 bg-[#ffffff] p-3 text-left transition-opacity hover:opacity-80 cursor-pointer"
                        >
                          <div className="w-16 h-20 bg-[var(--cream)] shrink-0 overflow-hidden flex items-center justify-center">
                            <img
                              src={product.image}
                              alt={product.name}
                              referrerPolicy="no-referrer"
                              className={`w-full h-full ${
                                product.imageFit === "cover"
                                  ? "object-cover"
                                  : "object-contain p-1.5"
                              }`}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-[var(--midnight)] truncate">
                              {product.name}
                            </p>
                            <p className="text-xs text-[var(--navy-soft)] mt-0.5 tabular-nums">
                              {product.price}dt
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[var(--midnight)] shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <ul className="divide-y divide-[var(--cream-dark)]">
                    <AnimatePresence initial={false}>
                      {items.map((item) => (
                        <motion.li
                          key={`${item.id}-${item.size}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 24 }}
                          transition={{
                            duration: 0.22,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="py-5 first:pt-0 flex gap-4"
                        >
                          <div className="w-20 h-24 bg-[#ffffff] shrink-0 flex items-center justify-center overflow-hidden">
                            <img
                              src={item.image}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-contain p-1.5"
                            />
                          </div>

                          <div className="flex-1 flex flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-sm font-semibold text-[var(--midnight)]">
                                  {item.name}
                                </p>
                                <p className="text-xs text-[var(--navy-soft)] mt-0.5">
                                  {item.colorway} · {item.size}
                                </p>
                              </div>
                              <p className="text-sm font-semibold text-[var(--midnight)] tabular-nums">
                                {item.price * item.quantity}dt
                              </p>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center border border-[var(--cream-dark)] bg-[#ffffff]">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateQty(item.id, item.size, -1)
                                  }
                                  aria-label={`Decrease quantity for size ${item.size}`}
                                  className="w-9 h-9 inline-flex items-center justify-center text-[var(--navy)] hover:bg-[var(--cream)] cursor-pointer"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="px-3 text-xs font-bold tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateQty(item.id, item.size, 1)
                                  }
                                  aria-label={`Increase quantity for size ${item.size}`}
                                  className="w-9 h-9 inline-flex items-center justify-center text-[var(--navy)] hover:bg-[var(--cream)] cursor-pointer"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.id, item.size)}
                                aria-label={`Remove size ${item.size}`}
                                className="p-2 text-[var(--navy-soft)] hover:text-[var(--blood)] transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                )}
              </div>

              {/* Drawer Footer */}
              {items.length > 0 && !orderConfirmed && (
                <div className="p-6 bg-[#ffffff] border-t border-[var(--cream-dark)]">
                  <div className="flex items-center justify-between text-sm font-semibold">
                    <span className="text-[var(--navy-soft)]">Subtotal</span>
                    <span className="text-lg font-bold text-[var(--midnight)] tabular-nums">
                      {subtotal}dt
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--navy-soft)]">
                    Delivery calculated at confirmation.
                  </p>
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="mt-4 w-full bg-[var(--blood)] hover:bg-[var(--blood-hover)] active:bg-[var(--blood-dark)] text-[#ffffff] font-bold text-xs uppercase tracking-[0.08em] py-4 transition-colors duration-200 cursor-pointer"
                  >
                    Checkout — {subtotal}dt
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

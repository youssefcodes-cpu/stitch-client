import { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductsSection from "./components/ProductsSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import ProductDetailPage from "./components/ProductDetailPage";
import CartDrawer from "./components/CartDrawer";
import LoadScreen from "./components/LoadScreen";
import { PRODUCTS } from "./data/products";
import {
  prefersReducedMotion,
  smoothScrollTo,
  smoothScrollToElement,
} from "./utils/smoothScroll";
import type { CartItem, GarmentSize, NavSection, Product } from "./types/store";

const HERO_CUTOUT_IMAGE =
  "/assets/aistudio/sahara_hero_black_cutout.png";

function getProductIdFromHash(): string | null {
  const hash = window.location.hash;
  if (hash.startsWith("#/product/")) {
    const id = hash.replace("#/product/", "").trim();
    return PRODUCTS.some((p) => p.id === id) ? id : null;
  }
  return null;
}

export default function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const [activeSection, setActiveSection] = useState<NavSection>("main");
  const [selectedProductId, setSelectedProductId] = useState<string | null>(() =>
    getProductIdFromHash()
  );
  const [bagOpen, setBagOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const syncFromHash = () => {
      const productId = getProductIdFromHash();
      setSelectedProductId(productId);
      if (productId) {
        setActiveSection("products");
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    };
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  useEffect(() => {
    if (selectedProductId) return;
    const sections: NavSection[] = ["main", "products", "about", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as NavSection;
            if (sections.includes(id)) {
              setActiveSection(id);
            }
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );

    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [selectedProductId]);

  // Slow, smooth inertia wheel scrolling on desktop
  useEffect(() => {
    if (prefersReducedMotion() || bagOpen || introVisible) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId: number | null = null;
    let isAnimating = false;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const tick = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.4) {
        currentY = targetY;
        window.scrollTo(0, currentY);
        isAnimating = false;
        rafId = null;
        return;
      }
      currentY += diff * 0.072;
      window.scrollTo(0, currentY);
      rafId = window.requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      const target = e.target as HTMLElement | null;
      if (target && target.closest('[role="dialog"]')) return;

      e.preventDefault();
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      targetY = Math.max(0, Math.min(getMaxScroll(), targetY + delta * 0.85));

      if (!isAnimating) {
        isAnimating = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onNativeScroll = () => {
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onNativeScroll, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onNativeScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [bagOpen, introVisible]);

  const openProductPage = (productId: string) => {
    window.location.hash = `#/product/${productId}`;
    setSelectedProductId(productId);
    setActiveSection("products");
    smoothScrollTo(0, 850);
  };

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    if (selectedProductId) {
      window.location.hash = `#${section}`;
      setSelectedProductId(null);
      window.setTimeout(() => {
        if (document.getElementById(section)) {
          smoothScrollToElement(section, 1150);
        } else {
          smoothScrollTo(0, 950);
        }
      }, 60);
      return;
    }

    smoothScrollToElement(section, 1150);
  };

  const handleAddToCart = (
    product: Product,
    size: GarmentSize,
    quantity: number
  ) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && item.size === size
      );
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          colorway: product.colorway,
          price: product.price,
          size,
          quantity,
          image: product.image,
        },
      ];
    });
    setBagOpen(true);
  };

  const handleUpdateQty = (id: string, size: GarmentSize, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string, size: GarmentSize) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.id === id && item.size === size))
    );
  };

  const bagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const selectedProduct = selectedProductId
    ? PRODUCTS.find((p) => p.id === selectedProductId) ?? null
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--cream)] text-[var(--midnight)] font-body">
      <LoadScreen
        visible={introVisible}
        onComplete={() => setIntroVisible(false)}
      />

      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        ready={!introVisible}
      />

      <main className="flex-1">
        {selectedProduct ? (
          <ProductDetailPage
            product={selectedProduct}
            otherProducts={PRODUCTS.filter((p) => p.id !== selectedProduct.id)}
            onBack={() => handleNavigate("products")}
            onSelectProduct={openProductPage}
            onAddToCart={handleAddToCart}
          />
        ) : (
          <>
            <Hero
              hoodieImage={HERO_CUTOUT_IMAGE}
              onShopDrop={() => handleNavigate("products")}
              ready={!introVisible}
            />
            <ProductsSection
              products={PRODUCTS}
              onSelectProduct={openProductPage}
            />
            <AboutSection />
            <ContactSection />
          </>
        )}
      </main>

      <Footer
        products={PRODUCTS}
        onNavigate={handleNavigate}
        onSelectProduct={openProductPage}
      />

      <CartDrawer
        open={bagOpen}
        items={cartItems}
        products={PRODUCTS}
        onClose={() => setBagOpen(false)}
        onSelectProduct={openProductPage}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}

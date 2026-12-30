'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import ProductImage from '@/components/products/ProductImage';
import { useProductStore, type Category, type Product } from '@/store/productStore';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingCart,
  Sparkles,
} from 'lucide-react';
import { toast } from 'sonner';
import ProductSkeleton from '@/components/products/ProductSkeleton';
import { productHref } from '@/lib/productHref';

interface HeroSlide {
  id: string;
  image: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  href: string;
  bgPos?: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'signature-drop',
    image: '/images/novarix-lookbook.jpg',
    eyebrow: 'NEW SEASON DROP',
    title: 'Everyday, Elevated.',
    subtitle: 'Effortless silhouettes, heavyweight comfort, and timeless layers.',
    ctaLabel: 'Shop Collection',
    href: '/products',
    bgPos: 'object-top',
  },
  {
    id: 'hoodies-street',
    image: '/images/novarix-rooftop-hoodies.jpg',
    eyebrow: 'WINTER ESSENTIALS',
    title: 'Heavyweight Hoodies',
    subtitle: 'Structured fleece and relaxed fits built for all-day wear.',
    ctaLabel: 'Explore Hoodies',
    href: '/products',
    bgPos: 'object-center',
  },
  {
    id: 'ethnic-edit',
    image: '/images/novarix-ethnic-five.jpg',
    eyebrow: 'FESTIVE & HERITAGE',
    title: 'The Ethnic Edit',
    subtitle: 'Handpicked drapes and modern festive statements.',
    ctaLabel: 'Shop Festive',
    href: '/products',
    bgPos: 'object-top',
  },
  {
    id: 'street-tees',
    image: '/images/novarix-street-steps.jpg',
    eyebrow: 'BEST SELLERS',
    title: 'Oversized Graphics',
    subtitle: 'Breathable cotton tees with bold minimal prints.',
    ctaLabel: 'Shop Best Sellers',
    href: '/deals',
    bgPos: 'object-center',
  },
];

const COMBO_EDITS = [
  {
    title: 'Weekend Streetwear Pack',
    subtitle: 'Mix & match oversized tees and hoodies with bundle savings.',
    badge: 'Save up to 25%',
    image: '/images/novarix-street-heritage.jpg',
    href: '/deals',
  },
  {
    title: 'Signature Festive Duo',
    subtitle: 'Curated ethnic drapes paired with minimal statement accents.',
    badge: 'Limited Edit',
    image: '/images/novarix-saree-solo.jpg',
    href: '/deals',
  },
  {
    title: 'Everyday Essentials Set',
    subtitle: 'Complete your daily rotation with our most-loved staples.',
    badge: 'Top Rated',
    image: '/images/novarix-accessories-luxe.jpg',
    href: '/deals',
  },
];

const CATEGORY_FALLBACK_IMAGES = [
  '/images/novarix-saree-solo.jpg',
  '/images/novarix-rooftop-hoodies.jpg',
  '/images/novarix-street-steps.jpg',
  '/images/novarix-ethnic-ensemble.jpg',
  '/images/novarix-accessories-luxe.jpg',
  '/images/novarix-elevated.jpg',
];

const LOOKBOOK_GALLERY = [
  { image: '/images/novarix-lookbook.jpg', alt: 'NOVARIX Lookbook 1' },
  { image: '/images/novarix-rooftop-hoodies.jpg', alt: 'NOVARIX Hoodies' },
  { image: '/images/novarix-ethnic-five.jpg', alt: 'NOVARIX Ethnic' },
  { image: '/images/novarix-street-steps.jpg', alt: 'NOVARIX Streetwear' },
  { image: '/images/novarix-street-heritage.jpg', alt: 'NOVARIX Heritage' },
  { image: '/images/novarix-signature.jpg', alt: 'NOVARIX Signature' },
];

function HomeProductCard({ product, index }: { product: Product; index: number }) {
  const { addItem, setCartOpen } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const productId = product._id || product.id || '';
  const wishlisted = isInWishlist(productId);
  const hasSecondImage = Boolean(product.images && product.images.length > 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ delay: Math.min(index * 0.05, 0.25), duration: 0.4 }}
      className="group flex flex-col"
    >
      <Link href={productHref(product.slug) ?? '/products'} className="flex flex-1 flex-col">
        <div className="relative aspect-[3/4] rounded-xl md:rounded-2xl overflow-hidden bg-surface-container-low mb-3 border border-outline-variant/20">
          {product.images && product.images.length > 0 ? (
            <>
              <ProductImage
                sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 48vw"
                src={product.images[0]}
                alt={product.name}
                fill
                className={`object-cover transition-all duration-500 ${
                  hasSecondImage ? 'group-hover:opacity-0' : 'group-hover:scale-105'
                }`}
              />
              {hasSecondImage && (
                <ProductImage
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 48vw"
                  src={product.images[1]}
                  alt={product.name}
                  fill
                  className="object-cover opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-105"
                />
              )}
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center text-xs text-on-surface-variant/60">
              No image
            </div>
          )}

          {/* Stock Badges */}
          {product.stock !== undefined &&
            product.stock <= (product.lowStockThreshold || 5) &&
            product.stock > 0 && (
              <span className="absolute top-2.5 left-2.5 z-20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md bg-amber-500/90 text-black backdrop-blur-sm">
                Only {product.stock} left
              </span>
            )}
          {product.stock === 0 && (
            <span className="absolute top-2.5 left-2.5 z-20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md bg-rose-600/90 text-white backdrop-blur-sm">
              Sold Out
            </span>
          )}

          {/* Wishlist Button */}
          <button
            type="button"
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            onClick={(e) => {
              e.preventDefault();
              toggleItem({
                id: productId,
                name: product.name,
                price: product.price,
                compareAtPrice: product.compareAtPrice,
                image: product.images?.[0] || '',
                slug: product.slug,
              });
              if (!wishlisted) {
                toast.success('Added to Favourites', { icon: '❤️' });
              } else {
                toast('Removed from Favourites');
              }
            }}
            className={`absolute top-2.5 right-2.5 z-20 w-8 h-8 md:w-9 md:h-9 rounded-full backdrop-blur-md flex items-center justify-center transition-all duration-200 active:scale-90 ${
              wishlisted
                ? 'bg-white/90 text-red-500 opacity-100'
                : 'bg-black/30 text-white md:opacity-0 md:group-hover:opacity-100 hover:bg-primary'
            }`}
          >
            <Heart className="w-4 h-4" fill={wishlisted ? 'currentColor' : 'none'} />
          </button>

          {/* Quick Add to Cart */}
          <button
            type="button"
            aria-label="Add to cart"
            disabled={product.stock === 0}
            onClick={(e) => {
              e.preventDefault();
              addItem({
                id: productId,
                name: product.name,
                price: product.price,
                quantity: 1,
                image: product.images?.[0] || '',
              });
              toast.success(`${product.name} added to cart`, {
                action: {
                  label: 'View Cart',
                  onClick: () => setCartOpen(true),
                },
              });
            }}
            className="absolute bottom-2.5 right-2.5 z-20 w-9 h-9 md:w-10 md:h-10 rounded-full bg-surface/95 text-on-surface shadow-md flex items-center justify-center transition-all duration-200 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 hover:bg-primary hover:text-white active:scale-90 disabled:opacity-40"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>

        <h3 className="font-body-md text-xs sm:text-sm font-medium text-on-surface group-hover:text-primary transition-colors line-clamp-2 leading-snug mb-1">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-xs sm:text-sm font-bold text-on-surface">
            ₹{product.price.toFixed(0)}
          </span>
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <span className="text-[11px] sm:text-xs text-on-surface-variant line-through opacity-60">
              ₹{product.compareAtPrice.toFixed(0)}
            </span>
          )}
        </div>
      </Link>
    </motion.div>
  );
}

export default function Home() {
  const {
    products,
    trendingProducts,
    categories,
    fetchProducts,
    fetchTrendingProducts,
    fetchCategories,
    isLoading,
  } = useProductStore();

  const [slideIndex, setSlideIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<string>('all');

  useEffect(() => {
    fetchCategories();
    fetchTrendingProducts();
    fetchProducts({ sort: 'newest', limit: 12 });
  }, [fetchCategories, fetchTrendingProducts, fetchProducts]);

  // Auto-advance hero slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  // Top-level categories for tabs and Discover Categories section
  const topCategories = useMemo<Category[]>(() => {
    return categories.filter((c) => !c.parentCategory);
  }, [categories]);

  const tabItems = useMemo(() => {
    const dynamicTabs = topCategories.slice(0, 5).map((cat) => ({
      key: cat.slug,
      label: cat.name,
    }));
    return [{ key: 'all', label: 'All New' }, ...dynamicTabs];
  }, [topCategories]);

  // Filter products when a category tab is selected; fall back to fetching from API
  const handleTabSelect = (key: string) => {
    setActiveTab(key);
    if (key === 'all') {
      fetchProducts({ sort: 'newest', limit: 12 });
    } else {
      fetchProducts({ category: key, sort: 'newest', limit: 8 });
    }
  };

  const tabProducts = useMemo(() => products.slice(0, 8), [products]);

  const discoverCards = useMemo(() => {
    if (topCategories.length > 0) {
      return topCategories.slice(0, 6).map((cat, i) => ({
        title: cat.name,
        href: `/products?category=${encodeURIComponent(cat.slug)}`,
        image: CATEGORY_FALLBACK_IMAGES[i % CATEGORY_FALLBACK_IMAGES.length],
      }));
    }
    return [
      { title: 'Apparel & Dresses', href: '/products', image: CATEGORY_FALLBACK_IMAGES[0] },
      { title: 'Hoodies & Winter', href: '/products', image: CATEGORY_FALLBACK_IMAGES[1] },
      { title: 'Oversized Tees', href: '/products', image: CATEGORY_FALLBACK_IMAGES[2] },
      { title: 'Ethnic & Festive', href: '/products', image: CATEGORY_FALLBACK_IMAGES[3] },
      { title: 'Accessories', href: '/products', image: CATEGORY_FALLBACK_IMAGES[4] },
      { title: 'Modern Essentials', href: '/products', image: CATEGORY_FALLBACK_IMAGES[5] },
    ];
  }, [topCategories]);

  const currentSlide = HERO_SLIDES[slideIndex];

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. Full-Bleed Hero Slideshow (botnia.in style) */}
      <section className="relative w-full h-[64svh] min-h-[420px] md:h-[76svh] md:min-h-[520px] max-h-[820px] overflow-hidden bg-black">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0.35, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Link href={currentSlide.href} className="block relative w-full h-full">
              <img
                src={currentSlide.image}
                alt={currentSlide.title}
                className={`w-full h-full object-cover ${currentSlide.bgPos || 'object-center'}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/15" />
            </Link>
          </motion.div>
        </AnimatePresence>

        {/* Slide Copy & CTA */}
        <div className="pointer-events-none absolute inset-0 z-10 max-w-[1440px] mx-auto px-5 md:px-10 flex flex-col justify-end pb-12 md:pb-16">
          <span className="inline-block w-fit px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-[10px] md:text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            {currentSlide.eyebrow}
          </span>
          <h1 className="font-display-lg text-white text-3xl sm:text-4xl md:text-6xl max-w-2xl leading-tight mb-2 md:mb-3">
            {currentSlide.title}
          </h1>
          <p className="text-white/85 text-sm md:text-base max-w-lg mb-5 md:mb-6">
            {currentSlide.subtitle}
          </p>
          <div className="pointer-events-auto">
            <Link
              href={currentSlide.href}
              className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 md:px-8 md:py-3.5 rounded-full text-xs md:text-sm font-semibold hover:bg-primary hover:text-white transition-colors shadow-lg active:scale-95"
            >
              {currentSlide.ctaLabel}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Desktop Arrows */}
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() =>
            setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
          className="hidden md:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 hover:bg-black/65 text-white backdrop-blur-md items-center justify-center transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
          className="hidden md:flex absolute right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 hover:bg-black/65 text-white backdrop-blur-md items-center justify-center transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slide Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Go to slide ${idx + 1}`}
              onClick={() => setSlideIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === slideIndex ? 'w-7 bg-white' : 'w-2 bg-white/45 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. New And Popular (Tabbed Collection Showcase) */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 md:mb-10">
          <div>
            <h2 className="font-headline-xl text-on-surface text-2xl sm:text-3xl md:text-4xl">
              New And Popular
            </h2>
            <p className="text-on-surface-variant text-xs sm:text-sm mt-1">
              Fresh arrivals &amp; community favorites across every edit.
            </p>
          </div>
          <Link
            href={activeTab === 'all' ? '/products' : `/products?category=${encodeURIComponent(activeTab)}`}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:underline underline-offset-4 self-start md:self-auto"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Filter Tabs (horizontally scrollable on mobile) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 md:mb-8 no-scrollbar">
          {tabItems.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => handleTabSelect(tab.key)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all border ${
                  active
                    ? 'bg-on-surface text-surface border-on-surface shadow-sm'
                    : 'bg-surface-container-low text-on-surface-variant border-outline-variant/40 hover:border-on-surface/50 hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {isLoading && tabProducts.length === 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 md:gap-6">
            {[...Array(4)].map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        ) : tabProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 md:gap-6">
            {tabProducts.map((product, index) => (
              <HomeProductCard
                key={product._id || product.id || index}
                product={product}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-14 text-on-surface-variant text-sm border border-dashed border-outline-variant/50 rounded-2xl">
            No products found in this tab yet.{' '}
            <Link href="/products" className="text-primary underline">
              Browse all products
            </Link>
          </div>
        )}
      </section>

      {/* 3. Full-Width Editorial Mid-Banner */}
      <section className="relative w-full h-[36svh] min-h-[250px] md:h-[46svh] md:min-h-[340px] overflow-hidden">
        <Link href="/products" className="block relative w-full h-full group">
          <img
            src="/images/novarix-collection.jpg"
            alt="The Novarix Signature Collection"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent" />
          <div className="absolute inset-0 max-w-[1440px] mx-auto px-5 md:px-10 flex flex-col justify-center">
            <span className="text-white/80 text-[10px] md:text-xs uppercase tracking-[0.25em] mb-2">
              Curated Wardrobe
            </span>
            <h2 className="font-display-sm text-white text-2xl sm:text-3xl md:text-5xl max-w-xl mb-4">
              Crafted for Everyday Versatility.
            </h2>
            <span className="inline-flex items-center gap-2 w-fit bg-white text-black px-5 py-2.5 md:px-7 md:py-3 rounded-full text-xs md:text-sm font-semibold group-hover:bg-primary group-hover:text-white transition-colors">
              Explore Full Catalog <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>
      </section>

      {/* 4. Most Loved ❤️ */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="font-headline-xl text-on-surface text-2xl sm:text-3xl md:text-4xl mb-2">
            Most Loved ❤️
          </h2>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:underline underline-offset-4"
          >
            Shop now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading && trendingProducts.length === 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 md:gap-6">
            {[...Array(4)].map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        ) : trendingProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 md:gap-6">
            {trendingProducts.map((product, index) => (
              <HomeProductCard
                key={product._id || product.id || index}
                product={product}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-on-surface-variant text-sm border border-dashed border-outline-variant/50 rounded-2xl">
            No trending products available at the moment.
          </div>
        )}
      </section>

      {/* 5. Super Saver Combos & Deals */}
      <section className="bg-surface-container-low/60 border-y border-outline-variant/30 py-12 md:py-20">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="text-center mb-8 md:mb-12">
            <span className="inline-flex items-center gap-1.5 text-primary text-[11px] font-semibold uppercase tracking-[0.22em] mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Value Bundles
            </span>
            <h2 className="font-headline-xl text-on-surface text-2xl sm:text-3xl md:text-4xl mb-2">
              Super Saver Combos
            </h2>
            <Link
              href="/deals"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              View All Deals <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible no-scrollbar">
            {COMBO_EDITS.map((combo) => (
              <Link
                key={combo.title}
                href={combo.href}
                className="snap-start shrink-0 w-[78vw] sm:w-[46vw] md:w-auto group relative rounded-2xl overflow-hidden bg-surface border border-outline-variant/30 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={combo.image}
                    alt={combo.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-primary text-on-primary text-[10px] font-bold uppercase tracking-wider shadow">
                    {combo.badge}
                  </span>
                </div>
                <div className="p-4 md:p-5 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-sm md:text-base text-on-surface group-hover:text-primary transition-colors">
                      {combo.title}
                    </h3>
                    <p className="text-xs text-on-surface-variant mt-0.5 line-clamp-1">
                      {combo.subtitle}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0 text-on-surface-variant group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Discover Categories (Desktop Asymmetric Collage + Mobile 2-Col Grid) */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="flex items-end justify-between mb-6 md:mb-10">
          <div>
            <h2 className="font-headline-xl text-on-surface text-2xl sm:text-3xl md:text-4xl">
              Discover Categories
            </h2>
            <p className="text-on-surface-variant text-xs sm:text-sm mt-1">
              Explore collections tailored to your everyday wardrobe.
            </p>
          </div>
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:underline underline-offset-4"
          >
            All Categories <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Desktop Asymmetric Collage (1 large left + 2x2 grid right) */}
        <div className="hidden md:grid md:grid-cols-12 gap-4 h-[560px]">
          {discoverCards[0] && (
            <Link
              href={discoverCards[0].href}
              className="col-span-6 h-full relative rounded-2xl overflow-hidden group border border-outline-variant/30"
            >
              <img
                src={discoverCards[0].image}
                alt={discoverCards[0].title}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between">
                <div>
                  <span className="text-white/75 text-xs uppercase tracking-widest block mb-1">
                    Featured Category
                  </span>
                  <h3 className="text-white text-3xl font-bold">{discoverCards[0].title}</h3>
                </div>
                <span className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          )}

          <div className="col-span-6 grid grid-cols-2 grid-rows-2 gap-4 h-full">
            {discoverCards.slice(1, 5).map((cat) => (
              <Link
                key={cat.title}
                href={cat.href}
                className="relative rounded-2xl overflow-hidden group border border-outline-variant/30"
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <h3 className="text-white text-lg font-semibold">{cat.title}</h3>
                  <ArrowRight className="w-4 h-4 text-white/80 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile 2-Column Grid */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          {discoverCards.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="relative aspect-[3/4] rounded-xl overflow-hidden group border border-outline-variant/30"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="text-white text-sm font-semibold leading-tight">{cat.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. Community Lookbook Strip */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-8 pb-12 md:pb-20">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-headline-sm text-on-surface text-lg md:text-2xl">
            Styled by the Community
          </h2>
          <Link
            href="/products"
            className="text-xs sm:text-sm font-medium text-on-surface-variant hover:text-primary transition-colors"
          >
            @novarix
          </Link>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
          {LOOKBOOK_GALLERY.map((item) => (
            <Link
              key={item.alt}
              href="/products"
              className="relative aspect-square rounded-lg md:rounded-xl overflow-hidden group border border-outline-variant/20"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* 8. Novarix Circle (Newsletter) */}
      <section className="bg-surface-container-low border-outline-variant/30 relative overflow-hidden border-t py-14 md:py-24">
        <div className="bg-gradient-brand-soft absolute inset-0 pointer-events-none" />
        <div className="max-w-3xl mx-auto px-5 text-center relative z-10">
          <span className="font-label-md text-primary uppercase tracking-[0.28em] mb-3 block text-xs">
            Join Membership
          </span>
          <h2 className="font-display-sm text-on-surface mb-3 text-2xl sm:text-3xl md:text-4xl">
            Novarix Circle
          </h2>
          <p className="font-body-md text-on-surface-variant mb-8 text-sm md:text-base max-w-xl mx-auto">
            Early access to new seasonal drops, member-only pricing, and priority rewards on every order.
          </p>
          <form
            className="flex flex-col sm:flex-row gap-3 justify-center max-w-[480px] mx-auto"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success('Welcome to the Novarix Circle.');
            }}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              required
              className="flex-1 bg-surface border border-outline-variant/50 rounded-full px-5 py-3.5 text-sm text-on-surface focus:outline-none focus:border-primary transition-colors"
            />
            <button
              type="submit"
              className="bg-primary text-on-primary px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold hover:bg-primary-container hover:text-on-primary-container active:scale-95 transition-all shadow-lg shadow-primary/20 whitespace-nowrap"
            >
              Request Access
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

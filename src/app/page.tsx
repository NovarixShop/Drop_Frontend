'use client';

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import ProductImage from '@/components/products/ProductImage';
import { useProductStore } from '@/store/productStore';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { ShoppingCart, Heart } from 'lucide-react';
import { toast } from 'sonner';
import ProductSkeleton from '@/components/products/ProductSkeleton';
import HeroCube from '@/components/home/HeroCube';
import CountingTiles from '@/components/home/CountingTiles';
import { productHref } from '@/lib/productHref';

export default function Home() {
  const { trendingProducts, fetchTrendingProducts, isLoading } = useProductStore();
  const { addItem, setCartOpen } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const heroRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 150]);

  useEffect(() => {
    fetchTrendingProducts();
  }, [fetchTrendingProducts]);

  return (
    <div className="pt-2 md:pt-4">
      {/* Hero Collage Section */}
      <section ref={heroRef} className="max-w-[1440px] mx-auto px-4 md:px-6 py-4 md:py-6">
        <div className="flex flex-col gap-4 md:grid md:h-[clamp(32rem,calc(100svh-var(--nav-h)-3rem),50rem)] md:grid-cols-12 md:grid-rows-2">
          {/* Main Large Feature: Fashion */}
          <div className="md:col-span-7 md:row-span-2 relative overflow-hidden rounded-2xl group hero-collage-item h-[480px] md:h-auto">
            <div className="scrim-bottom-soft absolute inset-0 z-10 pointer-events-none"></div>
            <HeroCube
              images={[
                '/images/novarix-lookbook.jpg',
                '/images/novarix-collection.jpg',
                '/images/novarix-saree-solo.jpg',
              ]}
              direction="left-to-right"
              intervalMs={5000}
              initialDelayMs={0}
              bgPosition="bg-[center_top]"
              parallaxY={y1}
            />
            <div className="absolute bottom-6 left-6 right-6 z-20 md:bottom-10 md:left-10 md:right-10">
              <span className="bg-primary px-2.5 py-1 rounded-full text-white font-label-md text-[10px] tracking-widest uppercase mb-2 inline-block">Fashion</span>
              <h1 className="font-display-lg text-white mb-4">Effortless<br />Elegance.</h1>
              <Link href="/products?category=fashion">
                <button className="bg-white text-black px-8 py-3.5 rounded-xl font-label-md hover:bg-primary-container hover:text-white transition-all duration-300 active:scale-95 shadow-lg">Explore Collection</button>
              </Link>
            </div>
          </div>
          
          {/* Secondary: Tech */}
          <div className="md:col-span-5 md:row-span-1 relative overflow-hidden rounded-2xl group hero-collage-item h-[260px] md:h-auto">
            <div className="scrim-bottom-soft absolute inset-0 z-10 pointer-events-none"></div>
            <HeroCube
              images={[
                '/images/novarix-tech-essentials.jpg',
                '/images/novarix-outdoor.jpg',
                '/images/novarix-elevated.jpg',
                '/images/novarix-ethnic-ensemble.jpg',
              ]}
              direction="bottom-to-top"
              intervalMs={5200}
              initialDelayMs={1500}
              bgPosition="bg-center"
              parallaxY={y2}
            />
            <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8 flex flex-col items-start gap-2.5 z-20">
              {/* <span className="text-white/80 font-label-md text-[10px] tracking-widest uppercase mb-1">Tech</span> */}
              <h2 className="font-headline-xl text-white">Elevated Everyday.</h2>
              <Link href="/products?category=tech" className="text-white font-label-md underline underline-offset-8 hover:text-primary-fixed transition-colors">Explore Essentials</Link>
            </div>
          </div>

          {/* Tertiary: Accessories */}
          <div className="md:col-span-5 md:row-span-1 relative overflow-hidden rounded-2xl group hero-collage-item h-[260px] md:h-auto">
            <div className="scrim-bottom-soft absolute inset-0 z-10 pointer-events-none"></div>
            <HeroCube
              images={[
                '/images/novarix-accessories-luxe.jpg',
                '/images/novarix-signature.jpg',
                '/images/novarix-street-heritage.jpg',
              ]}
              direction="right-to-left"
              intervalMs={5400}
              initialDelayMs={3000}
              bgPosition="bg-center"
              parallaxY={y3}
            />
            <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8 flex flex-col items-start gap-3 z-20">
              {/* <span className="text-white font-label-md text-[10px] tracking-widest uppercase mb-1 block">Accessories</span> */}
              <h2 className="font-headline-xl text-white">The Finishing Touch</h2>
              <Link href="/products?category=accessories">
                <button className="bg-white text-black px-8 py-3.5 rounded-xl font-label-md hover:bg-primary-container hover:text-white transition-all duration-300 active:scale-95 shadow-lg">Explore Accessories</button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The Essence of LUXE (Editorial) */}
      <section className="mx-auto max-w-4xl px-6 py-20 text-center md:py-40">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display-sm text-on-surface mb-8"
        >
          Curated for the Modern Wardrobe & Lifestyle.
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-body-lg text-on-surface-variant text-xl md:text-2xl leading-relaxed"
        >
          We bring together timeless style, exceptional craftsmanship, and everyday versatility. Every piece in our catalog is handpicked for superior quality, enduring comfort, and effortless sophistication.
        </motion.p>
      </section>

      {/* Featured Categories - Sticky Overlap */}
      <section className="relative mx-auto mb-20 max-w-[1440px] px-4 md:px-6 py-8 md:mb-32">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between md:mb-12">
          <h2 className="font-headline-xl text-on-surface text-3xl md:text-5xl">THE NOVARIX EDIT</h2>
        </div>
        
        <div className="flex flex-col gap-8 relative">
          {[
            {
              title: "Signature Details",
              images: [
                "/images/novarix-signature.jpg",
                "/images/novarix-rooftop-hoodies.jpg",
              ],
              direction: "left-to-right" as const,
              intervalMs: 5200,
              initialDelayMs: 600,
              link: "/products?category=tech",
              bgPos: "bg-center"
            },
            {
              title: "Timeless Apparel",
              images: [
                "/images/novarix-lookbook.jpg",
                "/images/novarix-ethnic-five.jpg",
              ],
              direction: "bottom-to-top" as const,
              intervalMs: 5500,
              initialDelayMs: 1800,
              link: "/products?category=fashion",
              bgPos: "bg-[center_top]"
            },
            {
              title: "Modern Essentials",
              images: [
                "/images/novarix-elevated.jpg",
                "/images/novarix-street-steps.jpg",
              ],
              direction: "right-to-left" as const,
              intervalMs: 5800,
              initialDelayMs: 3000,
              link: "/products?category=accessories",
              bgPos: "bg-center"
            },
          ].map((cat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="sticky w-full origin-top"
              style={{
                top: `calc(var(--nav-h) + 1rem + ${i * 2}rem)`,
                zIndex: i + 1,
              }}
            >
              <Link href={cat.link} className="relative block w-full h-[clamp(18rem,48svh,32rem)] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden group shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.3)] border border-outline-variant/30 bg-surface">
                <HeroCube
                  images={cat.images}
                  direction={cat.direction}
                  intervalMs={cat.intervalMs}
                  initialDelayMs={cat.initialDelayMs}
                  bgPosition={cat.bgPos}
                />
                <div className="scrim-bottom absolute inset-0 z-10 pointer-events-none"></div>
                <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 md:p-16">
                  <span className="text-white/80 font-label-md tracking-widest uppercase mb-4 block transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">Shop Collection</span>
                  <h3 className="font-headline-xl text-white text-4xl md:text-7xl transform translate-y-0 group-hover:-translate-y-4 transition-transform duration-500">{cat.title}</h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trending Now / Bento Grid Section */}
      <section className="bg-surface relative mx-auto mt-10 max-w-[1440px] rounded-t-[2rem] px-6 py-20 shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.05)] md:rounded-t-[3rem] md:py-32">
        <div className="hairline absolute top-0 left-1/2 h-px w-[80%] -translate-x-1/2"></div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between md:mb-16"
        >
          <div>
            <h2 className="font-headline-xl text-on-surface text-3xl md:text-5xl">Most Coveted</h2>
            <p className="text-on-surface-variant font-body-md mt-2">Signature pieces loved by our community this season.</p>
          </div>
          <Link href="/products" className="font-label-md text-primary flex items-center gap-2 hover:gap-3 transition-all duration-300 group">
            View All <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
          </Link>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {trendingProducts.length > 0 ? (
              trendingProducts.map((product, index) => (
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
                  key={product._id || product.id || index}
                  className="group cursor-pointer flex flex-col"
                >
                  <Link href={productHref(product.slug) ?? "/products"} className="flex-1 flex flex-col">
                    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-surface-container-low mb-6 soft-shadow">
                      {product.images && product.images.length > 0 ? (
                        <ProductImage 
                          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" 
                          src={product.images[0]} 
                          alt={product.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-on-surface-variant/50">No image</div>
                      )}

                      {/* Low Stock Badge */}
                      {product.stock !== undefined && product.stock <= (product.lowStockThreshold || 5) && product.stock > 0 && (
                        <span className="absolute top-4 left-4 z-20 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-lg bg-amber-500/90 text-black backdrop-blur-sm shadow-md animate-pulse">
                          Only {product.stock} left!
                        </span>
                      )}
                      {product.stock === 0 && (
                        <span className="absolute top-4 left-4 z-20 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-lg bg-rose-600/90 text-white backdrop-blur-sm shadow-md">
                          Out of Stock
                        </span>
                      )}

                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          toggleItem({
                            id: product._id || product.id || '',
                            name: product.name,
                            price: product.price,
                            compareAtPrice: product.compareAtPrice,
                            image: product.images?.[0] || '',
                            slug: product.slug,
                          });
                          if (!isInWishlist(product._id || product.id || '')) {
                            toast.success('Added to Wishlist', { icon: '❤️' });
                          } else {
                            toast('Removed from Wishlist');
                          }
                        }}
                        className={`absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 dark:bg-black/20 backdrop-blur-md flex items-center justify-center transition-all duration-300 md:opacity-0 transform md:translate-y-4 md:group-hover:opacity-100 md:group-hover:translate-y-0 z-20 active:scale-90 ${isInWishlist(product._id || product.id || '') ? 'text-red-500 opacity-100 translate-y-0' : 'text-white hover:bg-primary hover:text-white'}`}
                      >
                        <Heart className="w-5 h-5" fill={isInWishlist(product._id || product.id || '') ? "currentColor" : "none"} />
                      </button>
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          addItem({
                            id: product._id || product.id || '',
                            name: product.name,
                            price: product.price,
                            quantity: 1,
                            image: product.images?.[0] || ''
                          });
                          toast.success(`${product.name} added to cart`, {
                            action: {
                              label: 'View Cart',
                              onClick: () => setCartOpen(true)
                            },
                          });
                        }}
                        className="absolute bottom-4 right-4 w-12 h-12 bg-surface rounded-full flex items-center justify-center shadow-lg md:opacity-0 md:translate-y-4 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-300 z-10 hover:bg-primary hover:text-white active:scale-90 text-on-surface"
                      >
                        <ShoppingCart className="w-5 h-5" />
                      </button>
                    </div>
                      <div className="flex justify-between items-start gap-4">
                        <h3 className="font-body-md font-semibold text-on-surface group-hover:text-primary transition-colors line-clamp-2 min-h-[2.5rem] flex-1">{product.name}</h3>
                        <div className="flex items-center gap-2 shrink-0">
                          <p className="text-[#00C853] font-label-md font-bold whitespace-nowrap">₹{product.price.toFixed(2)}</p>
                          {product.compareAtPrice && product.compareAtPrice > product.price && (
                            <p className="text-on-surface-variant font-label-md line-through opacity-60 text-xs whitespace-nowrap">
                              ₹{product.compareAtPrice.toFixed(2)}
                            </p>
                          )}
                        </div>
                      </div>
                  </Link>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-20 text-on-surface-variant font-body-md border border-dashed border-outline-variant/50 rounded-2xl">
                No trending products available at the moment.
              </div>
            )}
          </div>
        )}
      </section>

      {/* The Private Club (Newsletter) */}
      <section className="bg-surface-container-low border-outline-variant/30 relative overflow-hidden border-y py-20 md:py-32">
        <div className="bg-gradient-brand-soft absolute inset-0"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-label-md text-primary uppercase tracking-[0.3em] mb-6 block">Join Membership</span>
            <h2 className="font-display-sm text-on-surface mb-6 text-4xl md:text-5xl">Novarix Circle</h2>
            <p className="font-body-lg text-on-surface-variant mb-12 text-lg md:text-xl max-w-2xl mx-auto">
              Join our private member list for early access to new seasonal edits, member only pricing, and priority rewards on every order.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 justify-center max-w-[512px] mx-auto" onSubmit={(e) => { e.preventDefault(); toast.success('Welcome to the inner circle.'); }}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                required
                className="flex-1 bg-surface border border-outline-variant/50 rounded-xl px-6 py-4 font-body-md text-on-surface focus:outline-none focus:border-primary transition-colors"
              />
              <button 
                type="submit"
                className="bg-primary text-on-primary px-8 py-4 rounded-xl font-label-md hover:bg-primary-container hover:text-on-primary-container active:scale-95 transition-all shadow-lg shadow-primary/20 whitespace-nowrap"
              >
                Request Access
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Counting Tile Landing Section */}
      <CountingTiles />
    </div>
  );
}

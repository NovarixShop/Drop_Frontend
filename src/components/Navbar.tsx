'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import {
  ShoppingCart,
  LogOut,
  Search,
  Heart,
  User,
  Package,
  ChevronDown,
  Sparkles,
  MoreVertical,
  X,
} from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const { isAuthenticated, user, logout } = useAuthStore();
  const { setCartOpen, items } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close dropdown on route change
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setUserMenuOpen(false);
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }

  const navLinks = [
    { label: 'Products', href: '/products' },
    { label: 'Deals', href: '/deals' },
    { label: 'Rewards', href: '/rewards' },
    { label: 'My Orders', href: '/orders' },
    { label: 'About Us', href: '/about' },
  ];

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="sticky top-0 z-50 w-full px-3 sm:px-6 pt-2.5 md:pt-3 transition-all duration-300"
    >
      <div
        className={`relative flex justify-between items-center px-4 md:px-6 py-2.5 max-w-[1440px] mx-auto rounded-2xl border backdrop-blur-2xl transition-all duration-300 ${
          scrolled
            ? 'bg-surface/90 border-outline-variant/50 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.35)]'
            : 'bg-surface/70 border-outline-variant/30 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.18)]'
        }`}
      >
        <div className="flex items-center gap-6 lg:gap-9">
          <Link href="/" className="flex items-center gap-2 group shrink-0 pl-1" aria-label="NOVARIX Home">
            <Image
              src="/logo-dark.png"
              alt="NOVARIX"
              width={180}
              height={28}
              priority
              className="h-5 md:h-6 w-auto object-contain hidden dark:block transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <Image
              src="/logo-light.png"
              alt="NOVARIX"
              width={180}
              height={28}
              priority
              className="h-5 md:h-6 w-auto object-contain block dark:hidden transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </Link>
          <div className="hidden md:flex items-center gap-1 rounded-full bg-surface-container-low/75 border border-outline-variant/30 p-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? 'text-primary font-semibold'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="navbar-active-indicator"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-primary/12 border border-primary/25 shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                  {link.label === 'My Orders' && (
                    <span className="relative z-10 inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-primary/15 text-primary">
                      Track
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5 md:gap-3 shrink-0">
          {/* Mobile Search Button */}
          {pathname === '/products' && (
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="md:hidden w-9 h-9 rounded-full bg-surface-container-low/80 border border-outline-variant/40 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
              aria-label={searchOpen ? 'Close search' : 'Search products'}
            >
              {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
            </button>
          )}

          {/* Desktop Search Input */}
          {pathname === '/products' && (
            <div className="hidden md:flex relative">
              <div className={`flex items-center bg-surface-container-low/80 rounded-full px-3.5 py-1.5 border border-outline-variant/40 focus-within:border-primary/60 transition-all ${searchOpen ? 'w-64' : 'w-48'} overflow-hidden`}>
                <Search className="text-on-surface-variant w-4 h-4 flex-shrink-0 mr-2 cursor-pointer" onClick={() => setSearchOpen(true)} />
                <input 
                  className="bg-transparent border-none focus:ring-0 text-sm w-full outline-none placeholder:text-on-surface-variant/70 text-on-surface" 
                  placeholder="Search products..." 
                  type="text"
                  onFocus={() => setSearchOpen(true)}
                  onBlur={() => setSearchOpen(false)}
                />
              </div>
            </div>
          )}

          {/* Mobile Controls: Theme Toggle + 3-Dots Menu (Favourites, Cart & Account) */}
          <div className="flex md:hidden items-center gap-1 rounded-full bg-surface-container-low/75 border border-outline-variant/30 p-1" ref={mobileMenuRef}>
            <ThemeToggle />
            <div className="relative">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="relative p-2 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all"
                aria-label="More options"
                title="Menu"
              >
                <MoreVertical className="w-[18px] h-[18px]" />
                {(cartItemCount > 0 || wishlistItems.length > 0) && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
                )}
              </button>

              <AnimatePresence>
                {mobileMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-60 bg-surface-container-lowest border border-outline-variant/50 rounded-2xl shadow-2xl p-2 z-50 overflow-hidden"
                  >
                    <Link
                      href="/wishlist"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-surface-container text-on-surface hover:text-primary transition-colors"
                    >
                      <span className="flex items-center gap-2.5 text-xs font-semibold">
                        <Heart className="w-4 h-4 text-primary" />
                        Favourites
                      </span>
                      {wishlistItems.length > 0 && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary text-on-primary">
                          {wishlistItems.length}
                        </span>
                      )}
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setCartOpen(true);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-surface-container text-on-surface hover:text-primary transition-colors text-left"
                    >
                      <span className="flex items-center gap-2.5 text-xs font-semibold">
                        <ShoppingCart className="w-4 h-4 text-primary" />
                        Add to Cart
                      </span>
                      {cartItemCount > 0 && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary text-on-primary">
                          {cartItemCount}
                        </span>
                      )}
                    </button>

                    <div className="border-t border-outline-variant/30 my-1.5" />

                    {isAuthenticated ? (
                      <>
                        <Link
                          href="/profile"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-surface-container text-xs font-medium text-on-surface-variant hover:text-primary transition-colors"
                        >
                          <User className="w-4 h-4" />
                          <span>My Profile</span>
                        </Link>
                        <Link
                          href="/orders"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-surface-container text-xs font-medium text-on-surface-variant hover:text-primary transition-colors"
                        >
                          <Package className="w-4 h-4" />
                          <span>My Orders</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            logout();
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-red-500 hover:bg-red-500/10 transition-colors text-left"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </>
                    ) : (
                      <div className="p-1 space-y-1.5">
                        <Link
                          href="/login"
                          onClick={() => setMobileMenuOpen(false)}
                          className="w-full flex items-center justify-center bg-primary text-on-primary py-2 px-3 rounded-xl font-label-md text-xs hover:opacity-90 transition-opacity"
                        >
                          Sign In
                        </Link>
                        <Link
                          href="/register"
                          onClick={() => setMobileMenuOpen(false)}
                          className="w-full flex items-center justify-center border border-outline-variant text-on-surface py-2 px-3 rounded-xl font-label-md text-xs hover:border-primary hover:text-primary transition-colors"
                        >
                          Create Account
                        </Link>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Desktop Controls: Theme, Wishlist, Cart */}
          <div className="hidden md:flex items-center gap-1 rounded-full bg-surface-container-low/75 border border-outline-variant/30 p-1">
            <ThemeToggle />
            
            <Link 
              href="/wishlist"
              className="relative p-2 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all"
              title="Wishlist"
              aria-label="Wishlist"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary text-on-primary text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-sm animate-in zoom-in">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <button 
              onClick={() => setCartOpen(true)}
              className="relative p-2 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all"
              title="Shopping Cart"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="w-[18px] h-[18px]" />
              {cartItemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary text-on-primary text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-sm animate-in zoom-in">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
          
          {/* User Account Menu with interactive Dropdown (Desktop) */}
          <div className="hidden md:block relative" ref={userMenuRef}>
            {isAuthenticated ? (
              <button
                onClick={() => setUserMenuOpen((prev) => !prev)}
                className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-full border border-outline-variant/60 bg-surface-container-low hover:border-primary/50 transition-all cursor-pointer focus:outline-none"
                aria-label="Account menu"
              >
                <div className="w-7 h-7 rounded-full bg-primary text-on-primary font-bold text-xs flex items-center justify-center shadow-sm">
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span className="hidden sm:inline-block font-label-md text-xs text-on-surface max-w-[90px] truncate">
                  {user?.name?.split(' ')[0] || 'Account'}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-on-surface-variant transition-transform duration-200 ${userMenuOpen ? 'rotate-180' : ''}`} />
              </button>
            ) : (
              <button
                onClick={() => setUserMenuOpen((prev) => !prev)}
                className="flex items-center gap-1.5 p-2 rounded-full border border-outline-variant/60 bg-surface-container text-on-surface-variant hover:text-primary hover:border-primary transition-all focus:outline-none"
                aria-label="Sign In or Register"
                title="Account"
              >
                <User className="w-4 h-4" />
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${userMenuOpen ? 'rotate-180' : ''}`} />
              </button>
            )}

            {/* Dropdown Menu */}
            <AnimatePresence>
              {userMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-64 bg-surface-container-lowest border border-outline-variant/50 rounded-2xl shadow-2xl p-2 z-50 overflow-hidden"
                >
                  {isAuthenticated ? (
                    <>
                      {/* User Header */}
                      <div className="px-3.5 py-3 border-b border-outline-variant/30 mb-1.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-full bg-primary/20 text-primary font-bold text-sm flex items-center justify-center shrink-0">
                            {user?.name?.charAt(0).toUpperCase() || 'U'}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold text-xs text-on-surface truncate">
                              {user?.name || 'Customer'}
                            </p>
                            <p className="text-[11px] text-on-surface-variant truncate">
                              {user?.email}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* My Profile */}
                      <Link
                        href="/profile"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-surface-container text-on-surface hover:text-primary transition-colors group mb-0.5"
                      >
                        <div className="w-8 h-8 rounded-lg bg-surface-container text-on-surface-variant flex items-center justify-center shrink-0 group-hover:text-primary">
                          <User className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-xs flex items-center justify-between">
                            <span>My Profile</span>
                            <span className="text-[10px] font-normal px-1.5 py-0.5 rounded bg-surface-container-high text-on-surface-variant">Details</span>
                          </p>
                          <p className="text-[10px] text-on-surface-variant truncate">
                            Name, phone & shipping address
                          </p>
                        </div>
                      </Link>

                      {/* Prominent My Orders Item */}
                      <Link
                        href="/orders"
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-primary/10 text-on-surface hover:text-primary transition-colors group mb-0.5"
                      >
                        <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                          <Package className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-xs flex items-center justify-between">
                            <span>My Orders</span>
                            <span className="text-[10px] font-normal px-1.5 py-0.5 rounded bg-primary/15 text-primary">Track</span>
                          </p>
                          <p className="text-[10px] text-on-surface-variant truncate">
                            History, status & invoices
                          </p>
                        </div>
                      </Link>

                      {/* Wishlist */}
                      <Link
                        href="/wishlist"
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-surface-container text-on-surface hover:text-primary transition-colors group mb-0.5"
                      >
                        <div className="w-8 h-8 rounded-lg bg-surface-container text-on-surface-variant flex items-center justify-center shrink-0 group-hover:text-primary">
                          <Heart className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-xs flex items-center justify-between">
                            <span>Wishlist</span>
                            {wishlistItems.length > 0 && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-surface-container-high text-on-surface font-bold">
                                {wishlistItems.length}
                              </span>
                            )}
                          </p>
                          <p className="text-[10px] text-on-surface-variant truncate">Saved favorites</p>
                        </div>
                      </Link>

                      {/* Rewards */}
                      <Link
                        href="/rewards"
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-surface-container text-on-surface hover:text-primary transition-colors group mb-1.5"
                      >
                        <div className="w-8 h-8 rounded-lg bg-surface-container text-on-surface-variant flex items-center justify-center shrink-0 group-hover:text-amber-500">
                          <Sparkles className="w-4 h-4 text-amber-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-xs">Rewards & Coupons</p>
                          <p className="text-[10px] text-on-surface-variant truncate">Scratch cards & discounts</p>
                        </div>
                      </Link>

                      {/* Divider & Logout */}
                      <div className="border-t border-outline-variant/30 pt-1.5">
                        <button
                          onClick={() => {
                            setUserMenuOpen(false);
                            logout();
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-red-500 hover:bg-red-500/10 transition-colors text-left"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="px-3.5 py-3 border-b border-outline-variant/30 mb-2">
                        <p className="font-bold text-xs text-on-surface">Welcome to NOVARIX</p>
                        <p className="text-[11px] text-on-surface-variant mt-0.5">
                          Sign in to manage orders and rewards.
                        </p>
                      </div>

                      <div className="p-1 space-y-1">
                        <Link
                          href="/login"
                          className="w-full flex items-center justify-center bg-primary text-on-primary py-2 px-3 rounded-xl font-label-md text-xs hover:opacity-90 transition-opacity"
                        >
                          Sign In
                        </Link>
                        <Link
                          href="/register"
                          className="w-full flex items-center justify-center border border-outline-variant text-on-surface py-2 px-3 rounded-xl font-label-md text-xs hover:border-primary hover:text-primary transition-colors"
                        >
                          Create Account
                        </Link>
                      </div>

                      <div className="border-t border-outline-variant/30 mt-2 pt-2">
                        <Link
                          href="/orders"
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
                        >
                          <Package className="w-4 h-4 text-primary" />
                          <span>Track My Order</span>
                        </Link>
                      </div>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile Expandable Search Bar (prevents overlapping logo) */}
      <AnimatePresence>
        {searchOpen && pathname === '/products' && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="md:hidden mt-2 max-w-[1440px] mx-auto"
          >
            <div className="flex items-center bg-surface/95 backdrop-blur-2xl rounded-2xl px-4 py-2.5 border border-outline-variant/50 shadow-lg">
              <Search className="text-on-surface-variant w-4 h-4 flex-shrink-0 mr-2.5" />
              <input
                autoFocus
                className="bg-transparent border-none focus:ring-0 text-sm w-full outline-none placeholder:text-on-surface-variant/70 text-on-surface"
                placeholder="Search products..."
                type="text"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1 text-on-surface-variant hover:text-on-surface"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}


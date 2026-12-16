import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import {
  Phone,
  MapPin,
  Globe,
  Clock,
  Star,
  ArrowUpRight,
  Menu as MenuIcon,
  X,
  ChevronRight,
  Navigation,
  Sparkles,
  Scissors,
  Heart,
  Maximize2
} from 'lucide-react';

interface ServiceCategory {
  num: string;
  title: string;
  description: string;
  items: string[];
  image: string;
  alt: string;
}

interface GalleryItem {
  id: string;
  caption: string;
  span: string;
  image: string;
}

function FacebookIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const SALON = {
  name: 'Salon Gallery',
  category: 'Beauty Salon',
  locationLabel: 'West Junction, Houston, Texas',
  addressLine1: '4978K Hwy 6 N',
  addressLine2: 'Houston, TX 77084, United States',
  phoneDisplay: '+1 281-345-6779',
  phoneHref: 'tel:+12813456779',
  websiteDisplay: 'salongallery.me',
  websiteUrl: 'https://salongallery.me',
  facebookUrl: 'https://www.facebook.com/',
  rating: '4.8',
  reviewSummary: '4.8/5 (48 Google reviews)',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=4978K+Hwy+6+N+Houston+TX+77084',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=4978K%20Hwy%206%20N,%20Houston,%20TX%2077084&t=&z=15&ie=UTF8&iwloc=&output=embed'
};

const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    num: '01',
    title: 'Brow Services',
    description:
      'Enhance your natural features with carefully shaped and beautifully defined brows.',
    items: ['Eyebrow Threading', 'Eyebrow Tinting'],
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1100&q=85',
    alt: 'Illustrative brow shaping and beauty studio detail'
  },
  {
    num: '02',
    title: 'Hair Services',
    description:
      'Refresh your look with personalized hair services, from beautiful cuts to vibrant color.',
    items: ['Haircuts', 'Hair Coloring', 'Highlights'],
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1100&q=85',
    alt: 'Illustrative modern beauty salon styling interior'
  },
  {
    num: '03',
    title: 'Waxing Services',
    description: 'Enjoy professional waxing services for a smooth, polished finish.',
    items: ['Body Waxing', 'Facial Waxing'],
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1100&q=85',
    alt: 'Illustrative clean beauty care and facial treatment setting'
  }
];

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'sg-1',
    caption: 'Illustrative bright salon styling space',
    span: 'md:col-span-2 md:row-span-2',
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=85'
  },
  {
    id: 'sg-2',
    caption: 'Illustrative hair coloring and highlights inspiration',
    span: 'md:col-span-1 md:row-span-1',
    image:
      'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 'sg-3',
    caption: 'Illustrative brow styling and detail',
    span: 'md:col-span-1 md:row-span-1',
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 'sg-4',
    caption: 'Illustrative modern haircut finish',
    span: 'md:col-span-1 md:row-span-1',
    image:
      'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 'sg-5',
    caption: 'Illustrative serene beauty and waxing suite',
    span: 'md:col-span-1 md:row-span-1',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85'
  }
];

const REVIEWS = [
  {
    id: 'rev-1',
    quote: 'I just got my haircut done and i am extremely happy with it.',
    author: 'Devanshi Ganatra'
  },
  {
    id: 'rev-2',
    quote: 'Her work is always done well, and her prices are fair.',
    author: 'Nicole Da Sant-Ryan'
  }
];

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' }
];

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, delay, ease: easeCurve }
  })
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || lightboxItem ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen, lightboxItem]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 78;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#282525] selection:bg-[#C58F91] selection:text-white overflow-x-hidden">
      {/* =====================================================================
          STICKY NAVIGATION BAR
      ===================================================================== */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#EAD8D4] py-3.5 shadow-[0_6px_24px_rgba(40,37,37,0.05)]'
            : 'bg-[#FAF8F5]/90 backdrop-blur-sm border-b border-[#EAD8D4]/60 py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, '#home')}
            className="flex flex-col focus:outline-none"
          >
            <span className="font-serif-editorial text-2xl sm:text-3xl font-semibold tracking-[0.04em] text-[#282525] leading-none">
              {SALON.name}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B69A72] mt-1">
              {SALON.category} · Houston
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-xs uppercase tracking-[0.16em] font-semibold text-[#282525]/80 hover:text-[#C58F91] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={SALON.phoneHref}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#282525] text-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#C58F91] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#B69A72]" />
              <span>Book Appointment</span>
            </a>

            <a
              href={SALON.phoneHref}
              aria-label={`Call ${SALON.phoneDisplay}`}
              className="sm:hidden p-2.5 rounded-full bg-[#282525] text-[#FAF8F5]"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2.5 rounded-full border border-[#EAD8D4] bg-white text-[#282525] cursor-pointer"
            >
              <MenuIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-50 bg-[#282525]/45 backdrop-blur-sm lg:hidden"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
              className="ml-auto h-full w-[85%] max-w-sm bg-[#FAF8F5] p-7 flex flex-col justify-between border-l border-[#EAD8D4]"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#EAD8D4]">
                  <div>
                    <p className="font-serif-editorial text-2xl font-semibold text-[#282525]">
                      {SALON.name}
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#B69A72]">
                      {SALON.locationLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="p-2 rounded-full bg-white border border-[#EAD8D4] text-[#282525]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-7 flex flex-col gap-1.5" aria-label="Mobile Navigation">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.href)}
                      className="font-serif-editorial text-2xl font-medium text-[#282525] hover:text-[#C58F91] py-2.5 flex items-center justify-between border-b border-[#EAD8D4]/70"
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="w-4 h-4 text-[#B69A72]" />
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-5 border-t border-[#EAD8D4] space-y-3">
                <a
                  href={SALON.phoneHref}
                  className="w-full py-3.5 px-5 rounded-full bg-[#282525] text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#C58F91]"
                >
                  <Phone className="w-4 h-4 text-[#B69A72]" />
                  <span>Book Appointment · {SALON.phoneDisplay}</span>
                </a>
                <a
                  href={SALON.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-5 rounded-full border border-[#EAD8D4] bg-white text-[#282525] text-xs font-semibold flex items-center justify-center gap-2"
                >
                  <Navigation className="w-4 h-4 text-[#C58F91]" />
                  <span>Get Directions</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          HERO SECTION
      ===================================================================== */}
      <section id="home" className="py-12 sm:py-16 lg:py-24 px-4 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.05}
              className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B69A72]"
            >
              {SALON.locationLabel}
            </motion.p>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.18}
              className="font-serif-editorial text-5xl sm:text-6xl lg:text-7xl font-semibold text-[#282525] leading-[1.03] tracking-tight"
            >
              Your Beauty,{' '}
              <span className="italic font-normal text-[#C58F91] block sm:inline">
                Our Passion.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.32}
              className="text-base sm:text-lg text-[#282525]/80 leading-relaxed max-w-xl"
            >
              Discover professional hair, brow, and waxing services designed to help you look and
              feel your best. Welcome to Salon Gallery, your beauty destination in Houston.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.44}
              className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <a
                href={SALON.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#282525] text-[#FAF8F5] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] hover:bg-[#C58F91] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#B69A72]" />
                <span>Book Your Appointment</span>
              </a>

              <a
                href="#services"
                onClick={(e) => scrollToSection(e, '#services')}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white border border-[#EAD8D4] text-[#282525] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] hover:border-[#C58F91] transition-colors"
              >
                <span>Explore Our Services</span>
                <ChevronRight className="w-4 h-4 text-[#C58F91]" />
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.56}
              className="pt-4 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#282525]/75"
            >
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#282525]">
                <Star className="w-4 h-4 fill-[#B69A72] text-[#B69A72]" />
                <span>Rated 4.8/5 by our Google reviewers</span>
              </span>
              <span className="text-[#B69A72]">·</span>
              <span>48 Google reviews</span>
            </motion.div>
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.25}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl overflow-hidden border border-[#EAD8D4] shadow-[0_20px_50px_rgba(40,37,37,0.08)] aspect-[4/3] bg-[#EAD8D4]/30">
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1500&q=85"
                alt="Bright modern beauty salon interior"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          SERVICES SECTION (3 Verified Categories)
      ===================================================================== */}
      <section
        id="services"
        className="py-20 lg:py-28 bg-white border-y border-[#EAD8D4] px-4 sm:px-8 lg:px-12"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B69A72] block mb-2">
                Salon Gallery Services
              </span>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#282525] leading-tight">
                Beauty Services, Beautiful Results.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#282525]/75 leading-relaxed">
                From perfectly shaped brows to beautiful hair transformations, explore our salon
                services.
              </p>
            </div>

            <a
              href={SALON.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FAF8F5] border border-[#EAD8D4] text-xs font-semibold uppercase tracking-[0.14em] text-[#282525] hover:border-[#C58F91] self-start lg:self-auto"
            >
              <Phone className="w-3.5 h-3.5 text-[#C58F91]" />
              <span>Book by Phone · {SALON.phoneDisplay}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {SERVICE_CATEGORIES.map((category) => (
              <article
                key={category.num}
                className="group rounded-3xl overflow-hidden bg-[#FAF8F5] border border-[#EAD8D4] hover:border-[#C58F91] transition-all shadow-[0_10px_30px_rgba(40,37,37,0.04)] flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EAD8D4]/30">
                  <img
                    src={category.image}
                    alt={category.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between space-y-6">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B69A72]">
                      {category.num}
                    </span>
                    <h3 className="font-serif-editorial text-3xl font-semibold text-[#282525] mt-1">
                      {category.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#282525]/75 leading-relaxed">
                      {category.description}
                    </p>

                    <ul className="mt-4 pt-4 border-t border-[#EAD8D4] space-y-2">
                      {category.items.map((service) => (
                        <li
                          key={service}
                          className="flex items-center gap-2 text-sm font-medium text-[#282525]"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#C58F91] shrink-0" />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={SALON.phoneHref}
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-full bg-[#282525] text-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#C58F91] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#B69A72]" />
                    <span>Book Appointment</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          ABOUT SALON GALLERY (Two-Column Split)
      ===================================================================== */}
      <section id="about" className="py-20 lg:py-28 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-[#EAD8D4] shadow-[0_18px_45px_rgba(40,37,37,0.06)] aspect-[4/3] bg-white">
            <img
              src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1300&q=85"
              alt="Illustrative salon hairstyling session"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B69A72] block">
              About Salon Gallery
            </span>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl font-semibold text-[#282525] leading-tight">
              A Place Where Beauty Meets Care.
            </h2>
            <p className="text-base text-[#282525]/80 leading-relaxed">
              At Salon Gallery, we bring together professional beauty services and a welcoming salon
              experience. Whether you&apos;re looking for a fresh haircut, beautiful highlights,
              perfectly shaped brows, or professional waxing, we&apos;re here to help you feel
              confident and refreshed.
            </p>
            <div className="pt-2">
              <a
                href={SALON.phoneHref}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#282525] text-[#FAF8F5] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] hover:bg-[#C58F91] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#B69A72]" />
                <span>Call to Visit Salon Gallery</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BEAUTY GALLERY (Illustrative Photography with Lightbox)
      ===================================================================== */}
      <section
        id="gallery"
        className="py-20 lg:py-28 bg-white border-y border-[#EAD8D4] px-4 sm:px-8 lg:px-12"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B69A72] block mb-2">
              Illustrative Salon &amp; Beauty Imagery · Not Claimed as Client Results
            </span>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl font-semibold text-[#282525]">
              Beauty Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[220px] gap-5">
            {GALLERY_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className={`group relative rounded-3xl overflow-hidden bg-[#FAF8F5] border border-[#EAD8D4] text-left cursor-pointer ${item.span}`}
              >
                <img
                  src={item.image}
                  alt={item.caption}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#282525]/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <p className="text-xs sm:text-sm font-medium leading-snug">{item.caption}</p>
                  <span className="w-8 h-8 rounded-full bg-white/25 backdrop-blur-sm flex items-center justify-center shrink-0">
                    <Maximize2 className="w-3.5 h-3.5 text-white" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CUSTOMER REVIEWS
      ===================================================================== */}
      <section id="reviews" className="py-20 lg:py-28 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#EAD8D4]">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B69A72] block mb-2">
              {SALON.reviewSummary}
            </span>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl font-semibold text-[#282525]">
              Loved by Our Customers.
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#EAD8D4] text-sm font-semibold text-[#282525]">
            <div className="flex items-center gap-0.5 text-[#B69A72]">
              {[...Array(5)].map((_, idx) => (
                <Star key={idx} className="w-4 h-4 fill-[#B69A72] text-[#B69A72]" />
              ))}
            </div>
            <span>4.8 / 5 Google Rating</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mt-10">
          {REVIEWS.map((review) => (
            <blockquote
              key={review.id}
              className="rounded-3xl bg-white border border-[#EAD8D4] p-8 sm:p-10 shadow-[0_10px_30px_rgba(40,37,37,0.03)] flex flex-col justify-between space-y-5"
            >
              <div>
                <span className="font-serif-editorial text-5xl text-[#C58F91] leading-none block">
                  &ldquo;
                </span>
                <p className="font-serif-editorial italic text-2xl sm:text-3xl text-[#282525] leading-snug mt-1">
                  {review.quote}
                </p>
              </div>
              <footer className="flex items-center justify-between pt-4 border-t border-[#EAD8D4]/70 text-xs sm:text-sm">
                <span className="font-semibold text-[#282525]">— {review.author}</span>
                <span className="text-[#B69A72] font-medium">Google Review</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* =====================================================================
          CONTACT, OPENING HOURS & GOOGLE MAPS
      ===================================================================== */}
      <section
        id="contact"
        className="py-20 lg:py-28 bg-white border-t border-[#EAD8D4] px-4 sm:px-8 lg:px-12"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#B69A72] block mb-2">
              Appointments Arranged by Phone
            </span>
            <h2 className="font-serif-editorial text-4xl sm:text-5xl font-semibold text-[#282525]">
              Ready for Your Beauty Appointment?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#282525]/75">
              Get in touch with Salon Gallery to schedule your next beauty service.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 rounded-3xl bg-[#FAF8F5] border border-[#EAD8D4] p-7 sm:p-9 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h3 className="font-serif-editorial text-3xl font-semibold text-[#282525]">
                  {SALON.name}
                </h3>

                <div className="flex items-start gap-3 text-sm text-[#282525]/85">
                  <MapPin className="w-5 h-5 text-[#C58F91] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">{SALON.addressLine1}</p>
                    <p>{SALON.addressLine2}</p>
                    <p className="text-xs text-[#B69A72] mt-0.5">{SALON.locationLabel}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm text-[#282525]/85">
                  <Phone className="w-5 h-5 text-[#C58F91] shrink-0" />
                  <a href={SALON.phoneHref} className="font-semibold hover:text-[#C58F91]">
                    {SALON.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3 text-sm text-[#282525]/85">
                  <Globe className="w-5 h-5 text-[#C58F91] shrink-0" />
                  <a
                    href={SALON.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold hover:text-[#C58F91]"
                  >
                    {SALON.websiteUrl}
                  </a>
                </div>

                <div className="rounded-2xl bg-white border border-[#EAD8D4] p-4 flex items-start gap-3 text-xs sm:text-sm text-[#282525]/80">
                  <Clock className="w-5 h-5 text-[#B69A72] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#282525]">Opening Hours</p>
                    <p className="mt-0.5">For today&apos;s availability, please call us.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EAD8D4] flex flex-wrap gap-2.5">
                <a
                  href={SALON.phoneHref}
                  className="inline-flex items-center gap-1.5 py-3 px-5 rounded-full bg-[#282525] text-[#FAF8F5] text-xs font-semibold uppercase tracking-wider hover:bg-[#C58F91] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#B69A72]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={SALON.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-3 px-5 rounded-full bg-white border border-[#EAD8D4] text-[#282525] text-xs font-semibold uppercase tracking-wider hover:border-[#C58F91]"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#C58F91]" />
                  <span>Get Directions</span>
                </a>
                <a
                  href={SALON.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-3 px-5 rounded-full bg-white border border-[#EAD8D4] text-[#282525] text-xs font-semibold uppercase tracking-wider hover:border-[#C58F91]"
                >
                  <span>Visit Website</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B69A72]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#EAD8D4] min-h-[380px] bg-[#FAF8F5]">
              <iframe
                title="Salon Gallery West Junction Houston Map"
                src={SALON.mapsEmbedUrl}
                className="w-full h-full min-h-[380px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          MINIMALIST LUXURY FOOTER
      ===================================================================== */}
      <footer className="bg-[#282525] text-[#FAF8F5] pt-16 pb-10 px-4 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            <div className="md:col-span-4 space-y-3">
              <p className="font-serif-editorial text-3xl font-semibold text-[#FAF8F5]">
                {SALON.name}
              </p>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-xs">
                Professional brow, hair, and waxing services in West Junction, Houston, Texas.
              </p>
              <a
                href={SALON.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#EAD8D4] hover:text-white pt-1"
              >
                <FacebookIcon className="w-4 h-4" />
                <span>Facebook</span>
              </a>
            </div>

            <div className="md:col-span-2 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B69A72]">
                Navigation
              </p>
              <ul className="space-y-1.5 text-sm text-white/75">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.href)}
                      className="hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B69A72]">
                Services
              </p>
              <ul className="space-y-1.5 text-sm text-white/75">
                <li className="flex items-center gap-1.5">
                  <Scissors className="w-3.5 h-3.5 text-[#C58F91]" />
                  <span>Brow Services (Threading &amp; Tinting)</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C58F91]" />
                  <span>Haircuts, Coloring &amp; Highlights</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-[#C58F91]" />
                  <span>Body &amp; Facial Waxing</span>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2 text-sm text-white/75">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B69A72]">
                Visit &amp; Book
              </p>
              <p>
                {SALON.addressLine1}, {SALON.addressLine2}
              </p>
              <p>
                <a href={SALON.phoneHref} className="hover:text-white">
                  {SALON.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={SALON.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {SALON.websiteDisplay}
                </a>
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
            <p>© 2026 Salon Gallery. All rights reserved.</p>
            <p>Appointments arranged by phone · {SALON.phoneDisplay}</p>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-[#282525]/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
              className="max-w-3xl w-full bg-[#FAF8F5] rounded-3xl overflow-hidden border border-[#EAD8D4]"
            >
              <div className="relative max-h-[75vh] flex items-center justify-center bg-[#282525]">
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.caption}
                  className="max-h-[75vh] w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close photo preview"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5 text-[#282525]">
                <p className="text-sm font-medium">{lightboxItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
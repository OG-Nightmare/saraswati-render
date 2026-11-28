import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Award,
  ChevronLeft,
  ChevronRight,
  Star,
  Zap,
  Flame,
  Truck,
  FileCheck,
  BadgeDollarSign,
  PhoneCall,
  Sparkles,
  Search,
  Filter,
} from 'lucide-react';

import ScrollIntroHero from '../components/ScrollIntroHero';
import PhotoShuffleHero from '../components/PhotoShuffleHero';
import FeaturedReels from '../components/FeaturedReels';
import DelhiBikeSEOSection from '../components/DelhiBikeSEOSection';
import SEO from '../components/SEO';
import api from '../lib/api';

// ── Superbike Manufacturers Marquee ──────────────────────────────────────
const MARQUEE_BRANDS = [
  { name: 'DUCATI', icon: '🇮🇹' },
  { name: 'BMW MOTORRAD', icon: '🇩🇪' },
  { name: 'KAWASAKI', icon: '🇯🇵' },
  { name: 'YAMAHA', icon: '🇯🇵' },
  { name: 'APRILIA', icon: '🇮🇹' },
  { name: 'MV AGUSTA', icon: '🇮🇹' },
  { name: 'TRIUMPH', icon: '🇬🇧' },
  { name: 'HARLEY-DAVIDSON', icon: '🇺🇸' },
  { name: 'HONDA BIGWING', icon: '🇯🇵' },
  { name: 'SUZUKI', icon: '🇯🇵' },
];

// ── Testimonials Carousel (Top 3 Google Maps Reviews) ─────────────────────────
function TestimonialsSection({ testimonials }) {
  const [idx, setIdx] = useState(0);

  const fallbackTestimonials = [
    {
      _id: 'google_review_1',
      name: 'Jasmeet Singh',
      bikeBought: 'Kawasaki Ninja Z900',
      review:
        'Best place in Delhi NCR for buying pre-owned superbikes. Harpreet paaji is extremely cooperative and knowledgeable. Got my Kawasaki Ninja Z900 in absolute mint condition with all service records and clean paperwork. 5 stars without a doubt!',
      rating: 5,
      isGoogleReview: true,
      googleMapsUrl:
        'https://www.google.com/maps/place/Superbikes+by+Saraswati+motors/@28.6460986,77.194537,18z/data=!4m12!1m2!2m1!1ssuperbikes+by+saraswati+motors!3m8!1s0x390cfdd376e57263:0xd6b43d34c55f4ddb!8m2!3d28.6460986!4d77.1969188!9m1!1b1!15sCh5zdXBlcmJpa2VzIGJ5IHNhcmFzd2F0aSBtb3RvcnNaICIec3VwZXJiaWtlcyBieSBzYXJhc3dhdGkgbW90b3JzkgERbW90b3JjeWNsZV9kZWFsZXLgAQA!16s%2Fg%2F11trcsbx_h!5m1!1e4?entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D',
    },
    {
      _id: 'google_review_2',
      name: 'Manish Grover',
      bikeBought: 'Ducati Panigale V2',
      review:
        'Exceptional collection of luxury superbikes at Saraswati Motors Karol Bagh. Completely transparent dealing, genuine odometer reading, and zero hassle RC transfer. Best superbike dealership in North India!',
      rating: 5,
      isGoogleReview: true,
      googleMapsUrl:
        'https://www.google.com/maps/place/Superbikes+by+Saraswati+motors/@28.6460986,77.194537,18z/data=!4m12!1m2!2m1!1ssuperbikes+by+saraswati+motors!3m8!1s0x390cfdd376e57263:0xd6b43d34c55f4ddb!8m2!3d28.6460986!4d77.1969188!9m1!1b1!15sCh5zdXBlcmJpa2VzIGJ5IHNhcmFzd2F0aSBtb3RvcnNaICIec3VwZXJiaWtlcyBieSBzYXJhc3dhdGkgbW90b3JzkgERbW90b3JjeWNsZV9kZWFsZXLgAQA!16s%2Fg%2F11trcsbx_h!5m1!1e4?entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D',
    },
    {
      _id: 'google_review_3',
      name: 'Vikramaditya Roy',
      bikeBought: 'BMW S1000RR',
      review:
        'Purchased my dream BMW S1000RR from Superbikes by Saraswati Motors. Pristine condition, proper dyno checks, and seamless delivery. Highly recommend visiting their Karol Bagh showroom if you want peace of mind.',
      rating: 5,
      isGoogleReview: true,
      googleMapsUrl:
        'https://www.google.com/maps/place/Superbikes+by+Saraswati+motors/@28.6460986,77.194537,18z/data=!4m12!1m2!2m1!1ssuperbikes+by+saraswati+motors!3m8!1s0x390cfdd376e57263:0xd6b43d34c55f4ddb!8m2!3d28.6460986!4d77.1969188!9m1!1b1!15sCh5zdXBlcmJpa2VzIGJ5IHNhcmFzd2F0aSBtb3RvcnNaICIec3VwZXJiaWtlcyBieSBzYXJhc3dhdGkgbW90b3JzkgERbW90b3JjeWNsZV9kZWFsZXLgAQA!16s%2Fg%2F11trcsbx_h!5m1!1e4?entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D',
    },
  ];

  const list = testimonials.length > 0 ? testimonials.slice(0, 3) : fallbackTestimonials;

  useEffect(() => {
    if (list.length <= 1) return;
    const timer = setInterval(() => {
      setIdx((i) => (i + 1) % list.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [list.length]);

  const t = list[idx] || list[0];
  if (!t) return null;

  const googleMapsLink =
    t.googleMapsUrl ||
    'https://www.google.com/maps/place/Superbikes+by+Saraswati+motors/@28.6460986,77.194537,18z/data=!4m12!1m2!2m1!1ssuperbikes+by+saraswati+motors!3m8!1s0x390cfdd376e57263:0xd6b43d34c55f4ddb!8m2!3d28.6460986!4d77.1969188!9m1!1b1!15sCh5zdXBlcmJpa2VzIGJ5IHNhcmFzd2F0aSBtb3RvcnNaICIec3VwZXJiaWtlcyBieSBzYXJhc3dhdGkgbW90b3JzkgERbW90b3JjeWNsZV9kZWFsZXLgAQA!16s%2Fg%2F11trcsbx_h!5m1!1e4?entry=ttu&g_ep=EgoyMDI2MTExMC4wIKXMDSoASAFQAw%3D%3D';

  return (
    <div className="relative max-w-4xl mx-auto px-4">
      <motion.div
        key={idx}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
        className="relative bg-white border border-[#E2E8F0] rounded-3xl p-8 sm:p-12 text-center shadow-xl pt-14"
      >
        {/* Google Maps Verified Review Badge */}
        <a
          href={googleMapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-4 right-4 sm:right-6 inline-flex items-center gap-1.5 bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full text-[#334155] border border-[#CBD5E1] shadow-xs transition-colors"
          title="View on Google Maps"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          Google Maps Review ↗
        </a>

        {/* Star Rating */}
        <div className="flex justify-center gap-1 mb-4">
          {Array.from({ length: t.rating || 5 }).map((_, i) => (
            <Star key={i} size={20} className="text-[#F59E0B] fill-[#F59E0B]" />
          ))}
        </div>

        {/* Review Quote */}
        <p className="text-[#0F172A] text-lg sm:text-xl font-medium leading-relaxed mb-8 italic">
          "{t.review}"
        </p>

        {/* Reviewer Details */}
        <div className="flex items-center justify-center gap-3">
          <div className="w-13 h-13 rounded-full bg-gradient-to-tr from-[#FF5500] to-[#D97706] flex items-center justify-center text-white font-black text-xl shadow-lg">
            {t.name?.[0] || 'G'}
          </div>
          <div className="text-left">
            <p className="text-[#0F172A] font-extrabold text-base flex items-center gap-1.5">
              {t.name}
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" title="Verified Customer" />
            </p>
            <p className="text-[#FF5500] text-xs font-bold">
              {t.bikeBought || 'Verified Superbike Owner'} • Delhi NCR
            </p>
          </div>
        </div>
      </motion.div>

      {/* Slide Indicators & Arrows */}
      <div className="flex items-center justify-center gap-4 mt-6">
        <button
          type="button"
          onClick={() => setIdx((i) => (i - 1 + list.length) % list.length)}
          className="w-9 h-9 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
          aria-label="Previous review"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="flex justify-center gap-2">
          {list.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIdx(i)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                i === idx ? 'bg-[#FF5500] w-8' : 'bg-[#CBD5E1] hover:bg-slate-400 w-2.5'
              }`}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIdx((i) => (i + 1) % list.length)}
          className="w-9 h-9 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center shadow-xs transition-colors cursor-pointer"
          aria-label="Next review"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    let isMounted = true;
    api.get('/testimonials', { bypassCache: true })
      .then((res) => {
        if (isMounted) {
          const list = Array.isArray(res.data) ? res.data : [];
          setTestimonials(list);
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="bg-[#FAFAFC] min-h-screen">
      <SEO
        title="Saraswati Superbikes | Cheap Superbikes in Delhi, Pre-Owned & Sports Bikes"
        description="Find verified cheap superbikes in Delhi and budget pre-owned sports bikes. Buy, sell, or finance Kawasaki, Ducati, BMW S1000RR & more in Karol Bagh with dyno inspection, easy EMI & Pan-India delivery."
        keywords="cheap superbikes in delhi, cheap superbikes, affordable superbikes delhi, budget superbikes karol bagh, cheap sports bikes in delhi, second hand bikes, superbikes, sports bikes, racing bikes, how to get a bike in delhi, second hand bikes delhi, used superbikes karol bagh, pre owned superbikes, used sports bikes in delhi, buy superbike delhi, second hand racing bike, kawasaki ninja used delhi, bmw s1000rr second hand, ducati second hand delhi, hayabusa used delhi, best bike showroom karol bagh"
        canonicalUrl="https://saraswatimotors.in/"
      />

      {/* ── 0. Dark Scroll-Driven Intro Hero ────────────────────────────── */}
      <ScrollIntroHero />

      {/* ── 1. 6-Photo Shuffle Hero Section ───────────────────────────── */}
      <PhotoShuffleHero />

      {/* ── 2. Superbike Marquee Ticker ──────────────────────────────────── */}
      <div className="bg-[#0F172A] py-4 overflow-hidden border-y border-slate-800 shadow-md">
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
          {[...MARQUEE_BRANDS, ...MARQUEE_BRANDS].map((brand, i) => (
            <div key={i} className="flex items-center gap-3 text-white text-xs font-black tracking-widest uppercase">
              <span className="text-base">{brand.icon}</span>
              <span className="text-slate-200">{brand.name}</span>
              <span className="text-[#FF5500] font-mono text-sm ml-4">•</span>
            </div>
          ))}
        </div>
      </div>


      {/* ── 4. Featured Superbike Reels (Full-Width Alternating 5-Reel Showcase) ── */}
      <section className="py-20 sm:py-24 md:py-28 max-w-[1750px] mx-auto px-4 sm:px-6 lg:px-8 relative overflow-hidden">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6 border-b border-[#E2E8F0]/60 pb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#FF5500] mb-3">
              <Sparkles size={16} /> Verified Gallery Showcase
            </div>
            <h2
              className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#0F172A] tracking-tight"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Featured <span className="text-gradient-orange">Reels</span>
            </h2>
          </div>
        </div>

        {/* Full-Width 5-Reel Alternating Showcase */}
        <FeaturedReels />

        <div className="mt-16 md:mt-24 text-center">
          <Link
            to="/inventory"
            className="inline-flex items-center gap-2 bg-[#0F172A] hover:bg-slate-800 text-white font-extrabold uppercase tracking-wider text-xs px-9 py-4.5 rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:scale-[1.03]"
          >
            Explore Complete Superbike Fleet <ArrowRight size={16} className="text-[#FF5500]" />
          </Link>
        </div>
      </section>

      {/* ── 5. Why Choose Saraswati Superbikes (4 Pillars) ─────────────── */}
      <section className="py-20 bg-gradient-to-b from-[#F3F4F6] to-white relative border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-black uppercase tracking-widest text-[#FF5500] bg-orange-50 px-3.5 py-1.5 rounded-full border border-orange-200">
              The Saraswati Standard
            </span>
            <h2
              className="text-3xl sm:text-5xl font-black text-[#0F172A] mt-4"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Why Collectors & Enthusiasts Trust Us
            </h2>
            <p className="text-sm text-[#64748B] mt-3">
              We specialize strictly in verified, accident-free, high-performance superbikes with full transparency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: ShieldCheck,
                color: 'text-[#FF5500]',
                bg: 'bg-orange-50',
                title: '120-Point Track Inspection',
                desc: 'Every superbike undergoes complete engine compression, chassis alignment, and electronics diagnostic testing.',
              },
              {
                icon: Truck,
                color: 'text-[#2563EB]',
                bg: 'bg-blue-50',
                title: 'Pan-India VIP Delivery',
                desc: 'Enclosed hydraulic truck transport right to your doorstep anywhere in India with real-time GPS tracking.',
              },
              {
                icon: FileCheck,
                color: 'text-emerald-600',
                bg: 'bg-emerald-50',
                title: 'Guaranteed RC & Legal Transfer',
                desc: '100% clear title documentation, zero hypothecation hassle, and hassle-free state transfer support.',
              },
              {
                icon: BadgeDollarSign,
                color: 'text-[#D97706]',
                bg: 'bg-amber-50',
                title: 'Transparent Superbike Valuation',
                desc: 'Fair market trade-in prices with immediate payout and buyback assurance for future upgrades.',
              },
            ].map((pillar, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                className="bg-white p-8 rounded-3xl border border-[#E2E8F0] shadow-sm hover:shadow-xl transition-all"
              >
                <div className={`w-14 h-14 rounded-2xl ${pillar.bg} flex items-center justify-center mb-6`}>
                  <pillar.icon size={28} className={pillar.color} />
                </div>
                <h3 className="text-xl font-extrabold text-[#0F172A] mb-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  {pillar.title}
                </h3>
                <p className="text-xs text-[#64748B] leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Testimonials Carousel ─────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#D97706] bg-amber-50 px-3.5 py-1.5 rounded-full border border-amber-200">
              <Star size={13} className="fill-[#D97706] text-[#D97706]" /> 4.8 ★ Google Maps Reviews
            </span>
            <h2
              className="text-3xl sm:text-5xl font-black text-[#0F172A] mt-3"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Words From Superbike Owners
            </h2>
          </div>
          <TestimonialsSection testimonials={testimonials} />
        </div>
      </section>

      {/* ── 6.5 Delhi Bike Buyer's Guide, SEO Hub & FAQ ────────────────── */}
      <DelhiBikeSEOSection />

      {/* ── 7. VIP Concierge & Trade-In CTA ────────────────────────────── */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-[#0F172A] via-slate-900 to-[#1E293B] rounded-3xl p-8 sm:p-14 text-white relative overflow-hidden shadow-2xl border border-slate-700">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF5500]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-2 bg-[#FF5500] text-white text-xs font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-md">
                <PhoneCall size={14} /> VIP Superbike Concierge
              </span>
              <h2
                className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                Selling or Upgrading Your Superbike?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
                Get instant valuation, hassle-free pickup, and top market price for your Ducati, BMW, Kawasaki, or Yamaha superbike.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4">
              <Link
                to="/sell"
                className="flex items-center justify-center gap-2 bg-[#FF5500] hover:bg-[#E04B00] text-white font-extrabold text-sm px-8 py-4 rounded-xl shadow-xl shadow-orange-500/30 transition-all hover:scale-[1.02]"
              >
                Get Free Superbike Valuation <ArrowRight size={16} />
              </Link>
              <a
                href="tel:+919811798761"
                className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-6 py-4 rounded-xl border border-white/20 transition-all"
              >
                Call Hotline: +91 98117 98761
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

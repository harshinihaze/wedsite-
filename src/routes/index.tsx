import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Star, MessageCircle, Instagram, Facebook, Utensils, Coffee, Heart, Users, Sparkles, ChefHat, ArrowRight } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import heroPizza from "@/assets/hero-pizza.jpg";
import burger from "@/assets/burger.jpg";
import kunafa from "@/assets/kunafa.jpg";
import coffee from "@/assets/coffee.jpg";
import mocktail from "@/assets/mocktail.jpg";
import snacks from "@/assets/snacks.jpg";
import dessert from "@/assets/dessert.jpg";
import interior from "@/assets/interior.jpg";

const PHONE = "+917995676040";
const PHONE_DISPLAY = "+91 79956 76040";
const ADDRESS = "Kakatiya School Lane, Sagar Rd, Opposite More SuperMarket, Miryalaguda, Telangana 508207";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Miracle+Continental+Cafe+Miryalaguda";
const WHATSAPP_URL = `https://wa.me/${PHONE.replace("+", "")}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Miracle Continental Cafe",
  image: "https://miracle-cafe.vercel.app/og-image.jpg",
  description: "Premium continental cafe in Miryalaguda. Best pizza, burgers, kunafa, coffee & mocktails.",
  telephone: PHONE,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kakatiya School Lane, Sagar Rd, Opposite More SuperMarket",
    addressLocality: "Miryalaguda",
    addressRegion: "Telangana",
    postalCode: "508207",
    addressCountry: "IN",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "11:00",
    closes: "23:00",
  },
  servesCuisine: ["Continental", "Italian", "Desserts", "Coffee"],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.7", reviewCount: "120" },
  sameAs: ["https://www.instagram.com/miraclecafe", "https://www.facebook.com/miraclecafe"],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Miracle Continental Cafe — Best Cafe in Miryalaguda" },
      { name: "description", content: "Miryalaguda's favorite hangout. Premium pizza, burgers, kunafa, coffee & mocktails. Open daily 11 AM - 11 PM. Call +91 79956 76040." },
      { name: "keywords", content: "cafe Miryalaguda, pizza, burgers, kunafa, coffee, continental cafe, best cafe" },
      { name: "author", content: "Miracle Continental Cafe" },
      { property: "og:title", content: "Miracle Continental Cafe — Miryalaguda" },
      { property: "og:description", content: "Great Food. Great Vibes. Great Conversations." },
      { property: "og:type", content: "business.business" },
      { property: "og:url", content: "https://miracle-cafe.vercel.app" },
      { property: "og:image", content: "https://miracle-cafe.vercel.app/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Miracle Continental Cafe" },
      { name: "twitter:description", content: "Miryalaguda's favorite hangout spot for premium continental cuisine." },
    ],
    links: [
      { rel: "canonical", href: "https://miracle-cafe.vercel.app" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@500;700;900&display=swap" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(jsonLd) },
      { async: true, src: "https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX" },
      { children: "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-XXXXXXXXXX');" },
    ],
  }),
  component: Index,
});

const fadeUp = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } };
const fadeInScale = { hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1 } };
const slideInLeft = { hidden: { opacity: 0, x: -60 }, show: { opacity: 1, x: 0 } };
const slideInRight = { hidden: { opacity: 0, x: 60 }, show: { opacity: 1, x: 0 } };

function Index() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 overflow-x-hidden">
      <Nav scrolled={scrolled} />
      <Hero />
      <About />
      <Signatures />
      <WhyUs />
      <Reviews />
      <Gallery />
      <Location />
      <Contact />
      <Footer />
      <FloatingCTA />
    </div>
  );
}

function Nav({ scrolled }: { scrolled: boolean }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { href: "#about", label: "About" },
    { href: "#menu", label: "Menu" },
    { href: "#gallery", label: "Gallery" },
    { href: "#location", label: "Visit" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
      scrolled 
        ? "bg-slate-900/95 backdrop-blur-md border-b border-amber-500/20 py-3 shadow-2xl" 
        : "bg-transparent py-6"
    }`}>
      <div className="max-w-7xl mx-auto px-5 flex items-center justify-between">
        {/* Logo */}
        <motion.a 
          href="#top" 
          className="flex items-center gap-3 group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 grid place-items-center font-bold text-slate-950 shadow-lg shadow-amber-500/50">
            M
          </div>
          <div className="font-display text-xl leading-none font-bold hidden sm:block">
            Miracle <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">Cafe</span>
          </div>
        </motion.a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-10 text-sm font-medium">
          {links.map(l => (
            <motion.a 
              key={l.href}
              href={l.href} 
              className="text-slate-300 hover:text-amber-400 transition-colors relative group"
              whileHover={{ y: -2 }}
            >
              {l.label}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-orange-500 group-hover:w-full transition-all duration-300" />
            </motion.a>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="flex items-center gap-3">
          <motion.a 
            href={`tel:${PHONE}`} 
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-600 text-slate-950 font-semibold text-sm hover:shadow-lg hover:shadow-amber-500/50 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Phone className="w-4 h-4" /> Call
          </motion.a>

          {/* Mobile Menu Button */}
          <motion.button
            className="lg:hidden w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 hover:bg-amber-500/30 transition"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileTap={{ scale: 0.9 }}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`h-0.5 w-full bg-amber-400 transition-all ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`h-0.5 w-full bg-amber-400 transition-all ${mobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`h-0.5 w-full bg-amber-400 transition-all ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: mobileMenuOpen ? 1 : 0, height: mobileMenuOpen ? "auto" : 0 }}
        className="lg:hidden overflow-hidden bg-slate-900/95 backdrop-blur-md border-t border-amber-500/20"
      >
        <nav className="flex flex-col gap-4 px-5 py-6">
          {links.map((l, i) => (
            <motion.a
              key={l.href}
              href={l.href}
              className="text-slate-300 hover:text-amber-400 transition-colors font-medium"
              onClick={() => setMobileMenuOpen(false)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              {l.label}
            </motion.a>
          ))}
        </nav>
      </motion.div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center pt-32 pb-16 px-5 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div initial="hidden" animate="show" variants={fadeUp} transition={{ duration: 0.8 }}>
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.2 }} 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs uppercase tracking-widest text-amber-300 mb-8 font-semibold"
          >
            <Sparkles className="w-3 h-3" /> Welcome to Miracle
          </motion.div>

          <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl leading-[1.1] font-black mb-6">
            Miryalaguda's <br />
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-orange-500 bg-clip-text text-transparent">Favorite</span> <br />
            Hangout Spot
          </h1>

          <p className="text-lg text-slate-300 max-w-md mb-8 leading-relaxed">
            Great Food. Great Vibes. Great Conversations. A premium continental cafe crafted for unforgettable moments with friends and family.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-12">
            <motion.a 
              href={`tel:${PHONE}`} 
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 to-orange-600 text-slate-950 font-bold shadow-2xl shadow-amber-500/50 hover:shadow-amber-500/70 transition-all"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Phone className="w-5 h-5" /> Call Now
            </motion.a>

            <motion.a 
              href={MAPS_URL} 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-amber-500/50 text-amber-300 font-bold hover:bg-amber-500/10 transition-all"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <MapPin className="w-5 h-5" /> Get Directions
            </motion.a>

            <motion.a 
              href="#menu" 
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-slate-800 border border-slate-700 text-slate-100 font-bold hover:bg-slate-700 transition-all"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Utensils className="w-5 h-5" /> View Menu
            </motion.a>
          </div>

          {/* Info Pills */}
          <div className="flex flex-wrap gap-8 text-sm font-medium text-slate-300">
            <motion.div 
              className="flex items-center gap-2"
              whileHover={{ x: 5 }}
            >
              <Clock className="w-5 h-5 text-amber-400" />
              <span>Open until 11 PM</span>
            </motion.div>
            <motion.div 
              className="flex items-center gap-2"
              whileHover={{ x: 5 }}
            >
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
              <span>4.7 · 120+ reviews</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 1, delay: 0.3 }} 
          className="relative hidden lg:block"
        >
          <div className="absolute -inset-8 bg-gradient-to-b from-amber-600/30 to-orange-600/30 blur-3xl rounded-full" />
          <motion.img 
            animate={{ rotate: 360 }} 
            transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
            src={heroPizza} 
            alt="Wood fired pizza" 
            className="relative w-full max-w-md mx-auto rounded-3xl shadow-2xl ring-2 ring-amber-500/30 object-cover" 
            width={600} 
            height={600} 
          />

          {/* Floating Badge */}
          <motion.div 
            initial={{ y: 0 }} 
            animate={{ y: [0, -15, 0] }} 
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -bottom-8 -left-8 bg-slate-900/90 backdrop-blur-md rounded-2xl p-6 border border-amber-500/30 shadow-2xl flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 grid place-items-center">
              <ChefHat className="w-6 h-6 text-slate-950" />
            </div>
            <div className="text-sm">
              <div className="font-bold text-amber-300">Freshly Made</div>
              <div className="text-slate-400">Every Order</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-32 px-5 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto text-center">
        <motion.div 
          initial="hidden" 
          whileInView="show" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={fadeUp} 
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs uppercase tracking-[0.4em] text-amber-400 mb-6 font-bold">About the Cafe</p>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
            A modern destination for <br />
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">flavour & friends</span>
          </h2>
          <p className="text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
            Miracle Continental Cafe is Miryalaguda's go-to spot for premium wood-fired pizza, juicy gourmet burgers, irresistible kunafa, artisan coffee, and refreshing mocktails — all served in a warm, contemporary space designed for quality time with the people who matter most.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

const signatures = [
  { name: "Wood-Fired Pizza", img: heroPizza, desc: "Hand-tossed, golden-crust perfection" },
  { name: "Gourmet Burgers", img: burger, desc: "Juicy, stacked, unforgettable" },
  { name: "Kunafa", img: kunafa, desc: "Crisp, cheesy, pistachio crowned" },
  { name: "Artisan Coffee", img: coffee, desc: "Rich brews, latte art on point" },
  { name: "Mocktails", img: mocktail, desc: "Colourful, refreshing, photogenic" },
  { name: "Snacks", img: snacks, desc: "Loaded fries, nachos & more" },
];

function Signatures() {
  return (
    <section id="menu" className="py-32 px-5 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-900/50 to-slate-950" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
            <p className="text-xs uppercase tracking-[0.4em] text-amber-400 mb-6 font-bold">Signature Dishes</p>
            <h2 className="text-5xl sm:text-6xl font-bold mb-4">
              What everyone <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">orders</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {signatures.map((s, i) => (
            <motion.div 
              key={s.name} 
              initial={{ opacity: 0, y: 60 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true, margin: "-50px" }} 
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-all duration-500"
            >
              <div className="aspect-[4/5] overflow-hidden bg-slate-800 relative">
                <img 
                  src={s.img} 
                  alt={s.name} 
                  loading="lazy" 
                  width={800} 
                  height={1000}
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950/80 group-hover:from-slate-950/40 transition-all" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="font-display text-3xl font-bold text-amber-50">{s.name}</h3>
                <p className="text-sm text-slate-300 mt-2">{s.desc}</p>
              </div>

              <motion.div 
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gradient-to-r from-amber-400 to-orange-600 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
              >
                <ArrowRight className="w-5 h-5 text-slate-950" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const features = [
  { icon: Sparkles, t: "Premium Ambience", d: "Warm, modern space designed for memorable moments and great conversations." },
  { icon: ChefHat, t: "Quality Ingredients", d: "Fresh, hand-picked, premium ingredients in every single dish we serve." },
  { icon: Heart, t: "Friendly Service", d: "A passionate team that treats every guest like family and remembers regulars." },
  { icon: Users, t: "Family Friendly", d: "Comfortable, welcoming seating perfect for groups, couples, and kids alike." },
  { icon: Coffee, t: "Comfort First", d: "Cosy interiors with perfect ambience for long conversations and hangouts." },
  { icon: Clock, t: "Open Until 11 PM", d: "Late-night cravings? We're here for you. Open daily from 11 AM to 11 PM." },
];

function WhyUs() {
  return (
    <section className="py-32 px-5 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-600/15 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
            <p className="text-xs uppercase tracking-[0.4em] text-amber-400 mb-6 font-bold">Why Choose Us</p>
            <h2 className="text-5xl sm:text-6xl font-bold mb-4">
              Built for the <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">good times</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div 
              key={f.t} 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true, margin: "-50px" }} 
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 hover:border-amber-500/50 hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 grid place-items-center mb-6 group-hover:scale-110 transition-transform">
                <f.icon className="w-7 h-7 text-slate-950" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-amber-50">{f.t}</h3>
              <p className="text-slate-300 leading-relaxed">{f.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const reviews = [
  { q: "Best ambience and genuine quality food. Pizza, Kunafa and Burger are extremely good.", a: "Verified Guest", rating: 5 },
  { q: "Best place to eat yummy food. Amazing coffee and the vibe is incredible!", a: "Happy Customer", rating: 5 },
  { q: "Great place to hang out with friends and family. Staff is super friendly.", a: "Regular Visitor", rating: 5 },
];

function Reviews() {
  const [activeReview, setActiveReview] = useState(0);

  return (
    <section className="py-32 px-5 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-900/50 to-slate-950" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
            <p className="text-xs uppercase tracking-[0.4em] text-amber-400 mb-6 font-bold">Testimonials</p>
            <h2 className="text-5xl sm:text-6xl font-bold mb-4">
              Loved by <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">Miryalaguda</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true, margin: "-50px" }} 
              transition={{ duration: 0.6, delay: i * 0.1 }}
              onClick={() => setActiveReview(i)}
              className={`p-8 rounded-2xl border-2 transition-all cursor-pointer ${
                activeReview === i 
                  ? "bg-gradient-to-br from-amber-500/20 to-orange-600/20 border-amber-500 shadow-2xl shadow-amber-500/20" 
                  : "bg-slate-900 border-slate-700 hover:border-amber-500/30"
              }`}
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: r.rating }).map((_, k) => (
                  <motion.div
                    key={k}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: k * 0.05 }}
                  >
                    <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                  </motion.div>
                ))}
              </div>
              <p className="text-lg leading-relaxed text-slate-100 mb-6">"{r.q}"</p>
              <p className="text-sm text-amber-300 font-semibold">— {r.a}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const gallery = [heroPizza, burger, kunafa, interior, dessert, coffee, mocktail, snacks];

function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-32 px-5 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
            <p className="text-xs uppercase tracking-[0.4em] text-amber-400 mb-6 font-bold">Gallery</p>
            <h2 className="text-5xl sm:text-6xl font-bold mb-4">
              A taste of <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">Miracle</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {gallery.map((g, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, scale: 0.9 }} 
              whileInView={{ opacity: 1, scale: 1 }} 
              viewport={{ once: true, margin: "-50px" }} 
              transition={{ duration: 0.5, delay: i * 0.06 }}
              onClick={() => setSelectedImage(i)}
              className={`relative rounded-2xl overflow-hidden cursor-pointer group ${i % 5 === 0 ? "md:row-span-2 md:aspect-[3/5]" : "aspect-square"}`}
            >
              <img 
                src={g} 
                alt={`Cafe ${i}`} 
                loading="lazy" 
                width={600} 
                height={600}
                className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950/40 group-hover:from-slate-950/30 group-hover:to-slate-950/60 transition-all" />
              <motion.div 
                className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity"
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
              >
                <div className="w-12 h-12 rounded-full bg-amber-400 grid place-items-center">
                  <ArrowRight className="w-6 h-6 text-slate-950" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Image Lightbox */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: selectedImage !== null ? 1 : 0 }}
        onClick={() => setSelectedImage(null)}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 grid place-items-center cursor-pointer"
        style={{ pointerEvents: selectedImage !== null ? "auto" : "none" }}
      >
        <motion.img
          src={gallery[selectedImage ?? 0]}
          alt="Gallery"
          initial={{ scale: 0.8 }}
          animate={{ scale: selectedImage !== null ? 1 : 0.8 }}
          className="max-w-2xl w-[90vw] rounded-2xl shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        />
      </motion.div>
    </section>
  );
}

function Location() {
  return (
    <section id="location" className="py-32 px-5 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-900/50 to-slate-950" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={slideInLeft}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs uppercase tracking-[0.4em] text-amber-400 mb-6 font-bold">Visit Us</p>
          <h2 className="text-5xl sm:text-6xl font-bold mb-12 leading-tight">
            Find us in the <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">heart of town</span>
          </h2>

          <div className="space-y-8">
            {/* Address */}
            <motion.div 
              className="flex gap-4 group"
              whileHover={{ x: 10 }}
            >
              <MapPin className="w-6 h-6 text-amber-400 mt-1 shrink-0 group-hover:scale-110 transition-transform" />
              <div>
                <p className="font-semibold text-amber-300 mb-1">Location</p>
                <p className="text-slate-300 leading-relaxed">{ADDRESS}</p>
              </div>
            </motion.div>

            {/* Hours */}
            <motion.div 
              className="flex gap-4 group"
              whileHover={{ x: 10 }}
            >
              <Clock className="w-6 h-6 text-amber-400 mt-1 shrink-0 group-hover:scale-110 transition-transform" />
              <div>
                <p className="font-semibold text-amber-300 mb-1">Hours</p>
                <p className="text-slate-300">Open daily · 11:00 AM — 11:00 PM</p>
              </div>
            </motion.div>

            {/* Phone */}
            <motion.div 
              className="flex gap-4 group"
              whileHover={{ x: 10 }}
            >
              <Phone className="w-6 h-6 text-amber-400 mt-1 shrink-0 group-hover:scale-110 transition-transform" />
              <div>
                <p className="font-semibold text-amber-300 mb-1">Call Us</p>
                <a href={`tel:${PHONE}`} className="text-slate-100 hover:text-amber-400 transition-colors font-semibold">{PHONE_DISPLAY}</a>
              </div>
            </motion.div>
          </div>

          <motion.a 
            href={MAPS_URL} 
            target="_blank" 
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 to-orange-600 text-slate-950 font-bold shadow-2xl shadow-amber-500/50 hover:shadow-amber-500/70 transition-all"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <MapPin className="w-5 h-5" /> Open in Google Maps
          </motion.a>
        </motion.div>

        {/* Map */}
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={slideInRight}
          transition={{ duration: 0.8 }}
          className="rounded-3xl overflow-hidden border-2 border-amber-500/30 aspect-square lg:aspect-auto lg:h-[500px] shadow-2xl shadow-amber-500/20"
        >
          <iframe
            title="Miracle Continental Cafe location"
            src="https://www.google.com/maps?q=Miracle+Continental+Cafe+Miryalaguda&output=embed"
            className="w-full h-full"
            loading="lazy"
            style={{ border: "none" }}
          />
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail("");
    }, 3000);
  };

  return (
    <section id="contact" className="py-32 px-5 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs uppercase tracking-[0.4em] text-amber-400 mb-6 font-bold">Get in Touch</p>
          <h2 className="text-5xl sm:text-6xl font-bold mb-8">
            Hungry? Let's <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">talk food</span>
          </h2>
          <p className="text-xl text-slate-300 mb-12">
            Reservations, special orders, group bookings, or just a quick question — we're a tap away.
          </p>

          <motion.p 
            className="font-display text-4xl mb-10 bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {PHONE_DISPLAY}
          </motion.p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <motion.a 
              href={`tel:${PHONE}`} 
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 to-orange-600 text-slate-950 font-bold shadow-2xl shadow-amber-500/50 hover:shadow-amber-500/70 transition-all"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Phone className="w-5 h-5" /> Call Now
            </motion.a>

            <motion.a 
              href={WHATSAPP_URL} 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-amber-500/50 text-amber-300 font-bold hover:bg-amber-500/10 transition-all"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <MessageCircle className="w-5 h-5" /> WhatsApp
            </motion.a>
          </div>

          {/* Newsletter */}
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-3 rounded-full bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500/50 transition-colors"
                required
              />
              <motion.button
                type="submit"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-orange-600 text-slate-950 font-bold hover:shadow-lg hover:shadow-amber-500/50 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </div>
            {submitted && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 text-sm text-amber-300"
              >
                Thanks for subscribing! 🎉
              </motion.p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-16 px-5">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 grid place-items-center font-bold text-slate-950">
                M
              </div>
              <span className="font-display text-xl font-bold">
                Miracle <span className="text-amber-400">Cafe</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm">Miryalaguda's favorite continental cafe.</p>
          </motion.div>

          {/* Quick Links */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <h4 className="font-bold text-amber-300 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#about" className="hover:text-amber-400 transition-colors">About</a></li>
              <li><a href="#menu" className="hover:text-amber-400 transition-colors">Menu</a></li>
              <li><a href="#gallery" className="hover:text-amber-400 transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a></li>
            </ul>
          </motion.div>

          {/* Location */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <h4 className="font-bold text-amber-300 mb-4">Visit</h4>
            <p className="text-slate-400 text-sm leading-relaxed">{ADDRESS}</p>
            <p className="text-slate-400 text-sm mt-2">Open daily · 11 AM — 11 PM</p>
          </motion.div>

          {/* Social */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
            <h4 className="font-bold text-amber-300 mb-4">Follow</h4>
            <div className="flex gap-4 mb-4">
              <motion.a 
                href="https://www.instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800 grid place-items-center text-slate-400 hover:text-amber-400 hover:bg-slate-700 transition-all"
                whileHover={{ scale: 1.1 }}
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a 
                href="https://www.facebook.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800 grid place-items-center text-slate-400 hover:text-amber-400 hover:bg-slate-700 transition-all"
                whileHover={{ scale: 1.1 }}
              >
                <Facebook className="w-5 h-5" />
              </motion.a>
              <motion.a 
                href={WHATSAPP_URL} 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800 grid place-items-center text-slate-400 hover:text-amber-400 hover:bg-slate-700 transition-all"
                whileHover={{ scale: 1.1 }}
              >
                <MessageCircle className="w-5 h-5" />
              </motion.a>
            </div>
            <a href={`tel:${PHONE}`} className="text-amber-400 font-semibold hover:text-amber-300 transition-colors">
              {PHONE_DISPLAY}
            </a>
          </motion.div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-slate-500">
            <p>© {currentYear} Miracle Continental Cafe · Miryalaguda · All rights reserved.</p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-amber-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FloatingCTA() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 sm:hidden">
      <motion.a 
        href={WHATSAPP_URL}
        className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 grid place-items-center shadow-2xl shadow-amber-500/50 hover:shadow-amber-500/70 transition-all"
        aria-label="WhatsApp"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <MessageCircle className="w-7 h-7 text-slate-950" />
      </motion.a>

      <motion.a 
        href={`tel:${PHONE}`}
        className="w-16 h-16 rounded-full bg-gradient-to-br from-slate-800 to-slate-700 border-2 border-amber-500/50 grid place-items-center shadow-2xl hover:border-amber-500 transition-all"
        aria-label="Call"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
      >
        <Phone className="w-7 h-7 text-amber-400" />
      </motion.a>
    </div>
  );
}

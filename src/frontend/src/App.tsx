import { Toaster } from "@/components/ui/sonner";
import {
  Check,
  ChevronRight,
  Facebook,
  Instagram,
  Menu,
  ShoppingCart,
  Twitter,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

// ------ Nav ------
function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Our Story", href: "#story" },
    { label: "Collections", href: "#collections" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-nocturne-black/95 backdrop-blur-md"
          : "bg-nocturne-black/80 backdrop-blur-sm"
      }`}
      style={{ borderBottom: "1px solid rgba(191,160,88,0.3)" }}
    >
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#story"
          className="flex flex-col leading-none group"
          data-ocid="nav.link"
        >
          <span
            className="text-xl font-bold tracking-[0.2em] font-display"
            style={{ color: "#D3B26A" }}
          >
            NOCTURNE
          </span>
          <span
            className="text-[10px] tracking-[0.35em] font-body uppercase mt-0.5"
            style={{ color: "#B9B2A6" }}
          >
            LUXURY DARK CHOCOLATE
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm tracking-widest font-body uppercase transition-colors duration-200 hover:text-gold"
                style={{ color: "#B9B2A6" }}
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#collections"
            className="flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold tracking-widest uppercase transition-all duration-200 hover:opacity-90 hover:shadow-gold"
            style={{
              background: "linear-gradient(135deg, #E0C27A, #B88B3F)",
              color: "#1A140A",
            }}
            data-ocid="nav.primary_button"
          >
            <ShoppingCart className="w-4 h-4" />
            SHOP NOW
          </a>
        </div>

        {/* Hamburger */}
        <button
          type="button"
          className="md:hidden text-gold transition-colors p-2"
          style={{ color: "#D3B26A" }}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden"
            style={{
              backgroundColor: "#0B0C0F",
              borderTop: "1px solid rgba(191,160,88,0.2)",
            }}
          >
            <ul className="flex flex-col px-6 py-6 gap-6">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm tracking-widest font-body uppercase"
                    style={{ color: "#B9B2A6" }}
                    onClick={() => setMenuOpen(false)}
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li
                onClick={() => setMenuOpen(false)}
                onKeyUp={() => setMenuOpen(false)}
              >
                <a
                  href="#collections"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold tracking-widest uppercase"
                  style={{
                    background: "linear-gradient(135deg, #E0C27A, #B88B3F)",
                    color: "#1A140A",
                  }}
                  data-ocid="nav.primary_button"
                >
                  SHOP NOW
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ------ Hero ------
function HeroSection() {
  return (
    <section
      id="story"
      className="min-h-screen flex items-center pt-20 overflow-hidden"
      style={{ backgroundColor: "#0B0C0F" }}
    >
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 items-center py-16 lg:py-0">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-8 lg:pr-16"
          >
            <div className="flex items-center gap-3">
              <div
                className="h-px w-12"
                style={{ backgroundColor: "#D3B26A" }}
              />
              <span
                className="text-xs tracking-[0.3em] uppercase font-body"
                style={{ color: "#D3B26A" }}
              >
                Est. 2019 · Single Origin
              </span>
            </div>

            <h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight font-display"
              style={{ color: "#D3B26A" }}
            >
              Warning: Our chocolates may cause serious cravings
            </h1>

            <p
              className="text-lg leading-relaxed font-body max-w-lg"
              style={{ color: "#E7E3DA" }}
            >
              Handcrafted in small batches. Sourced from the world's finest
              cocoa estates. Warning: highly addictive.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#collections"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold tracking-widest uppercase transition-all duration-200 hover:opacity-90 hover:shadow-gold"
                style={{
                  background: "linear-gradient(135deg, #E0C27A, #B88B3F)",
                  color: "#1A140A",
                }}
                data-ocid="hero.primary_button"
              >
                Explore The Collection
                <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold tracking-widest uppercase border transition-all duration-200 hover:border-gold"
                style={{
                  borderColor: "rgba(191,160,88,0.4)",
                  color: "#D3B26A",
                }}
                data-ocid="hero.secondary_button"
              >
                View Pricing
              </a>
            </div>

            <div className="flex gap-8 pt-4">
              {[
                { value: "12+", label: "Cocoa Origins" },
                { value: "50K+", label: "Happy Cravings" },
                { value: "100%", label: "Handcrafted" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span
                    className="text-2xl font-bold font-display"
                    style={{ color: "#D3B26A" }}
                  >
                    {stat.value}
                  </span>
                  <span
                    className="text-xs tracking-wider uppercase font-body"
                    style={{ color: "#B9B2A6" }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Hero image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div
              className="relative rounded-3xl overflow-hidden"
              style={{
                border: "1px solid rgba(191,160,88,0.3)",
                boxShadow:
                  "0 0 80px rgba(211,178,106,0.12), 0 40px 80px rgba(0,0,0,0.6)",
              }}
            >
              <img
                src="/assets/generated/hero-chocolate.dim_1200x800.jpg"
                alt="Luxury Nocturne Chocolates"
                className="w-full max-w-xl lg:max-w-2xl object-cover"
                loading="eager"
              />
              {/* Overlay gradient */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(11,12,15,0.3) 0%, transparent 60%)",
                }}
              />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute bottom-6 left-4 lg:-left-8 px-5 py-3 rounded-2xl backdrop-blur-md"
              style={{
                backgroundColor: "rgba(20,21,26,0.9)",
                border: "1px solid rgba(191,160,88,0.4)",
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                  style={{
                    backgroundColor: "rgba(211,178,106,0.2)",
                    color: "#D3B26A",
                  }}
                >
                  ★
                </div>
                <div>
                  <p
                    className="text-xs font-semibold font-body"
                    style={{ color: "#D3B26A" }}
                  >
                    4.9/5 Rating
                  </p>
                  <p className="text-xs font-body" style={{ color: "#B9B2A6" }}>
                    From 2,400+ reviews
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ------ Collections / Gallery ------
const products = [
  {
    id: 1,
    name: "Midnight Truffles",
    price: "₹2,699",
    image: "/assets/generated/product-tasting-box.dim_600x600.jpg",
    tag: "Bestseller",
    description: "6 handcrafted truffles dusted with rare cocoa powder",
  },
  {
    id: 2,
    name: "Golden Gift Box",
    price: "₹5,499",
    image: "/assets/generated/product-gift-box.dim_600x600.jpg",
    tag: "Gift",
    description: "12 assorted pieces with gold ribbon finish",
  },
  {
    id: 3,
    name: "Reserve Collection",
    price: "₹7,499",
    image: "/assets/generated/product-premium.dim_600x600.jpg",
    tag: "Reserve",
    description: "24 exclusive single-origin chocolate pieces",
  },
  {
    id: 4,
    name: "Gold Bonbons",
    price: "₹3,999",
    image: "/assets/generated/product-bonbons.dim_600x600.jpg",
    tag: "Signature",
    description: "Spherical bonbons dusted with 24k gold shimmer",
  },
];

function CollectionsSection() {
  return (
    <section
      id="collections"
      className="py-24 px-6"
      style={{ backgroundColor: "#101114" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p
            className="text-xs tracking-[0.4em] uppercase font-body mb-4"
            style={{ color: "#D3B26A" }}
          >
            Crafted with intention
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold font-display mb-4"
            style={{ color: "#D3B26A" }}
          >
            Our Collections
          </h2>
          <p
            className="text-base font-body max-w-lg mx-auto"
            style={{ color: "#B9B2A6" }}
          >
            Each piece a small revolution. Each bite a surrender.
          </p>
          <div
            className="h-px w-24 mx-auto mt-8"
            style={{
              background:
                "linear-gradient(90deg, transparent, #D3B26A, transparent)",
            }}
          />
        </motion.div>

        {/* Product grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group flex flex-col rounded-xl overflow-hidden cursor-pointer"
              style={{
                backgroundColor: "#14151A",
                border: "1px solid rgba(191,160,88,0.2)",
                transition: "border-color 0.3s, box-shadow 0.3s",
              }}
              data-ocid={`collections.item.${i + 1}`}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(191,160,88,0.6)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 0 30px rgba(211,178,106,0.15)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(191,160,88,0.2)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div
                  className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase font-body"
                  style={{
                    background: "linear-gradient(135deg, #E0C27A, #B88B3F)",
                    color: "#1A140A",
                  }}
                >
                  {product.tag}
                </div>
              </div>

              {/* Info */}
              <div className="p-4 flex flex-col gap-3 flex-1">
                <div>
                  <h3
                    className="text-base font-bold font-display mb-1"
                    style={{ color: "#D3B26A" }}
                  >
                    {product.name}
                  </h3>
                  <p className="text-xs font-body" style={{ color: "#B9B2A6" }}>
                    {product.description}
                  </p>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <span
                    className="text-lg font-bold font-display"
                    style={{ color: "#E0C27A" }}
                  >
                    {product.price}
                  </span>
                  <button
                    type="button"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-200 hover:opacity-90"
                    style={{
                      background: "linear-gradient(135deg, #E0C27A, #B88B3F)",
                      color: "#1A140A",
                    }}
                    data-ocid={`collections.primary_button.${i + 1}`}
                  >
                    <ShoppingCart className="w-3 h-3" />
                    Add
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ------ Pricing ------
const pricingTiers = [
  {
    id: 1,
    name: "Tasting Box",
    price: "₹2,349",
    description: "The perfect first temptation",
    features: [
      "6 handpicked truffles",
      "Cocoa origin card",
      "Signature packaging",
      "Standard delivery",
    ],
    cta: "Get Started",
    bestseller: false,
  },
  {
    id: 2,
    name: "Gift Box",
    price: "₹5,499",
    description: "Our most-gifted indulgence",
    features: [
      "Everything in Tasting",
      "12 assorted pieces",
      "Gold ribbon finish",
      "Handwritten note",
      "Priority delivery",
    ],
    cta: "Add to Cart",
    bestseller: true,
  },
  {
    id: 3,
    name: "Premium Collection",
    price: "₹9,999",
    description: "For the true connoisseur",
    features: [
      "Everything in Gift",
      "24 exclusive pieces",
      "Single-origin reserve",
      "VIP membership",
      "White-glove delivery",
    ],
    cta: "Add to Cart",
    bestseller: false,
  },
];

function PricingSection() {
  return (
    <section
      id="pricing"
      className="py-24 px-6"
      style={{ backgroundColor: "#0B0C0F" }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p
            className="text-xs tracking-[0.4em] uppercase font-body mb-4"
            style={{ color: "#D3B26A" }}
          >
            Deliciously tiered
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold font-display mb-4"
            style={{ color: "#D3B26A" }}
          >
            Choose Your Indulgence
          </h2>
          <p
            className="text-base font-body max-w-lg mx-auto"
            style={{ color: "#B9B2A6" }}
          >
            Because ordinary chocolate is just… ordinary.
          </p>
          <div
            className="h-px w-24 mx-auto mt-8"
            style={{
              background:
                "linear-gradient(90deg, transparent, #D3B26A, transparent)",
            }}
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {pricingTiers.map((tier, i) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative flex flex-col rounded-2xl p-8"
              style={{
                backgroundColor: tier.bestseller ? "#14151A" : "#101114",
                border: tier.bestseller
                  ? "1px solid rgba(191,160,88,0.7)"
                  : "1px solid rgba(191,160,88,0.2)",
                boxShadow: tier.bestseller
                  ? "0 0 40px rgba(211,178,106,0.15)"
                  : "none",
              }}
              data-ocid={`pricing.item.${i + 1}`}
            >
              {tier.bestseller && (
                <div
                  className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase font-body"
                  style={{
                    background: "linear-gradient(135deg, #E0C27A, #B88B3F)",
                    color: "#1A140A",
                  }}
                >
                  ✦ Bestseller
                </div>
              )}

              <div className="mb-6">
                <h3
                  className="text-xs tracking-[0.3em] uppercase font-body font-semibold mb-3"
                  style={{ color: "#B9B2A6" }}
                >
                  {tier.name}
                </h3>
                <div className="flex items-end gap-1 mb-2">
                  <span
                    className="text-5xl font-bold font-display"
                    style={{ color: "#D3B26A" }}
                  >
                    {tier.price}
                  </span>
                </div>
                <p className="text-sm font-body" style={{ color: "#B9B2A6" }}>
                  {tier.description}
                </p>
              </div>

              <ul className="flex flex-col gap-3 flex-1 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <span
                      className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: "rgba(211,178,106,0.15)" }}
                    >
                      <Check className="w-3 h-3" style={{ color: "#D3B26A" }} />
                    </span>
                    <span
                      className="text-sm font-body"
                      style={{ color: "#E7E3DA" }}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="w-full py-3.5 rounded-full text-sm font-bold tracking-widest uppercase transition-all duration-200 hover:opacity-90"
                style={{
                  background: "linear-gradient(135deg, #E0C27A, #B88B3F)",
                  color: "#1A140A",
                }}
                data-ocid={`pricing.primary_button.${i + 1}`}
              >
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ------ Contact ------
function ContactSection() {
  const { actor } = useActor();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    setSubmitting(true);
    try {
      if (!actor) throw new Error("Not connected");
      await actor.submitContactForm(name.trim(), email.trim(), message.trim());
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
      toast.success("Message sent! We'll be in touch soon.");
    } catch (_err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = {
    backgroundColor: "#14151A",
    border: "1px solid rgba(191,160,88,0.3)",
    color: "#E7E3DA",
    borderRadius: "12px",
    padding: "14px 18px",
    width: "100%",
    fontSize: "16px",
    fontFamily: "'Inter', sans-serif",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <section
      id="contact"
      className="py-24 px-6"
      style={{ backgroundColor: "#101114" }}
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p
            className="text-xs tracking-[0.4em] uppercase font-body mb-4"
            style={{ color: "#D3B26A" }}
          >
            Get in touch
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold font-display mb-4 tracking-wide"
            style={{ color: "#D3B26A" }}
          >
            CONNECT WITH US
          </h2>
          <p className="text-base font-body" style={{ color: "#B9B2A6" }}>
            Have questions? Want a custom order? We're obsessed with making you
            happy.
          </p>
          <div
            className="h-px w-24 mx-auto mt-8"
            style={{
              background:
                "linear-gradient(90deg, transparent, #D3B26A, transparent)",
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="rounded-2xl p-8 md:p-10"
          style={{
            backgroundColor: "#14151A",
            border: "1px solid rgba(191,160,88,0.2)",
          }}
          data-ocid="contact.panel"
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center py-12"
                data-ocid="contact.success_state"
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(224,194,122,0.2), rgba(184,139,63,0.2))",
                    border: "1px solid rgba(191,160,88,0.5)",
                  }}
                >
                  <Check className="w-10 h-10" style={{ color: "#D3B26A" }} />
                </div>
                <h3
                  className="text-2xl font-bold font-display mb-3"
                  style={{ color: "#D3B26A" }}
                >
                  Message Received!
                </h3>
                <p className="font-body" style={{ color: "#B9B2A6" }}>
                  We'll get back to you within 24 hours. Prepare to be
                  delighted.
                </p>
                <button
                  type="button"
                  className="mt-6 px-6 py-2.5 rounded-full text-sm font-semibold tracking-wider uppercase"
                  style={{
                    border: "1px solid rgba(191,160,88,0.4)",
                    color: "#D3B26A",
                  }}
                  onClick={() => setSubmitted(false)}
                  data-ocid="contact.secondary_button"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="flex flex-col gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-name"
                      className="text-xs tracking-wider uppercase font-body font-semibold"
                      style={{ color: "#B9B2A6" }}
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      style={inputStyle}
                      onFocus={(e) => {
                        (e.target as HTMLInputElement).style.borderColor =
                          "rgba(191,160,88,0.7)";
                      }}
                      onBlur={(e) => {
                        (e.target as HTMLInputElement).style.borderColor =
                          "rgba(191,160,88,0.3)";
                      }}
                      data-ocid="contact.input"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="contact-email"
                      className="text-xs tracking-wider uppercase font-body font-semibold"
                      style={{ color: "#B9B2A6" }}
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      style={inputStyle}
                      onFocus={(e) => {
                        (e.target as HTMLInputElement).style.borderColor =
                          "rgba(191,160,88,0.7)";
                      }}
                      onBlur={(e) => {
                        (e.target as HTMLInputElement).style.borderColor =
                          "rgba(191,160,88,0.3)";
                      }}
                      data-ocid="contact.input"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-message"
                    className="text-xs tracking-wider uppercase font-body font-semibold"
                    style={{ color: "#B9B2A6" }}
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your cravings... or ask about custom orders."
                    rows={5}
                    style={{ ...inputStyle, resize: "vertical" }}
                    onFocus={(e) => {
                      (e.target as HTMLTextAreaElement).style.borderColor =
                        "rgba(191,160,88,0.7)";
                    }}
                    onBlur={(e) => {
                      (e.target as HTMLTextAreaElement).style.borderColor =
                        "rgba(191,160,88,0.3)";
                    }}
                    data-ocid="contact.textarea"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-full text-sm font-bold tracking-widest uppercase transition-all duration-200 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    background: "linear-gradient(135deg, #E0C27A, #B88B3F)",
                    color: "#1A140A",
                  }}
                  data-ocid="contact.submit_button"
                >
                  {submitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg
                        className="w-4 h-4 animate-spin"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-label="Loading"
                        role="img"
                      >
                        <title>Loading</title>
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    "SEND US YOUR CRAVINGS"
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

// ------ Footer ------
function Footer() {
  const year = new Date().getFullYear();
  const footerLinks = ["Our Story", "Collections", "Pricing", "Contact"];
  const legalLinks = ["FAQ", "Shipping", "Legal", "About"];

  return (
    <footer
      className="py-16 px-6"
      style={{
        backgroundColor: "#0B0C0F",
        borderTop: "1px solid rgba(191,160,88,0.3)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3
              className="text-2xl font-bold font-display tracking-wider mb-2"
              style={{ color: "#D3B26A" }}
            >
              NOCTURNE CHOCOLAT
            </h3>
            <p
              className="text-sm font-body italic"
              style={{ color: "#B9B2A6" }}
            >
              Crafted for those who take pleasure seriously.
            </p>
            <div
              className="h-px w-16 mt-4"
              style={{ backgroundColor: "rgba(191,160,88,0.4)" }}
            />
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-4">
            <p
              className="text-xs tracking-[0.3em] uppercase font-body font-semibold"
              style={{ color: "#B9B2A6" }}
            >
              Explore
            </p>
            <div className="flex flex-wrap gap-4">
              {footerLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(" ", "")}`}
                  className="text-sm font-body transition-colors hover:text-gold"
                  style={{ color: "#B9B2A6" }}
                  data-ocid="nav.link"
                >
                  {link}
                </a>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 mt-2">
              {legalLinks.map((link) => (
                <a
                  key={link}
                  href="#story"
                  className="text-xs font-body transition-colors hover:text-gold"
                  style={{ color: "rgba(185,178,166,0.6)" }}
                  data-ocid="nav.link"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-4">
            <p
              className="text-xs tracking-[0.3em] uppercase font-body font-semibold"
              style={{ color: "#B9B2A6" }}
            >
              Follow Our Obsession
            </p>
            <div className="flex gap-4">
              {[
                { icon: Instagram, label: "Instagram", href: "#story" },
                { icon: Twitter, label: "Twitter", href: "#story" },
                { icon: Facebook, label: "Facebook", href: "#story" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:bg-gold/10"
                  style={{
                    border: "1px solid rgba(191,160,88,0.4)",
                    color: "#D3B26A",
                  }}
                  data-ocid="nav.link"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(191,160,88,0.15)" }}
        >
          <p
            className="text-xs font-body"
            style={{ color: "rgba(185,178,166,0.6)" }}
          >
            © {year} Nocturne Chocolat. All rights reserved.
          </p>
          <p
            className="text-xs font-body"
            style={{ color: "rgba(185,178,166,0.4)" }}
          >
            © {year}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:opacity-80"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ------ App ------
export default function App() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0B0C0F" }}>
      <Navigation />
      <main>
        <HeroSection />
        <CollectionsSection />
        <PricingSection />
        <ContactSection />
      </main>
      <Footer />
      <Toaster
        theme="dark"
        toastOptions={{
          style: {
            backgroundColor: "#14151A",
            border: "1px solid rgba(191,160,88,0.4)",
            color: "#E7E3DA",
          },
        }}
      />
    </div>
  );
}

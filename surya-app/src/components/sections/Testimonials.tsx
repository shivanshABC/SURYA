"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Homeowner",
    location: "Jaipur, Rajasthan",
    category: "Homeowner",
    avatar: "RK",
    color: "from-amber-400 to-orange-500",
    rating: 5,
    highlight: "₹68,000 saved in Year 1",
    text: "I was skeptical about solar but SURYA's assessment was incredibly detailed. Within 60 seconds I had my payback period, subsidy eligibility, and three installer quotes. The AI actually found ₹15,000 more in state subsidies my installer didn't know about. Year 1 savings exceeded projections.",
    metrics: { bill: "₹4,200 → ₹380/mo", payback: "4.1 years", savings: "₹68,000" },
  },
  {
    name: "Ananya Patel",
    role: "Factory Owner",
    location: "Surat, Gujarat",
    category: "Commercial",
    avatar: "AP",
    color: "from-blue-400 to-indigo-500",
    rating: 5,
    highlight: "₹12.4L annual savings",
    text: "Our 50 kWp factory installation was managed end-to-end by SURYA. The commercial ROI calculator showed us the exact breakeven — 3.2 years. The WhatsApp updates throughout the installation process were fantastic. Our electricity bill went from ₹1.8L to ₹22K per month.",
    metrics: { bill: "₹1.8L → ₹22K/mo", payback: "3.2 years", savings: "₹12.4L/yr" },
  },
  {
    name: "Suresh Nair",
    role: "Director, SunPower EPC",
    location: "Kochi, Kerala",
    category: "Solar Installer",
    avatar: "SN",
    color: "from-purple-400 to-violet-500",
    rating: 5,
    highlight: "3× revenue growth in 8 months",
    text: "SURYA transformed how we run our EPC business. We went from spending 4 hours on every proposal to 8 minutes. Lead scoring helped us focus on serious buyers, and the WhatsApp AI handles follow-ups automatically. We went from 6 installations/month to 19 in just 8 months.",
    metrics: { proposals: "8 min/proposal", leads: "19 installs/month", revenue: "+3× revenue" },
  },
  {
    name: "Ritu Sharma",
    role: "RWA President",
    location: "Gurgaon, Haryana",
    category: "Housing Society",
    avatar: "RS",
    color: "from-emerald-400 to-teal-500",
    rating: 5,
    highlight: "₹28L saved for 40 flat owners",
    text: "Coordinating solar for a 40-unit society was a nightmare until SURYA. The bulk assessment for the entire society, DISCOM compliance guidance, and group financing option saved us months of confusion. Every flat owner got individual savings reports. The subsidy navigation was exceptional.",
    metrics: { units: "40 flats covered", savings: "₹28L total savings", subsidy: "₹31L subsidy" },
  },
];

const categoryColors: Record<string, string> = {
  "Homeowner": "bg-amber-100 text-amber-700",
  "Commercial": "bg-blue-100 text-blue-700",
  "Solar Installer": "bg-purple-100 text-purple-700",
  "Housing Society": "bg-emerald-100 text-emerald-700",
};

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((a) => (a + 1) % testimonials.length);
  const t = testimonials[active];

  return (
    <section className="py-24 lg:py-32 bg-[#0a0f1e] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-amber-600/5 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="text-white/70 text-xs font-semibold tracking-wider uppercase">
              Success Stories
            </span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
            Real People.
            <br />
            <span className="text-gold-gradient">Real Savings.</span>
          </h2>
        </motion.div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              onClick={() => setActive(i)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                active === i
                  ? "bg-amber-500 text-white"
                  : "bg-white/5 text-white/50 hover:bg-white/10"
              }`}
            >
              {t.category}
            </button>
          ))}
        </div>

        {/* Main testimonial */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-12"
          >
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Profile */}
              <div className="flex flex-col items-start gap-4">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xl font-bold shadow-lg`}>
                  {t.avatar}
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">{t.name}</h3>
                  <p className="text-white/50 text-sm">{t.role}</p>
                  <p className="text-white/30 text-xs mt-0.5">{t.location}</p>
                </div>
                <div className="flex">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[t.category]}`}>
                  {t.category}
                </span>
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl w-full">
                  <p className="text-amber-400 font-bold text-sm">{t.highlight}</p>
                </div>
              </div>

              {/* Quote */}
              <div className="lg:col-span-2 flex flex-col justify-between">
                <div>
                  <Quote className="w-8 h-8 text-amber-400/30 mb-4" />
                  <p className="text-white/80 text-base lg:text-lg leading-relaxed">{t.text}</p>
                </div>

                <div className="grid grid-cols-3 gap-3 mt-8">
                  {Object.entries(t.metrics).map(([key, val]) => (
                    <div key={key} className="bg-white/5 rounded-xl p-3 text-center">
                      <p className="text-amber-400 font-bold text-sm">{val}</p>
                      <p className="text-white/30 text-xs capitalize mt-0.5">{key}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-1.5 rounded-full transition-all ${
                  active === i ? "w-8 bg-amber-400" : "w-1.5 bg-white/20"
                }`}
              />
            ))}
          </div>
          <div className="flex gap-3">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-white/10 hover:text-white transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-white hover:bg-amber-400 transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

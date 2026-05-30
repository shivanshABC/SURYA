"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  Sun,
  Zap,
  TrendingUp,
  Shield,
  ArrowRight,
  Play,
  ChevronRight,
  Leaf,
  IndianRupee,
} from "lucide-react";

const stats = [
  { value: "2.8 GW", label: "Rooftop potential unlocked", suffix: "" },
  { value: "₹4.2L", label: "Avg. 25-year savings", suffix: "" },
  { value: "18K+", label: "Installations tracked", suffix: "" },
  { value: "92%", label: "Customer satisfaction", suffix: "" },
];

const dashboardMetrics = [
  { label: "System Size", value: "8 kWp", icon: Sun, color: "text-amber-400" },
  { label: "Annual Savings", value: "₹72,000", icon: IndianRupee, color: "text-emerald-400" },
  { label: "CO₂ Reduction", value: "6.4 tons/yr", icon: Leaf, color: "text-teal-400" },
  { label: "ROI", value: "23%", icon: TrendingUp, color: "text-blue-400" },
];

function AnimatedCounter({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const step = end / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, end);
      setCount(Math.floor(current));
      if (current >= end) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration]);
  return <span>{count.toLocaleString()}</span>;
}

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen bg-[#0a0f1e] overflow-hidden flex flex-col"
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-gradient-radial from-amber-500/10 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-600/8 rounded-full blur-3xl pointer-events-none" />

      {/* Floating orbs */}
      <motion.div
        style={{ y }}
        className="absolute top-32 left-[8%] w-64 h-64 bg-amber-500/5 rounded-full blur-2xl"
      />
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 right-[12%] w-48 h-48 bg-blue-500/8 rounded-full blur-2xl"
      />

      {/* Main content */}
      <motion.div style={{ opacity }} className="relative z-10 flex-1 flex flex-col">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-32 lg:pt-40 pb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left: Copy */}
            <div className="flex flex-col gap-8">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/10 w-fit"
              >
                <span className="w-2 h-2 rounded-full bg-amber-400 pulse-gold" />
                <span className="text-amber-400 text-xs font-semibold tracking-wider uppercase">
                  India&apos;s AI Solar Intelligence Platform
                </span>
              </motion.div>

              {/* Headline */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
              >
                <h1 className="text-5xl lg:text-7xl font-bold text-white leading-[1.06] tracking-tight">
                  Your Solar{" "}
                  <br />
                  Journey.{" "}
                  <span className="text-gold-gradient">
                    Powered
                  </span>
                  <br />
                  <span className="text-gold-gradient">by AI.</span>
                </h1>
              </motion.div>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-white/60 text-lg lg:text-xl leading-relaxed max-w-lg"
              >
                Analyze energy usage, estimate rooftop potential, calculate savings,
                discover subsidies, compare financing options, and connect with trusted
                solar partners — all in minutes.
              </motion.p>

              {/* CTA buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.a
                  href="#calculator"
                  whileHover={{ scale: 1.03, boxShadow: "0 20px 40px rgba(245,158,11,0.3)" }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-2 px-7 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-2xl text-base shadow-lg"
                >
                  Calculate My Solar Potential
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-3 px-7 py-4 border border-white/20 text-white font-semibold rounded-2xl text-base hover:bg-white/5 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <Play className="w-3 h-3 text-white fill-white ml-0.5" />
                  </div>
                  Watch Demo
                </motion.button>
              </motion.div>

              {/* Trust indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex items-center gap-6 pt-2"
              >
                <div className="flex -space-x-2">
                  {["RJ", "MA", "GJ", "KA", "TN"].map((s, i) => (
                    <div
                      key={s}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 border-2 border-[#0a0f1e] flex items-center justify-center text-xs text-white font-bold"
                      style={{ zIndex: 5 - i }}
                    >
                      {s}
                    </div>
                  ))}
                </div>
                <p className="text-white/50 text-sm">
                  <span className="text-white font-semibold">12,000+</span> households assessed across{" "}
                  <span className="text-amber-400 font-semibold">18 states</span>
                </p>
              </motion.div>
            </div>

            {/* Right: Dashboard mockup */}
            <motion.div
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
              className="relative"
            >
              <div className="relative float-animation">
                {/* Main dashboard card */}
                <div className="glass rounded-3xl p-1 shadow-2xl glow-blue">
                  <div className="bg-[#0d1526] rounded-[22px] overflow-hidden">
                    {/* Dashboard header */}
                    <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                          <Sun className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="text-white text-sm font-semibold">SURYA AI Assessment</p>
                          <p className="text-white/40 text-xs">Rooftop: 1200 sq.ft • Rajasthan</p>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-semibold rounded-full border border-emerald-500/30">
                        Live
                      </span>
                    </div>

                    {/* Metrics grid */}
                    <div className="grid grid-cols-2 gap-px bg-white/5 m-4 rounded-2xl overflow-hidden">
                      {dashboardMetrics.map((m) => (
                        <div key={m.label} className="bg-[#0d1526] p-4 flex flex-col gap-1">
                          <m.icon className={`w-4 h-4 ${m.color}`} />
                          <p className={`text-xl font-bold ${m.color}`}>{m.value}</p>
                          <p className="text-white/40 text-xs">{m.label}</p>
                        </div>
                      ))}
                    </div>

                    {/* Mini chart */}
                    <div className="px-4 pb-4">
                      <p className="text-white/50 text-xs mb-2">25-Year Savings Projection</p>
                      <div className="relative h-16 flex items-end gap-1">
                        {[20, 35, 45, 55, 62, 70, 78, 84, 88, 92, 95, 97].map((h, i) => (
                          <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            animate={{ height: `${h}%` }}
                            transition={{ delay: 1 + i * 0.05, duration: 0.5 }}
                            className="flex-1 bg-gradient-to-t from-amber-500 to-amber-400/60 rounded-t"
                          />
                        ))}
                      </div>
                      <div className="flex justify-between mt-1">
                        <span className="text-white/30 text-xs">Year 1</span>
                        <span className="text-amber-400 text-xs font-semibold">₹42 Lakhs Total Savings</span>
                        <span className="text-white/30 text-xs">Year 25</span>
                      </div>
                    </div>

                    {/* Financing strip */}
                    <div className="mx-4 mb-4 p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white text-sm font-semibold">EMI from ₹2,800/mo</p>
                          <p className="text-white/40 text-xs">0% down • 5 year loan</p>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          className="px-3 py-1.5 bg-blue-500 text-white text-xs font-semibold rounded-lg"
                        >
                          Apply Now
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating badges */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 }}
                  className="absolute -left-8 top-1/4 glass rounded-2xl px-4 py-3 shadow-xl"
                >
                  <p className="text-white/50 text-xs">PM Subsidy</p>
                  <p className="text-amber-400 text-xl font-bold">₹78,000</p>
                  <p className="text-emerald-400 text-xs font-medium">✓ Eligible</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.4 }}
                  className="absolute -right-6 bottom-1/4 glass rounded-2xl px-4 py-3 shadow-xl"
                >
                  <p className="text-white/50 text-xs">Payback Period</p>
                  <p className="text-white text-2xl font-bold">4.2 <span className="text-base text-white/50">yrs</span></p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3 text-emerald-400" />
                    <p className="text-emerald-400 text-xs">Industry best</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden mt-20 lg:mt-28"
          >
            {stats.map((stat, i) => (
              <div key={stat.label} className="bg-[#0a0f1e] px-8 py-6 text-center">
                <p className="text-3xl lg:text-4xl font-bold text-gold-gradient">{stat.value}</p>
                <p className="text-white/50 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </section>
  );
}

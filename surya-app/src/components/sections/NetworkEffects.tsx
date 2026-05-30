"use client";
import { motion } from "framer-motion";
import {
  Home,
  Building2,
  Wrench,
  Truck,
  Landmark,
  Factory,
  Sun,
  ArrowRight,
} from "lucide-react";

const nodes = [
  { id: "homeowners", label: "Homeowners", icon: Home, desc: "Get AI assessment, financing & installation", color: "amber", angle: 0 },
  { id: "businesses", label: "Businesses", icon: Building2, desc: "Commercial solar with ROI analysis", color: "blue", angle: 51 },
  { id: "epcs", label: "EPC Companies", icon: Wrench, desc: "AI proposals, CRM & lead management", color: "purple", angle: 103 },
  { id: "distributors", label: "Distributors", icon: Truck, desc: "Inventory & demand forecasting", color: "orange", angle: 154 },
  { id: "financiers", label: "Financiers", icon: Landmark, desc: "Qualified leads & risk analytics", color: "emerald", angle: 205 },
  { id: "manufacturers", label: "Manufacturers", icon: Factory, desc: "Market intelligence & channel data", color: "teal", angle: 257 },
  { id: "installers", label: "Installers", icon: Wrench, desc: "Job matching & performance tracking", color: "rose", angle: 308 },
];

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  amber: { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/30" },
  blue: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/30" },
  purple: { bg: "bg-purple-500/10", text: "text-purple-400", border: "border-purple-500/30" },
  orange: { bg: "bg-orange-500/10", text: "text-orange-400", border: "border-orange-500/30" },
  emerald: { bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/30" },
  teal: { bg: "bg-teal-500/10", text: "text-teal-400", border: "border-teal-500/30" },
  rose: { bg: "bg-rose-500/10", text: "text-rose-400", border: "border-rose-500/30" },
};

export default function NetworkEffects() {
  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern opacity-30" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 bg-gray-50 mb-6">
            <Sun className="w-4 h-4 text-amber-500" />
            <span className="text-gray-600 text-xs font-semibold tracking-wider uppercase">
              Solar Ecosystem
            </span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-[#0a0f1e] leading-tight">
            Powering Every Stakeholder
            <br />
            <span className="text-gold-gradient">in the Solar Economy.</span>
          </h2>
          <p className="mt-4 text-[#0a0f1e]/60 text-lg max-w-2xl mx-auto">
            SURYA is not just a tool for homeowners. It&apos;s the operating system connecting
            every participant in India&apos;s solar value chain — creating compounding network effects.
          </p>
        </motion.div>

        {/* Ecosystem diagram */}
        <div className="relative flex justify-center mb-16">
          <div className="relative w-full max-w-2xl aspect-square max-h-[560px]">
            {/* Center node */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-2xl glow-gold">
                <Sun className="w-12 h-12 text-white" />
              </div>
              <p className="text-center text-[#0a0f1e] font-bold text-sm mt-2">S.U.R.Y.A</p>
            </motion.div>

            {/* Connecting lines (SVG) */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 560 560">
              {nodes.map((n, i) => {
                const rad = (n.angle * Math.PI) / 180;
                const r = 200;
                const cx = 280 + r * Math.cos(rad);
                const cy = 280 + r * Math.sin(rad);
                return (
                  <motion.line
                    key={n.id}
                    x1="280" y1="280"
                    x2={cx} y2={cy}
                    stroke="rgba(245,158,11,0.15)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.3, duration: 0.8 }}
                  />
                );
              })}
            </svg>

            {/* Outer nodes */}
            {nodes.map((n, i) => {
              const c = colorMap[n.color] ?? colorMap.amber;
              const rad = (n.angle * Math.PI) / 180;
              const r = 38; // % from center
              const leftPct = 50 + r * Math.cos(rad);
              const topPct = 50 + r * Math.sin(rad);

              return (
                <motion.div
                  key={n.id}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 cursor-pointer group"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl ${c.bg} border ${c.border} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200`}
                  >
                    <n.icon className={`w-6 h-6 ${c.text}`} />
                  </div>
                  <p className="text-[#0a0f1e] text-xs font-semibold text-center whitespace-nowrap">
                    {n.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Stakeholder cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {nodes.slice(0, 4).map((n, i) => {
            const c = colorMap[n.color] ?? colorMap.amber;
            return (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`p-5 rounded-2xl ${c.bg} border ${c.border} card-lift`}
              >
                <div className={`w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-3`}>
                  <n.icon className={`w-5 h-5 ${c.text}`} />
                </div>
                <h3 className={`font-bold ${c.text} text-sm mb-1`}>{n.label}</h3>
                <p className="text-[#0a0f1e]/60 text-xs leading-relaxed">{n.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Network flywheel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-8 lg:p-10 bg-[#0a0f1e] rounded-3xl text-center"
        >
          <p className="text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
            Network Flywheel
          </p>
          <h3 className="text-white text-2xl font-bold mb-4">
            More Users → Better AI → More Installers → Lower Prices → More Users
          </h3>
          <p className="text-white/60 text-base max-w-2xl mx-auto">
            Every new user makes SURYA smarter. Every new installer makes the marketplace more
            competitive. This flywheel compounds value for every stakeholder — exactly what makes
            SURYA venture-scale.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

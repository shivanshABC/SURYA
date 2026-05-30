"use client";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Leaf,
  Sun,
  IndianRupee,
  MapPin,
  Activity,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

const adoptionData = [
  { year: "2019", capacity: 2.3, installations: 48000 },
  { year: "2020", capacity: 4.1, installations: 82000 },
  { year: "2021", capacity: 7.8, installations: 156000 },
  { year: "2022", capacity: 12.4, installations: 248000 },
  { year: "2023", capacity: 19.2, installations: 384000 },
  { year: "2024", capacity: 28.7, installations: 574000 },
  { year: "2025E", capacity: 42.0, installations: 840000 },
];

const savingsByState = [
  { state: "Rajasthan", savings: 82000, installations: 48200 },
  { state: "Gujarat", savings: 91000, installations: 62100 },
  { state: "Maharashtra", savings: 74000, installations: 55300 },
  { state: "Karnataka", savings: 68000, installations: 39800 },
  { state: "Tamil Nadu", savings: 71000, installations: 42100 },
  { state: "Haryana", savings: 79000, installations: 31500 },
];

const liveMetrics = [
  { icon: Sun, label: "Total Capacity", value: "28.7 GW", sub: "Rooftop installed", trend: "+49.5%", color: "text-amber-400" },
  { icon: IndianRupee, label: "Annual Savings", value: "₹12,400 Cr", sub: "Across India", trend: "+62%", color: "text-emerald-400" },
  { icon: Leaf, label: "CO₂ Avoided", value: "23.5M tons", sub: "Per year", trend: "+55%", color: "text-teal-400" },
  { icon: TrendingUp, label: "Market Growth", value: "49.5%", sub: "YoY CAGR", trend: "Accelerating", color: "text-blue-400" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-[#0d1526] border border-white/10 rounded-xl px-3 py-2 text-xs">
        <p className="text-amber-400 font-semibold">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.stroke || p.fill || "#fff" }}>
            {p.name}: {typeof p.value === "number" && p.value > 1000 ? `${(p.value/1000).toFixed(0)}K` : p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function IndiaInsights() {
  return (
    <section className="py-24 lg:py-32 bg-[#0a0f1e] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-500/30 bg-teal-500/10 mb-6">
            <Activity className="w-4 h-4 text-teal-400" />
            <span className="text-teal-400 text-xs font-semibold tracking-wider uppercase">
              India Solar Dashboard
            </span>
            <span className="w-2 h-2 rounded-full bg-teal-400 pulse-gold" />
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
            The Solar Economy
            <br />
            <span className="text-gold-gradient">is Taking Off.</span>
          </h2>
          <p className="mt-4 text-white/60 text-lg max-w-2xl mx-auto">
            India&apos;s rooftop solar market is the biggest untapped opportunity in clean energy.
            S.U.R.Y.A is the intelligence layer accelerating this transition.
          </p>
        </motion.div>

        {/* Live metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {liveMetrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-5 card-lift"
            >
              <m.icon className={`w-5 h-5 ${m.color} mb-3`} />
              <p className={`text-2xl lg:text-3xl font-bold ${m.color}`}>{m.value}</p>
              <p className="text-white/40 text-xs mt-1">{m.label}</p>
              <p className="text-emerald-400 text-xs font-semibold mt-0.5">↑ {m.trend}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Adoption growth */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-3xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-white font-bold text-base">Rooftop Solar Capacity</h3>
                <p className="text-white/40 text-xs">Cumulative GW installed — India</p>
              </div>
              <span className="px-2.5 py-1 bg-amber-500/10 text-amber-400 text-xs font-semibold rounded-full border border-amber-500/20">
                +49.5% YoY
              </span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={adoptionData}>
                <defs>
                  <linearGradient id="capacityGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="year" tick={{ fontSize: 10, fill: "rgba(255,255,255,0.4)" }} />
                <YAxis tick={{ fontSize: 10, fill: "rgba(255,255,255,0.4)" }} tickFormatter={(v) => `${v}GW`} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="capacity"
                  name="Capacity (GW)"
                  stroke="#f59e0b"
                  strokeWidth={2.5}
                  fill="url(#capacityGrad)"
                  dot={{ fill: "#f59e0b", strokeWidth: 0, r: 4 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Savings by state */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-3xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-white font-bold text-base">Avg. Annual Savings by State</h3>
                <p className="text-white/40 text-xs">Per household with 6 kWp system</p>
              </div>
              <MapPin className="w-5 h-5 text-white/30" />
            </div>
            <div className="space-y-3">
              {savingsByState.map((s, i) => (
                <motion.div
                  key={s.state}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-3"
                >
                  <p className="text-white/50 text-xs w-20 shrink-0">{s.state}</p>
                  <div className="flex-1 bg-white/5 rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(s.savings / 100000) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06, duration: 0.8 }}
                      className="h-full bg-gradient-to-r from-amber-500 to-orange-400 rounded-full"
                    />
                  </div>
                  <p className="text-amber-400 text-xs font-bold w-16 text-right shrink-0">
                    ₹{(s.savings / 1000).toFixed(0)}K
                  </p>
                </motion.div>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-white/10">
              <p className="text-white/40 text-xs">
                Data sourced from MNRE, CERC, and SURYA platform analytics • Updated monthly
              </p>
            </div>
          </motion.div>
        </div>

        {/* Opportunity banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 p-8 lg:p-10 bg-gradient-to-r from-amber-500/10 to-orange-500/5 border border-amber-500/20 rounded-3xl"
        >
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <p className="text-amber-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Market Opportunity
              </p>
              <h3 className="text-white text-2xl lg:text-3xl font-bold leading-tight">
                Only 3% of eligible rooftops have gone solar.
                <span className="text-gold-gradient"> The remaining 97% is our market.</span>
              </h3>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { val: "280M", label: "Eligible households" },
                { val: "₹14L Cr", label: "Addressable market" },
                { val: "500 GW", label: "Untapped potential" },
              ].map((m) => (
                <div key={m.label} className="flex items-center justify-between bg-white/5 rounded-xl px-4 py-3">
                  <span className="text-white/60 text-sm">{m.label}</span>
                  <span className="text-amber-400 font-bold text-lg">{m.val}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

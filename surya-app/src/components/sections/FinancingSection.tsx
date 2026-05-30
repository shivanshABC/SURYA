"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  IndianRupee,
  CreditCard,
  TrendingDown,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const loanOptions = [
  {
    name: "Zero Down EMI",
    provider: "SBI Solar Loan",
    emi: 3200,
    tenure: "5 years",
    rate: "7.9%",
    tag: "Most Popular",
    color: "amber",
  },
  {
    name: "Ownership Plan",
    provider: "HDFC Green Loan",
    emi: 4800,
    tenure: "3 years",
    rate: "8.5%",
    tag: "Fastest Payoff",
    color: "blue",
  },
  {
    name: "Solar Rental",
    provider: "SURYA Finance",
    emi: 1800,
    tenure: "7 years",
    rate: "0% down",
    tag: "Lowest EMI",
    color: "emerald",
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string; btn: string }> = {
  amber: { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/30", btn: "bg-amber-500" },
  blue: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/30", btn: "bg-blue-500" },
  emerald: { bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/30", btn: "bg-emerald-500" },
};

const comparisonData = [
  { name: "Electricity\nBill", withoutSolar: 72000, withSolar: 8000 },
  { name: "Year 3", withoutSolar: 83000, withSolar: 9200 },
  { name: "Year 5", withoutSolar: 95000, withSolar: 10600 },
  { name: "Year 10", withoutSolar: 126000, withSolar: 14000 },
  { name: "Year 15", withoutSolar: 167000, withSolar: 18500 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-[#0d1526] border border-white/10 rounded-xl px-3 py-2 text-xs">
        <p className="text-white/70 mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.fill }}>
            {p.name}: ₹{p.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function FinancingSection() {
  const [selected, setSelected] = useState(0);

  return (
    <section id="financing" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern opacity-30" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[400px] bg-emerald-50 rounded-full blur-3xl opacity-60" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-200 bg-emerald-50 mb-6">
            <IndianRupee className="w-4 h-4 text-emerald-600" />
            <span className="text-emerald-700 text-xs font-semibold tracking-wider uppercase">
              Solar Financing Marketplace
            </span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-[#0a0f1e] leading-tight">
            Affordability Is Not{" "}
            <br />
            <span className="text-gold-gradient">a Barrier Anymore.</span>
          </h2>
          <p className="mt-4 text-[#0a0f1e]/60 text-lg max-w-2xl mx-auto">
            SURYA connects you with the best solar financing options in India —
            from zero-down EMI plans to solar loans — so you can go solar today.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Financing cards */}
          <div className="flex flex-col gap-4">
            {loanOptions.map((opt, i) => {
              const c = colorMap[opt.color];
              return (
                <motion.div
                  key={opt.name}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setSelected(i)}
                  className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                    selected === i
                      ? `${c.border} ${c.bg}`
                      : "border-gray-100 hover:border-gray-200"
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-[#0a0f1e] text-base">{opt.name}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${c.bg} ${c.text} border ${c.border}`}>
                          {opt.tag}
                        </span>
                      </div>
                      <p className="text-gray-500 text-sm">{opt.provider}</p>
                    </div>
                    {selected === i && (
                      <CheckCircle2 className={`w-5 h-5 ${c.text} shrink-0`} />
                    )}
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <p className="text-gray-400 text-xs">Monthly EMI</p>
                      <p className={`text-xl font-bold ${selected === i ? c.text : "text-[#0a0f1e]"}`}>
                        ₹{opt.emi.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs">Tenure</p>
                      <p className="text-[#0a0f1e] font-semibold text-sm">{opt.tenure}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs">Interest</p>
                      <p className="text-[#0a0f1e] font-semibold text-sm">{opt.rate}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(16,185,129,0.25)" }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-2xl text-base flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              Check My Eligibility
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Comparison chart */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#0a0f1e] rounded-3xl p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-white font-bold text-lg">Annual Bill vs. Solar Savings</h3>
                <p className="text-white/40 text-sm">With 7% annual inflation on electricity</p>
              </div>
              <TrendingDown className="w-6 h-6 text-emerald-400" />
            </div>

            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={comparisonData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: "rgba(255,255,255,0.4)" }} />
                <YAxis tick={{ fontSize: 10, fill: "rgba(255,255,255,0.4)" }} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="withoutSolar" name="Without Solar" radius={[4,4,0,0]}>
                  {comparisonData.map((_, i) => (
                    <Cell key={i} fill="rgba(239,68,68,0.5)" />
                  ))}
                </Bar>
                <Bar dataKey="withSolar" name="With Solar" radius={[4,4,0,0]}>
                  {comparisonData.map((_, i) => (
                    <Cell key={i} fill="#10b981" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>

            <div className="flex items-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-red-500/50" />
                <span className="text-white/50 text-xs">Without Solar</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-emerald-500" />
                <span className="text-white/50 text-xs">With Solar</span>
              </div>
            </div>

            <div className="mt-5 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
              <p className="text-emerald-400 font-semibold text-sm">
                💡 Save ₹1.1 Cr over 15 years compared to paying electricity bills
              </p>
            </div>
          </motion.div>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3">
          {[
            "₹0 down payment",
            "Instant pre-approval",
            "12+ lender partners",
            "Subsidy applied automatically",
            "No hidden charges",
            "Doorstep processing",
          ].map((f) => (
            <span
              key={f}
              className="px-4 py-2 rounded-full bg-gray-100 text-gray-700 text-sm font-medium"
            >
              ✓ {f}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

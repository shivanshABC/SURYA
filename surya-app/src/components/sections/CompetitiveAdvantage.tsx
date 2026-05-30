"use client";
import { motion } from "framer-motion";
import { X, Check, Zap } from "lucide-react";

const rows = [
  { feature: "Assessment Speed", traditional: "3–7 days (manual)", surya: "< 60 seconds (AI)" },
  { feature: "Accuracy", traditional: "±30% estimates", surya: "±5% AI-precision" },
  { feature: "Subsidy Guidance", traditional: "DIY paperwork", surya: "Automated navigator" },
  { feature: "Proposal Generation", traditional: "Hours of manual work", surya: "Instant AI proposal" },
  { feature: "Financing Options", traditional: "Single lender", surya: "12+ lenders compared" },
  { feature: "Installer Matching", traditional: "Word of mouth", surya: "Verified marketplace" },
  { feature: "Ongoing Monitoring", traditional: "No tracking", surya: "Real-time dashboard" },
  { feature: "Savings Calculation", traditional: "Basic estimate", surya: "25-yr simulation" },
  { feature: "WhatsApp Integration", traditional: "Not available", surya: "AI-powered chatbot" },
  { feature: "Carbon Tracking", traditional: "Not available", surya: "Live CO₂ dashboard" },
];

export default function CompetitiveAdvantage() {
  return (
    <section className="py-24 lg:py-32 bg-[#0a0f1e] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-white/70 text-xs font-semibold tracking-wider uppercase">
              Why SURYA Wins
            </span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
            The Old Way vs.
            <br />
            <span className="text-gold-gradient">The SURYA Way.</span>
          </h2>
          <p className="mt-4 text-white/60 text-lg max-w-2xl mx-auto">
            Traditional solar processes are slow, opaque, and fragmented.
            SURYA replaces every pain point with AI-powered intelligence.
          </p>
        </motion.div>

        {/* Comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-3xl border border-white/10"
        >
          {/* Table header */}
          <div className="grid grid-cols-3 bg-white/5">
            <div className="px-6 py-5 text-white/40 text-xs font-semibold uppercase tracking-wider">
              Feature
            </div>
            <div className="px-6 py-5 text-center border-l border-white/10">
              <p className="text-white/40 text-xs font-semibold uppercase tracking-wider">Traditional Solar</p>
            </div>
            <div className="px-6 py-5 text-center border-l border-amber-500/20 bg-amber-500/5">
              <p className="text-amber-400 text-xs font-semibold uppercase tracking-wider">S.U.R.Y.A Platform</p>
            </div>
          </div>

          {rows.map((row, i) => (
            <motion.div
              key={row.feature}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`grid grid-cols-3 border-t border-white/5 ${
                i % 2 === 0 ? "bg-transparent" : "bg-white/[0.02]"
              }`}
            >
              <div className="px-6 py-4 flex items-center">
                <p className="text-white/70 text-sm font-medium">{row.feature}</p>
              </div>
              <div className="px-6 py-4 flex items-center gap-2 border-l border-white/5">
                <X className="w-4 h-4 text-red-400/70 shrink-0" />
                <p className="text-white/40 text-sm">{row.traditional}</p>
              </div>
              <div className="px-6 py-4 flex items-center gap-2 border-l border-amber-500/10 bg-amber-500/[0.03]">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <p className="text-white text-sm font-medium">{row.surya}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid sm:grid-cols-3 gap-6 mt-10"
        >
          {[
            { val: "120×", label: "Faster than traditional assessment" },
            { val: "6×", label: "More accurate than manual estimates" },
            { val: "₹18K", label: "Average extra savings found by SURYA AI" },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center card-lift"
            >
              <p className="text-4xl font-bold text-gold-gradient">{s.val}</p>
              <p className="text-white/50 text-sm mt-2">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

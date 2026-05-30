"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  FileText,
  Zap,
  Star,
  CheckCircle2,
  Sparkles,
  BarChart3,
  ArrowRight,
} from "lucide-react";

const mockAnalysis = {
  units: 412,
  tariff: "₹7.20 / unit",
  category: "Domestic (LT-1B)",
  annualDemand: "4,944 kWh",
  score: 87,
  solarOpportunity: "High",
  recommendations: [
    "8 kWp system would offset 89% of your consumption",
    "Peak consumption detected between 6PM–10PM",
    "AC load contributes ~42% of total bill",
    "Eligible for PM Surya Ghar Yojana subsidy",
  ],
};

const scanLines = [
  "Reading document structure...",
  "Extracting consumption data...",
  "Identifying tariff category...",
  "Calculating solar opportunity...",
  "Generating insights...",
  "Analysis complete ✓",
];

export default function BillAnalysis() {
  const [stage, setStage] = useState<"idle" | "scanning" | "done">("idle");
  const [scanLine, setScanLine] = useState(0);
  const [dragging, setDragging] = useState(false);

  const startScan = () => {
    setStage("scanning");
    setScanLine(0);
    let idx = 0;
    const iv = setInterval(() => {
      idx++;
      setScanLine(idx);
      if (idx >= scanLines.length - 1) {
        clearInterval(iv);
        setTimeout(() => setStage("done"), 500);
      }
    }, 400);
  };

  return (
    <section className="py-24 lg:py-32 bg-[#0a0f1e] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-blue-600/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 mb-6">
              <Zap className="w-4 h-4 text-blue-400" />
              <span className="text-blue-400 text-xs font-semibold tracking-wider uppercase">
                Electricity Bill AI
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Upload Your Bill.
              <br />
              <span className="text-gold-gradient">AI Does the Rest.</span>
            </h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              Our AI reads any electricity bill format — BESCOM, MSEDCL, JVVNL, TANGEDCO
              — and instantly extracts consumption patterns, tariff structures, and your
              solar opportunity score.
            </p>

            <div className="space-y-4">
              {[
                { label: "Units consumed & tariff breakdown", icon: BarChart3 },
                { label: "Consumer category & applicable subsidies", icon: Star },
                { label: "Solar opportunity score (0–100)", icon: Sparkles },
                { label: "Appliance load analysis", icon: Zap },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4 text-amber-400" />
                  </div>
                  <p className="text-white/70 text-sm">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Upload UI */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-5"
          >
            <AnimatePresence mode="wait">
              {stage === "idle" && (
                <motion.div
                  key="upload"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => { e.preventDefault(); setDragging(false); startScan(); }}
                  onClick={startScan}
                  className={`border-2 border-dashed rounded-3xl p-12 flex flex-col items-center justify-center cursor-pointer transition-all ${
                    dragging
                      ? "border-amber-400 bg-amber-500/10"
                      : "border-white/20 hover:border-amber-500/50 hover:bg-white/5"
                  }`}
                >
                  <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-4">
                    <Upload className="w-8 h-8 text-white/60" />
                  </div>
                  <p className="text-white font-semibold text-lg mb-1">Drop your electricity bill</p>
                  <p className="text-white/40 text-sm mb-6">PDF, JPG, PNG supported • Any DISCOM</p>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-6 py-3 bg-amber-500 text-white font-semibold rounded-xl text-sm"
                  >
                    Upload Bill
                  </motion.button>
                  <p className="text-white/30 text-xs mt-4">Or click to use sample bill</p>
                </motion.div>
              )}

              {stage === "scanning" && (
                <motion.div
                  key="scanning"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-[#0d1526] border border-white/10 rounded-3xl p-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-white font-semibold">electricity_bill_march.pdf</p>
                      <p className="text-white/40 text-xs">2.4 MB • Analyzing...</p>
                    </div>
                  </div>

                  {/* Scan animation */}
                  <div className="relative bg-white/5 rounded-xl h-40 mb-6 overflow-hidden flex items-center justify-center">
                    <motion.div
                      animate={{ y: ["-100%", "200%"] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent"
                    />
                    <div className="text-center">
                      <FileText className="w-12 h-12 text-white/20 mx-auto mb-2" />
                      <p className="text-white/30 text-xs">BESCOM Bill • March 2025</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {scanLines.slice(0, scanLine + 1).map((line, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2"
                      >
                        <span className="text-emerald-400 text-xs">›</span>
                        <span className="text-white/70 text-xs">{line}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {stage === "done" && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#0d1526] border border-white/10 rounded-3xl p-6"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div>
                        <p className="text-white font-semibold">Analysis Complete</p>
                        <p className="text-white/40 text-xs">electricity_bill_march.pdf</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white/50 text-xs">Solar Score</p>
                      <p className="text-amber-400 text-2xl font-bold">{mockAnalysis.score}/100</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-5">
                    {[
                      { label: "Units Consumed", value: `${mockAnalysis.units} kWh` },
                      { label: "Tariff", value: mockAnalysis.tariff },
                      { label: "Category", value: mockAnalysis.category },
                      { label: "Annual Demand", value: mockAnalysis.annualDemand },
                    ].map((item) => (
                      <div key={item.label} className="bg-white/5 rounded-xl p-3">
                        <p className="text-white/40 text-xs mb-1">{item.label}</p>
                        <p className="text-white font-semibold text-sm">{item.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 mb-5">
                    <p className="text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
                      AI Recommendations
                    </p>
                    <div className="space-y-2">
                      {mockAnalysis.recommendations.map((r) => (
                        <div key={r} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                          <p className="text-white/70 text-xs">{r}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setStage("idle")}
                    className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2"
                  >
                    Get Full Solar Report
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

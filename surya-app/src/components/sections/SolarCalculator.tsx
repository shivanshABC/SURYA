"use client";
import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sun,
  Zap,
  IndianRupee,
  Leaf,
  TrendingUp,
  Home,
  Building2,
  ChevronRight,
  Sparkles,
  Calculator,
} from "lucide-react";
import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const stateSubsidies: Record<string, number> = {
  "Rajasthan": 78000,
  "Gujarat": 94500,
  "Maharashtra": 65000,
  "Karnataka": 72000,
  "Tamil Nadu": 68000,
  "Uttar Pradesh": 71000,
  "Punjab": 80000,
  "Haryana": 75000,
  "Madhya Pradesh": 69000,
  "Andhra Pradesh": 73000,
};

const propertyTypes = [
  { id: "home", label: "Home", icon: Home },
  { id: "commercial", label: "Commercial", icon: Building2 },
];

function calcSolar(bill: number, state: string, roofArea: number, coverage: number) {
  const avgRate = 7.5;
  const monthlyUnits = bill / avgRate;
  const annualUnits = monthlyUnits * 12;
  const solarFraction = coverage / 100;
  const systemSize = Math.round((annualUnits * solarFraction) / 1500 * 10) / 10;
  const panelCount = Math.ceil(systemSize * 1000 / 400);
  const roofUsed = Math.round(panelCount * 10);
  const roofUtilization = Math.min(100, Math.round((roofUsed / roofArea) * 100));
  const costPerKw = 55000;
  const systemCost = systemSize * costPerKw;
  const subsidy = stateSubsidies[state] ?? 70000;
  const netCost = systemCost - subsidy;
  const annualSavings = monthlyUnits * 12 * solarFraction * avgRate;
  const payback = netCost / annualSavings;
  const savings25yr = annualSavings * 25 - netCost;
  const carbonPerYear = systemSize * 1.5 * 0.82;

  const savingsData = Array.from({ length: 25 }, (_, i) => ({
    year: `Y${i + 1}`,
    savings: Math.round(annualSavings * (i + 1) * 1.05 ** i),
    cumulative: Math.round(annualSavings * (i + 1) * 1.03 ** i - netCost),
  }));

  return {
    systemSize,
    panelCount,
    roofUtilization,
    systemCost: Math.round(systemCost),
    subsidy,
    netCost: Math.round(netCost),
    annualSavings: Math.round(annualSavings),
    monthlyEMI: Math.round(netCost / 60),
    payback: Math.round(payback * 10) / 10,
    savings25yr: Math.round(savings25yr),
    carbonPerYear: Math.round(carbonPerYear * 10) / 10,
    savingsData,
  };
}

const indiaStates = Object.keys(stateSubsidies);

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-[#0d1526] border border-white/10 rounded-xl px-3 py-2 text-xs">
        <p className="text-amber-400 font-semibold">Year {payload[0]?.payload?.year?.replace("Y", "")}</p>
        <p className="text-white">Savings: ₹{payload[0]?.value?.toLocaleString()}</p>
        {payload[1] && (
          <p className={payload[1]?.value >= 0 ? "text-emerald-400" : "text-red-400"}>
            Net: ₹{payload[1]?.value?.toLocaleString()}
          </p>
        )}
      </div>
    );
  }
  return null;
};

export default function SolarCalculator() {
  const [bill, setBill] = useState(3000);
  const [state, setState] = useState("Rajasthan");
  const [roofArea, setRoofArea] = useState(800);
  const [coverage, setCoverage] = useState(80);
  const [propType, setPropType] = useState("home");
  const [calculated, setCalculated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof calcSolar> | null>(null);

  const handleCalculate = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      setResult(calcSolar(bill, state, roofArea, coverage));
      setCalculated(true);
      setLoading(false);
    }, 1200);
  }, [bill, state, roofArea, coverage]);

  const formatINR = (n: number) => {
    if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
    if (n >= 1000) return `₹${(n / 1000).toFixed(0)}K`;
    return `₹${n}`;
  };

  return (
    <section id="calculator" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-amber-50 rounded-full blur-3xl opacity-60" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-200 bg-amber-50 mb-6">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-amber-700 text-xs font-semibold tracking-wider uppercase">
              AI Solar Intelligence Engine
            </span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-[#0a0f1e] leading-tight">
            Know Your Solar{" "}
            <span className="text-gold-gradient">Potential</span>
            <br />in 60 Seconds
          </h2>
          <p className="mt-4 text-[#0a0f1e]/60 text-lg max-w-2xl mx-auto">
            Enter a few details and our AI engine instantly generates a comprehensive
            solar assessment — system design, savings, subsidies and financing.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Input panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#0a0f1e] rounded-3xl p-8 shadow-2xl"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                <Calculator className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Solar Assessment</h3>
                <p className="text-white/40 text-sm">Powered by SURYA AI</p>
              </div>
            </div>

            {/* Property type */}
            <div className="mb-6">
              <p className="text-white/60 text-sm mb-3 font-medium">Property Type</p>
              <div className="grid grid-cols-2 gap-3">
                {propertyTypes.map((pt) => (
                  <button
                    key={pt.id}
                    onClick={() => setPropType(pt.id)}
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                      propType === pt.id
                        ? "border-amber-500 bg-amber-500/10 text-white"
                        : "border-white/10 text-white/50 hover:border-white/30"
                    }`}
                  >
                    <pt.icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{pt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Bill slider */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <p className="text-white/60 text-sm font-medium">Monthly Electricity Bill</p>
                <span className="text-amber-400 font-bold text-lg">₹{bill.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={500}
                max={30000}
                step={500}
                value={bill}
                onChange={(e) => setBill(+e.target.value)}
                className="w-full"
              />
              <div className="flex justify-between text-white/30 text-xs mt-1">
                <span>₹500</span><span>₹30,000</span>
              </div>
            </div>

            {/* Roof area */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <p className="text-white/60 text-sm font-medium">Roof Area (sq. ft)</p>
                <span className="text-amber-400 font-bold text-lg">{roofArea.toLocaleString()} sq.ft</span>
              </div>
              <input
                type="range"
                min={200}
                max={5000}
                step={100}
                value={roofArea}
                onChange={(e) => setRoofArea(+e.target.value)}
                className="w-full"
              />
              <div className="flex justify-between text-white/30 text-xs mt-1">
                <span>200</span><span>5,000</span>
              </div>
            </div>

            {/* Solar coverage */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <p className="text-white/60 text-sm font-medium">Desired Solar Coverage</p>
                <span className="text-amber-400 font-bold text-lg">{coverage}%</span>
              </div>
              <input
                type="range"
                min={20}
                max={100}
                step={5}
                value={coverage}
                onChange={(e) => setCoverage(+e.target.value)}
                className="w-full"
              />
              <div className="flex justify-between text-white/30 text-xs mt-1">
                <span>20%</span><span>100%</span>
              </div>
            </div>

            {/* State selector */}
            <div className="mb-8">
              <p className="text-white/60 text-sm font-medium mb-3">State</p>
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 cursor-pointer"
              >
                {indiaStates.map((s) => (
                  <option key={s} value={s} className="bg-[#0a0f1e]">{s}</option>
                ))}
              </select>
            </div>

            {/* CTA */}
            <motion.button
              onClick={handleCalculate}
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(245,158,11,0.3)" }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-2xl text-base flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                  AI is analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate AI Assessment
                </>
              )}
            </motion.button>
          </motion.div>

          {/* Results panel */}
          <AnimatePresence mode="wait">
            {!calculated ? (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center h-full min-h-[500px] rounded-3xl border-2 border-dashed border-gray-200 bg-gray-50 text-center p-12"
              >
                <div className="w-20 h-20 rounded-full bg-amber-50 flex items-center justify-center mb-4">
                  <Sun className="w-10 h-10 text-amber-400" />
                </div>
                <h3 className="text-[#0a0f1e] font-bold text-xl mb-2">Your AI Report Appears Here</h3>
                <p className="text-gray-500 text-sm max-w-xs">
                  Fill in your details and click Generate to get an instant, comprehensive solar assessment.
                </p>
              </motion.div>
            ) : result ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col gap-5"
              >
                {/* Key metrics */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Sun, label: "System Size", value: `${result.systemSize} kWp`, color: "text-amber-500", bg: "bg-amber-50" },
                    { icon: Zap, label: "Panels Required", value: `${result.panelCount} panels`, color: "text-blue-500", bg: "bg-blue-50" },
                    { icon: IndianRupee, label: "Annual Savings", value: formatINR(result.annualSavings), color: "text-emerald-500", bg: "bg-emerald-50" },
                    { icon: Leaf, label: "CO₂ Saved/yr", value: `${result.carbonPerYear}T`, color: "text-teal-500", bg: "bg-teal-50" },
                  ].map((m) => (
                    <motion.div
                      key={m.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 card-lift"
                    >
                      <div className={`w-9 h-9 rounded-xl ${m.bg} flex items-center justify-center mb-3`}>
                        <m.icon className={`w-5 h-5 ${m.color}`} />
                      </div>
                      <p className={`text-2xl font-bold ${m.color}`}>{m.value}</p>
                      <p className="text-gray-500 text-xs mt-1">{m.label}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Cost & subsidy */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-[#0a0f1e] rounded-2xl p-5"
                >
                  <p className="text-white/50 text-xs uppercase tracking-wider mb-4">Cost Breakdown</p>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-white/70 text-sm">System Cost</span>
                      <span className="text-white font-semibold">{formatINR(result.systemCost)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-emerald-400 text-sm">PM Surya Ghar Subsidy</span>
                      <span className="text-emerald-400 font-semibold">-{formatINR(result.subsidy)}</span>
                    </div>
                    <div className="h-px bg-white/10" />
                    <div className="flex justify-between">
                      <span className="text-white font-semibold">Net Investment</span>
                      <span className="text-amber-400 text-xl font-bold">{formatINR(result.netCost)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/50">EMI Option</span>
                      <span className="text-blue-400 font-semibold">₹{result.monthlyEMI.toLocaleString()}/mo</span>
                    </div>
                  </div>
                </motion.div>

                {/* Payback & 25yr */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="grid grid-cols-2 gap-4"
                >
                  <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl p-5 text-white">
                    <TrendingUp className="w-5 h-5 mb-2 opacity-80" />
                    <p className="text-3xl font-bold">{result.payback} yrs</p>
                    <p className="text-white/70 text-xs mt-1">Payback Period</p>
                  </div>
                  <div className="bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl p-5 text-white">
                    <IndianRupee className="w-5 h-5 mb-2 opacity-80" />
                    <p className="text-3xl font-bold">{formatINR(result.savings25yr)}</p>
                    <p className="text-white/70 text-xs mt-1">25-Year Net Savings</p>
                  </div>
                </motion.div>

                {/* Mini savings chart */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
                >
                  <p className="text-[#0a0f1e] font-semibold text-sm mb-4">Cumulative Savings Curve</p>
                  <ResponsiveContainer width="100%" height={130}>
                    <AreaChart data={result.savingsData}>
                      <defs>
                        <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="year" tick={{ fontSize: 10, fill: "#9ca3af" }} interval={4} />
                      <YAxis hide />
                      <Tooltip content={<CustomTooltip />} />
                      <Area
                        type="monotone"
                        dataKey="savings"
                        stroke="#f59e0b"
                        strokeWidth={2}
                        fill="url(#savingsGrad)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </motion.div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-[#0a0f1e] text-white font-bold rounded-2xl text-base flex items-center justify-center gap-2 hover:bg-[#111827] transition-colors"
                >
                  Get Detailed Report & Connect with Installers
                  <ChevronRight className="w-5 h-5" />
                </motion.button>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

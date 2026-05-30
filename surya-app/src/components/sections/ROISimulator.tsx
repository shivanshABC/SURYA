"use client";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  IndianRupee,
  Sliders,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    const net = payload.find((p: any) => p.dataKey === "netSavings");
    const annual = payload.find((p: any) => p.dataKey === "annualSavings");
    return (
      <div className="bg-[#0d1526] border border-white/10 rounded-xl px-4 py-3 text-xs">
        <p className="text-white/70 mb-1 font-semibold">Year {label}</p>
        {annual && <p className="text-amber-400">Annual Savings: ₹{annual.value?.toLocaleString()}</p>}
        {net && (
          <p className={net.value >= 0 ? "text-emerald-400" : "text-red-400"}>
            Net Position: ₹{net.value?.toLocaleString()}
          </p>
        )}
      </div>
    );
  }
  return null;
};

export default function ROISimulator() {
  const [systemCost, setSystemCost] = useState(250000);
  const [subsidy, setSubsidy] = useState(78000);
  const [annualSavings, setAnnualSavings] = useState(72000);
  const [inflation, setInflation] = useState(6);
  const [loanYears, setLoanYears] = useState(5);
  const [interestRate, setInterestRate] = useState(8);

  const netCost = systemCost - subsidy;
  const monthlyRate = interestRate / 100 / 12;
  const months = loanYears * 12;
  const emi =
    monthlyRate === 0
      ? netCost / months
      : (netCost * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);
  const annualEMI = emi * 12;

  const chartData = useMemo(() => {
    return Array.from({ length: 25 }, (_, i) => {
      const yr = i + 1;
      const savings = annualSavings * Math.pow(1 + inflation / 100, i);
      const cumSavings = Array.from({ length: yr }, (_, j) =>
        annualSavings * Math.pow(1 + inflation / 100, j)
      ).reduce((a, b) => a + b, 0);
      const totalEMIPaid = Math.min(yr, loanYears) * annualEMI;
      const netSavings = cumSavings - totalEMIPaid - netCost + (yr <= loanYears ? yr * annualEMI : loanYears * annualEMI);
      return {
        year: yr,
        annualSavings: Math.round(savings),
        netSavings: Math.round(cumSavings - netCost),
      };
    });
  }, [systemCost, subsidy, annualSavings, inflation, loanYears, interestRate, netCost, annualEMI]);

  const paybackYear = chartData.findIndex((d) => d.netSavings >= 0) + 1;
  const totalReturn25yr = chartData[24]?.netSavings ?? 0;
  const roi25yr = Math.round((totalReturn25yr / netCost) * 100);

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
            <Sliders className="w-4 h-4 text-amber-500" />
            <span className="text-gray-600 text-xs font-semibold tracking-wider uppercase">
              Advanced ROI Simulator
            </span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-[#0a0f1e] leading-tight">
            See Your 25-Year
            <br />
            <span className="text-gold-gradient">Solar Return.</span>
          </h2>
          <p className="mt-4 text-[#0a0f1e]/60 text-lg max-w-xl mx-auto">
            Adjust every variable and see your financial outcomes update in real time.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Controls */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-[#0a0f1e] rounded-3xl p-7 shadow-2xl"
          >
            <h3 className="text-white font-bold text-lg mb-7">Adjust Parameters</h3>

            {[
              { label: "System Cost", key: "systemCost", val: systemCost, set: setSystemCost, min: 100000, max: 1000000, step: 10000, fmt: (v: number) => `₹${(v/1000).toFixed(0)}K` },
              { label: "Total Subsidy", key: "subsidy", val: subsidy, set: setSubsidy, min: 0, max: 200000, step: 5000, fmt: (v: number) => `₹${(v/1000).toFixed(0)}K` },
              { label: "Annual Savings", key: "annualSavings", val: annualSavings, set: setAnnualSavings, min: 20000, max: 300000, step: 5000, fmt: (v: number) => `₹${(v/1000).toFixed(0)}K` },
              { label: "Electricity Inflation", key: "inflation", val: inflation, set: setInflation, min: 2, max: 15, step: 0.5, fmt: (v: number) => `${v}%/yr` },
              { label: "Loan Tenure", key: "loanYears", val: loanYears, set: setLoanYears, min: 1, max: 10, step: 1, fmt: (v: number) => `${v} years` },
              { label: "Interest Rate", key: "interestRate", val: interestRate, set: setInterestRate, min: 5, max: 15, step: 0.5, fmt: (v: number) => `${v}%` },
            ].map((ctrl) => (
              <div key={ctrl.key} className="mb-5">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-white/60 text-xs font-medium">{ctrl.label}</p>
                  <span className="text-amber-400 font-bold text-sm">{ctrl.fmt(ctrl.val)}</span>
                </div>
                <input
                  type="range"
                  min={ctrl.min}
                  max={ctrl.max}
                  step={ctrl.step}
                  value={ctrl.val}
                  onChange={(e) => ctrl.set(+e.target.value)}
                  className="w-full"
                />
              </div>
            ))}

            {/* Summary */}
            <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 gap-3">
              {[
                { label: "Net Investment", val: `₹${(netCost/1000).toFixed(0)}K` },
                { label: "Monthly EMI", val: `₹${Math.round(emi).toLocaleString()}` },
                { label: "Payback", val: `${paybackYear} years` },
                { label: "25yr ROI", val: `${roi25yr}%` },
              ].map((s) => (
                <div key={s.label} className="bg-white/5 rounded-xl p-3 text-center">
                  <p className="text-white/40 text-xs">{s.label}</p>
                  <p className="text-white font-bold text-lg">{s.val}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Chart */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 flex flex-col gap-6"
          >
            {/* Key outcomes */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: TrendingUp, label: "Total 25yr Return", val: `₹${(totalReturn25yr/100000).toFixed(1)}L`, color: "text-emerald-500", bg: "bg-emerald-50" },
                { icon: IndianRupee, label: "Payback Period", val: `${paybackYear} yrs`, color: "text-amber-500", bg: "bg-amber-50" },
                { icon: TrendingUp, label: "25-Year ROI", val: `${roi25yr}%`, color: "text-blue-500", bg: "bg-blue-50" },
              ].map((m) => (
                <div key={m.label} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
                  <div className={`w-9 h-9 rounded-xl ${m.bg} flex items-center justify-center mx-auto mb-2`}>
                    <m.icon className={`w-5 h-5 ${m.color}`} />
                  </div>
                  <p className={`text-2xl font-bold ${m.color}`}>{m.val}</p>
                  <p className="text-gray-500 text-xs mt-1">{m.label}</p>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-[#0a0f1e] font-bold">Net Savings Over 25 Years</h3>
                  <p className="text-gray-400 text-xs">Including loan EMI, inflation, and subsidy</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-0.5 bg-amber-400" />
                    <span className="text-gray-400 text-xs">Annual</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-0.5 bg-emerald-500" />
                    <span className="text-gray-400 text-xs">Net Cumulative</span>
                  </div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={chartData} margin={{ top: 5, right: 5, bottom: 5, left: 10 }}>
                  <defs>
                    <linearGradient id="annualGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="netGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="year" tick={{ fontSize: 10, fill: "#9ca3af" }} tickFormatter={(v) => `Y${v}`} />
                  <YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
                  <Tooltip content={<CustomTooltip />} />
                  <ReferenceLine y={0} stroke="#ef4444" strokeDasharray="4 4" strokeWidth={1.5} />
                  <Area
                    type="monotone"
                    dataKey="annualSavings"
                    stroke="#f59e0b"
                    strokeWidth={1.5}
                    fill="url(#annualGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="netSavings"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    fill="url(#netGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

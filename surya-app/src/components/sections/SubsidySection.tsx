"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  CheckCircle2,
  ArrowRight,
  IndianRupee,
  FileText,
  Sparkles,
  MapPin,
} from "lucide-react";

const stateData: Record<string, {
  central: number;
  state: number;
  maxKw: number;
  income: string;
  docs: string[];
}> = {
  Rajasthan: { central: 78000, state: 15000, maxKw: 10, income: "All categories", docs: ["Aadhaar", "Electricity Bill", "Bank Account", "Ownership Proof"] },
  Gujarat: { central: 94500, state: 20000, maxKw: 10, income: "Up to ₹10L/yr", docs: ["Aadhaar", "Electricity Bill", "Bank Passbook", "Property Tax"] },
  Maharashtra: { central: 65000, state: 18000, maxKw: 8, income: "All categories", docs: ["Aadhaar", "Electricity Bill", "NOC from Society", "PAN Card"] },
  Karnataka: { central: 72000, state: 12000, maxKw: 10, income: "All categories", docs: ["Aadhaar", "Electricity Bill", "Khata Certificate", "Bank Account"] },
  "Tamil Nadu": { central: 68000, state: 10000, maxKw: 10, income: "All categories", docs: ["Aadhaar", "Electricity Bill", "Property Document", "Bank Account"] },
  "Uttar Pradesh": { central: 71000, state: 14000, maxKw: 10, income: "BPL preferred", docs: ["Aadhaar", "Ration Card", "Electricity Bill", "Bank Account"] },
  Punjab: { central: 80000, state: 22000, maxKw: 10, income: "All categories", docs: ["Aadhaar", "Electricity Bill", "Property Document", "Photo"] },
};

const allStates = Object.keys(stateData);

export default function SubsidySection() {
  const [state, setState] = useState("Rajasthan");
  const [systemSize, setSystemSize] = useState(6);
  const [checking, setChecking] = useState(false);
  const [eligible, setEligible] = useState<null | boolean>(null);

  const data = stateData[state] ?? stateData["Rajasthan"];
  const centralPerKw = data.central / 3;
  const centralSubsidy = Math.min(systemSize, data.maxKw) * centralPerKw;
  const totalSubsidy = Math.round(centralSubsidy + data.state);

  const checkEligibility = () => {
    setChecking(true);
    setTimeout(() => {
      setChecking(false);
      setEligible(true);
    }, 1500);
  };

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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-200 bg-blue-50 mb-6">
            <Shield className="w-4 h-4 text-blue-600" />
            <span className="text-blue-700 text-xs font-semibold tracking-wider uppercase">
              AI Subsidy Navigator
            </span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-[#0a0f1e] leading-tight">
            Don&apos;t Leave{" "}
            <span className="text-gold-gradient">₹78,000+</span>
            <br />
            on the Table.
          </h2>
          <p className="mt-4 text-[#0a0f1e]/60 text-lg max-w-2xl mx-auto">
            India&apos;s PM Surya Ghar Muft Bijli Yojana offers generous subsidies —
            but most homeowners miss out due to complex paperwork. SURYA navigates it for you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Subsidy calculator */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#0a0f1e] rounded-3xl p-8 shadow-2xl"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                <Shield className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-white font-bold">Subsidy Calculator</h3>
                <p className="text-white/40 text-sm">PM Surya Ghar Yojana 2025</p>
              </div>
            </div>

            {/* State select */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-white/40" />
                <p className="text-white/60 text-sm font-medium">Your State</p>
              </div>
              <select
                value={state}
                onChange={(e) => { setState(e.target.value); setEligible(null); }}
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                {allStates.map((s) => (
                  <option key={s} value={s} className="bg-[#0a0f1e]">{s}</option>
                ))}
              </select>
            </div>

            {/* System size */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <p className="text-white/60 text-sm font-medium">System Size</p>
                <span className="text-blue-400 font-bold text-lg">{systemSize} kWp</span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                step={0.5}
                value={systemSize}
                onChange={(e) => { setSystemSize(+e.target.value); setEligible(null); }}
                className="w-full"
              />
              <div className="flex justify-between text-white/30 text-xs mt-1">
                <span>1 kWp</span><span>10 kWp (Max)</span>
              </div>
            </div>

            {/* Subsidy breakdown */}
            <div className="bg-white/5 rounded-2xl p-5 mb-6">
              <p className="text-white/50 text-xs uppercase tracking-wider mb-4">Subsidy Estimate</p>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-white/70 text-sm">Central (PM Surya Ghar)</span>
                  <span className="text-blue-400 font-semibold">₹{Math.round(centralSubsidy).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70 text-sm">State Subsidy ({state})</span>
                  <span className="text-purple-400 font-semibold">₹{data.state.toLocaleString()}</span>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex justify-between">
                  <span className="text-white font-bold">Total Subsidy</span>
                  <span className="text-amber-400 text-2xl font-bold">
                    ₹{totalSubsidy.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Check eligibility */}
            <motion.button
              onClick={checkEligibility}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={checking}
              className="w-full py-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-bold rounded-2xl text-base flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {checking ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                  Checking Eligibility...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Check My Eligibility
                </>
              )}
            </motion.button>

            {/* Eligibility result */}
            <AnimatePresence>
              {eligible && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <p className="text-emerald-400 font-semibold text-sm">You are eligible!</p>
                    <p className="text-white/50 text-xs mt-0.5">
                      SURYA will help you apply and track your subsidy end-to-end.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right: Docs & process */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div>
              <h3 className="text-2xl font-bold text-[#0a0f1e] mb-2">
                AI-Guided Application
              </h3>
              <p className="text-[#0a0f1e]/60 text-base leading-relaxed">
                SURYA handles the subsidy paperwork, vendor coordination, DISCOM applications,
                and status tracking — so you can focus on enjoying lower bills.
              </p>
            </div>

            {/* Documents needed */}
            <div className="bg-gray-50 rounded-2xl p-5">
              <p className="text-[#0a0f1e] font-bold text-sm mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-500" />
                Documents Required — {state}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {data.docs.map((doc) => (
                  <div key={doc} className="flex items-center gap-2 bg-white rounded-xl p-2.5 border border-gray-100">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <p className="text-gray-700 text-xs font-medium">{doc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div className="flex flex-col gap-3">
              {[
                { step: "Upload Documents", detail: "Securely upload required docs", time: "Day 1" },
                { step: "AI Validation", detail: "Auto-verify document completeness", time: "Day 1" },
                { step: "DISCOM Submission", detail: "We submit to your electricity board", time: "Day 2" },
                { step: "Inspection", detail: "Technical inspection by DISCOM", time: "Day 7-10" },
                { step: "Subsidy Credit", detail: "Amount credited to bank account", time: "Day 30-45" },
              ].map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-4 p-3 bg-white rounded-xl border border-gray-100 shadow-sm"
                >
                  <div className="w-7 h-7 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-600 font-bold text-xs shrink-0">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-[#0a0f1e] font-semibold text-sm">{step.step}</p>
                    <p className="text-gray-500 text-xs">{step.detail}</p>
                  </div>
                  <span className="text-gray-400 text-xs shrink-0">{step.time}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              className="flex items-center gap-2 px-7 py-4 bg-[#0a0f1e] text-white font-bold rounded-2xl text-base"
            >
              Start Subsidy Application
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

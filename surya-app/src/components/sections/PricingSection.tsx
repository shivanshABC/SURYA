"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Zap, ArrowRight, Star } from "lucide-react";

const homeownerPlan = {
  name: "Free",
  price: "₹0",
  period: "forever",
  desc: "Everything a homeowner needs to go solar confidently.",
  features: [
    "AI solar assessment",
    "Savings & ROI calculator",
    "Subsidy eligibility check",
    "Up to 3 installer quotes",
    "Bill upload & analysis",
    "Financing comparison",
    "Basic monitoring dashboard",
  ],
  cta: "Get Free Assessment",
  highlight: false,
};

const installerPlans = [
  {
    name: "Starter",
    price: "₹4,999",
    period: "per month",
    desc: "For growing solar EPC companies.",
    features: [
      "50 AI proposals/month",
      "CRM with 100 leads",
      "Basic lead scoring",
      "WhatsApp notifications",
      "Quote generation",
      "Email support",
    ],
    cta: "Start Free Trial",
    highlight: false,
    tag: null,
  },
  {
    name: "Growth",
    price: "₹12,999",
    period: "per month",
    desc: "For scaling solar businesses.",
    features: [
      "Unlimited AI proposals",
      "Unlimited CRM leads",
      "Advanced lead scoring",
      "WhatsApp AI automation",
      "Revenue forecasting",
      "Site visit scheduling",
      "Distributor management",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlight: true,
    tag: "Most Popular",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "tailored pricing",
    desc: "For large EPCs and distributors.",
    features: [
      "Everything in Growth",
      "Custom AI proposal engine",
      "Multi-branch management",
      "API access & integrations",
      "Installer analytics suite",
      "Dedicated account manager",
      "Custom SLA & contracts",
      "White-label option",
    ],
    cta: "Contact Sales",
    highlight: false,
    tag: null,
  },
];

export default function PricingSection() {
  const [view, setView] = useState<"homeowners" | "installers">("homeowners");

  return (
    <section id="pricing" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern opacity-30" />
      <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-amber-50 rounded-full blur-3xl opacity-70" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 bg-gray-50 mb-6">
            <Zap className="w-4 h-4 text-amber-500" />
            <span className="text-gray-600 text-xs font-semibold tracking-wider uppercase">
              Pricing
            </span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-[#0a0f1e] leading-tight">
            Simple, Transparent
            <br />
            <span className="text-gold-gradient">Pricing.</span>
          </h2>
          <p className="mt-4 text-[#0a0f1e]/60 text-lg max-w-xl mx-auto">
            Free forever for homeowners. Powerful tools for solar businesses at a price that makes sense.
          </p>
        </motion.div>

        {/* Toggle */}
        <div className="flex justify-center mb-12">
          <div className="flex bg-gray-100 rounded-2xl p-1.5 gap-1">
            <button
              onClick={() => setView("homeowners")}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                view === "homeowners"
                  ? "bg-white text-[#0a0f1e] shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              For Homeowners
            </button>
            <button
              onClick={() => setView("installers")}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                view === "installers"
                  ? "bg-white text-[#0a0f1e] shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              For Solar Businesses
            </button>
          </div>
        </div>

        {/* Plans */}
        {view === "homeowners" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto"
          >
            <div className="bg-[#0a0f1e] rounded-3xl p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-orange-500" />
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-full border border-emerald-500/30">
                    Always Free
                  </span>
                  <h3 className="text-white text-3xl font-bold mt-3">
                    {homeownerPlan.price}
                    <span className="text-white/40 text-base font-normal ml-2">{homeownerPlan.period}</span>
                  </h3>
                  <p className="text-white/60 text-sm mt-1">{homeownerPlan.desc}</p>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                {homeownerPlan.features.map((f) => (
                  <div key={f} className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <p className="text-white/70 text-sm">{f}</p>
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(245,158,11,0.3)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-2xl text-base flex items-center justify-center gap-2"
              >
                {homeownerPlan.cta}
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <p className="text-center text-white/30 text-xs mt-4">
                No credit card required. No hidden fees.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="grid md:grid-cols-3 gap-6"
          >
            {installerPlans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`relative rounded-3xl overflow-hidden ${
                  plan.highlight
                    ? "bg-[#0a0f1e] shadow-2xl scale-[1.02]"
                    : "bg-gray-50 border border-gray-100"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-orange-500" />
                )}
                {plan.tag && (
                  <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 bg-amber-500 text-white text-xs font-bold rounded-full">
                    <Star className="w-3 h-3 fill-white" />
                    {plan.tag}
                  </div>
                )}

                <div className="p-7">
                  <h3 className={`font-bold text-xl mb-1 ${plan.highlight ? "text-white" : "text-[#0a0f1e]"}`}>
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className={`text-3xl font-bold ${plan.highlight ? "text-amber-400" : "text-[#0a0f1e]"}`}>
                      {plan.price}
                    </span>
                    <span className={`text-sm ${plan.highlight ? "text-white/40" : "text-gray-400"}`}>
                      {plan.period}
                    </span>
                  </div>
                  <p className={`text-sm mb-6 ${plan.highlight ? "text-white/60" : "text-gray-500"}`}>
                    {plan.desc}
                  </p>

                  <div className="space-y-3 mb-8">
                    {plan.features.map((f) => (
                      <div key={f} className="flex items-center gap-2.5">
                        <Check className={`w-3.5 h-3.5 shrink-0 ${plan.highlight ? "text-amber-400" : "text-emerald-500"}`} />
                        <p className={`text-sm ${plan.highlight ? "text-white/70" : "text-gray-600"}`}>{f}</p>
                      </div>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-3.5 font-semibold rounded-2xl text-sm flex items-center justify-center gap-2 transition-all ${
                      plan.highlight
                        ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:shadow-lg hover:shadow-amber-500/30"
                        : "bg-[#0a0f1e] text-white hover:bg-[#111827]"
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-4 mt-12">
          {[
            "30-day free trial",
            "No credit card needed",
            "Cancel anytime",
            "MNRE certified workflows",
          ].map((b) => (
            <span key={b} className="flex items-center gap-2 text-gray-500 text-sm">
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

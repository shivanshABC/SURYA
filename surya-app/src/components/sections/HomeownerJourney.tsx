"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  FileUp,
  Brain,
  Ruler,
  CreditCard,
  Wrench,
  Zap,
  BarChart3,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    num: "01",
    icon: FileUp,
    title: "Upload Your Bill",
    desc: "Drop your electricity bill. AI extracts consumption patterns, tariff structure, and your solar opportunity score instantly.",
    detail: "Works with all Indian DISCOMs",
    color: "amber",
  },
  {
    num: "02",
    icon: Brain,
    title: "AI Assessment",
    desc: "SURYA AI analyzes your usage profile, location, roof data, and local policies to generate a precise solar recommendation.",
    detail: "< 60 seconds",
    color: "blue",
  },
  {
    num: "03",
    icon: Ruler,
    title: "Solar Design",
    desc: "Get a detailed system design: panel count, layout, system size, production estimates, and shading analysis.",
    detail: "Site-specific accuracy",
    color: "purple",
  },
  {
    num: "04",
    icon: CreditCard,
    title: "Financing Options",
    desc: "Compare EMI plans, solar loans, and subsidy applications. Find the option that fits your budget.",
    detail: "EMI from ₹0 down",
    color: "emerald",
  },
  {
    num: "05",
    icon: Wrench,
    title: "Installer Matching",
    desc: "Get matched with verified, rated solar installers in your area. Compare quotes, reviews, and warranties.",
    detail: "3 quotes in 24 hours",
    color: "orange",
  },
  {
    num: "06",
    icon: Zap,
    title: "Installation",
    desc: "Your chosen installer handles everything: paperwork, net metering, DISCOM approval, and system commissioning.",
    detail: "5–7 day installation",
    color: "teal",
  },
  {
    num: "07",
    icon: BarChart3,
    title: "Savings Tracking",
    desc: "Monitor real-time production, savings, and carbon reduction. Get alerts and performance insights year-round.",
    detail: "Live dashboard",
    color: "amber",
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string; glow: string }> = {
  amber: { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/30", glow: "shadow-amber-500/20" },
  blue: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/30", glow: "shadow-blue-500/20" },
  purple: { bg: "bg-purple-500/10", text: "text-purple-400", border: "border-purple-500/30", glow: "shadow-purple-500/20" },
  emerald: { bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/30", glow: "shadow-emerald-500/20" },
  orange: { bg: "bg-orange-500/10", text: "text-orange-400", border: "border-orange-500/30", glow: "shadow-orange-500/20" },
  teal: { bg: "bg-teal-500/10", text: "text-teal-400", border: "border-teal-500/30", glow: "shadow-teal-500/20" },
};

export default function HomeownerJourney() {
  return (
    <section id="journey" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern opacity-30" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 bg-gray-50 mb-6">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span className="text-gray-600 text-xs font-semibold tracking-wider uppercase">
              Homeowner Journey
            </span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold text-[#0a0f1e] leading-tight">
            From Electricity Bill{" "}
            <br />
            <span className="text-gold-gradient">to Installation.</span>
          </h2>
          <p className="mt-4 text-[#0a0f1e]/60 text-lg max-w-2xl mx-auto">
            A seamless end-to-end solar journey — designed for India. No confusion, no middlemen, no guesswork.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden lg:block absolute left-1/2 -translate-x-px top-8 bottom-8 w-px bg-gradient-to-b from-amber-500/50 via-blue-500/50 to-teal-500/50" />

          <div className="flex flex-col gap-12 lg:gap-0">
            {steps.map((step, i) => {
              const c = colorMap[step.color] ?? colorMap.amber;
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className={`relative grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                    isLeft ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Content side */}
                  <div className={isLeft ? "lg:text-right lg:pr-12" : "lg:col-start-2 lg:pl-12"}>
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${c.bg} border ${c.border} mb-4`}>
                      <span className={`text-xs font-bold ${c.text}`}>Step {step.num}</span>
                      <span className={`text-xs ${c.text} opacity-70`}>• {step.detail}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-[#0a0f1e] mb-3">{step.title}</h3>
                    <p className="text-[#0a0f1e]/60 text-base leading-relaxed">{step.desc}</p>
                  </div>

                  {/* Center node */}
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 z-10">
                    <div className={`w-14 h-14 rounded-2xl ${c.bg} border-2 ${c.border} flex items-center justify-center shadow-xl ${c.glow}`}>
                      <step.icon className={`w-6 h-6 ${c.text}`} />
                    </div>
                  </div>

                  {/* Empty grid cell for the other side */}
                  {isLeft && <div className="hidden lg:block" />}
                  {!isLeft && <div className="hidden lg:block lg:col-start-1 lg:row-start-1" />}

                  {/* Mobile icon */}
                  <div className={`lg:hidden flex items-center gap-4`}>
                    <div className={`w-12 h-12 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center shrink-0`}>
                      <step.icon className={`w-5 h-5 ${c.text}`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#0a0f1e]">{step.title}</h3>
                      <p className="text-[#0a0f1e]/60 text-sm mt-1 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <motion.a
            href="#calculator"
            whileHover={{ scale: 1.03, boxShadow: "0 20px 40px rgba(245,158,11,0.3)" }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-2xl text-base shadow-lg"
          >
            Start My Solar Journey
            <ArrowRight className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

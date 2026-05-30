"use client";
import { motion } from "framer-motion";
import {
  Bot,
  Users,
  FileText,
  MessageSquare,
  BarChart3,
  Zap,
  TrendingUp,
  Star,
  CheckCircle2,
  ArrowRight,
  Building2,
} from "lucide-react";

const features = [
  { icon: Bot, label: "AI Proposal Engine", desc: "Generate detailed proposals in seconds, not hours" },
  { icon: Users, label: "Smart CRM", desc: "Track every lead from inquiry to installation" },
  { icon: MessageSquare, label: "WhatsApp AI", desc: "Automated follow-ups and customer engagement" },
  { icon: BarChart3, label: "Lead Scoring", desc: "Prioritize high-intent leads with AI scoring" },
  { icon: FileText, label: "Auto Quotations", desc: "Instant, accurate quotes from your product catalog" },
  { icon: TrendingUp, label: "Revenue Forecasts", desc: "Predict revenue pipeline and team targets" },
];

const pipelineLeads = [
  { name: "Rajesh Kumar", location: "Jaipur, RJ", system: "8 kWp", value: "₹3.2L", status: "Site Visit", score: 92 },
  { name: "Meera Patel", location: "Ahmedabad, GJ", system: "5 kWp", value: "₹2.1L", status: "Proposal Sent", score: 78 },
  { name: "Suresh Nair", location: "Kochi, KL", system: "12 kWp", value: "₹5.4L", status: "Negotiating", score: 85 },
  { name: "Ananya Sharma", location: "Delhi, DL", system: "6 kWp", value: "₹2.6L", status: "New Lead", score: 65 },
];

const statusColors: Record<string, string> = {
  "Site Visit": "text-blue-400 bg-blue-500/10 border-blue-500/20",
  "Proposal Sent": "text-amber-400 bg-amber-500/10 border-amber-500/20",
  "Negotiating": "text-purple-400 bg-purple-500/10 border-purple-500/20",
  "New Lead": "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
};

export default function InstallerOS() {
  return (
    <section id="installer" className="py-24 lg:py-32 bg-[#0a0f1e] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/8 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Dashboard mockup */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-24"
          >
            <div className="bg-[#0d1526] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
              {/* Dashboard header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                    <Building2 className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">SunPower EPC</p>
                    <p className="text-white/40 text-xs">Installer Dashboard</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 pulse-gold" />
                  <span className="text-emerald-400 text-xs font-semibold">Live</span>
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-px bg-white/5 m-4 rounded-xl overflow-hidden">
                {[
                  { label: "Active Leads", value: "47", trend: "+12%" },
                  { label: "This Month", value: "₹18L", trend: "+8%" },
                  { label: "Conversion", value: "34%", trend: "+5%" },
                ].map((s) => (
                  <div key={s.label} className="bg-[#0d1526] p-3 text-center">
                    <p className="text-white font-bold text-xl">{s.value}</p>
                    <p className="text-white/40 text-xs">{s.label}</p>
                    <p className="text-emerald-400 text-xs font-semibold">{s.trend}</p>
                  </div>
                ))}
              </div>

              {/* Pipeline */}
              <div className="px-4 pb-4">
                <p className="text-white/50 text-xs uppercase tracking-wider mb-3">Lead Pipeline</p>
                <div className="space-y-2">
                  {pipelineLeads.map((lead, i) => (
                    <motion.div
                      key={lead.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 bg-white/5 hover:bg-white/10 rounded-xl p-3 transition-colors cursor-pointer"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                        {lead.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-white text-xs font-semibold truncate">{lead.name}</p>
                          <p className="text-amber-400 text-xs font-bold shrink-0 ml-2">{lead.value}</p>
                        </div>
                        <div className="flex items-center gap-2 mt-0.5">
                          <p className="text-white/40 text-xs">{lead.location}</p>
                          <span className="text-white/20 text-xs">•</span>
                          <p className="text-white/40 text-xs">{lead.system}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className={`px-2 py-0.5 rounded-full text-xs border ${statusColors[lead.status]}`}>
                          {lead.status}
                        </span>
                        <div className="flex items-center gap-1">
                          <Star className="w-2.5 h-2.5 text-amber-400" />
                          <span className="text-white/50 text-xs">{lead.score}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* AI Proposal button */}
              <div className="px-4 pb-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  className="w-full py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2"
                >
                  <Bot className="w-4 h-4" />
                  Generate AI Proposal
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Right: Copy */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 mb-6">
              <Bot className="w-4 h-4 text-purple-400" />
              <span className="text-purple-400 text-xs font-semibold tracking-wider uppercase">
                Installer Operating System
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              The AI Sales Engineer
              <br />
              <span className="text-gold-gradient">for Solar Companies.</span>
            </h2>
            <p className="text-white/60 text-lg mb-10 leading-relaxed">
              SURYA gives every solar EPC company enterprise-grade AI tools: proposal
              generation, lead scoring, WhatsApp automation, and revenue forecasting —
              without the enterprise price tag.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {features.map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-colors card-lift"
                >
                  <f.icon className="w-5 h-5 text-amber-400 mb-2" />
                  <p className="text-white font-semibold text-sm">{f.label}</p>
                  <p className="text-white/50 text-xs mt-1">{f.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="p-5 bg-gradient-to-br from-amber-500/10 to-orange-500/5 border border-amber-500/20 rounded-2xl mb-8">
              <p className="text-amber-400 text-sm font-semibold mb-2">Average Impact</p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { val: "3×", label: "More leads closed" },
                  { val: "80%", label: "Less proposal time" },
                  { val: "40%", label: "Higher revenue" },
                ].map((m) => (
                  <div key={m.label} className="text-center">
                    <p className="text-white text-2xl font-bold">{m.val}</p>
                    <p className="text-white/50 text-xs mt-0.5">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.03, boxShadow: "0 20px 40px rgba(168,85,247,0.3)" }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-7 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold rounded-2xl text-base"
            >
              Start Free Trial for Installers
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

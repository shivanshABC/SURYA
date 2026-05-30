"use client";
import { motion } from "framer-motion";
import { Sun, ArrowRight, Mail, Phone, MapPin, X, Code2, ExternalLink } from "lucide-react";

const footerLinks = {
  Platform: [
    { label: "Solar Calculator", href: "#calculator" },
    { label: "Bill Analysis", href: "#" },
    { label: "Rooftop Assessment", href: "#" },
    { label: "Financing", href: "#financing" },
    { label: "Subsidy Navigator", href: "#" },
  ],
  "For Businesses": [
    { label: "Installer OS", href: "#installer" },
    { label: "AI Proposal Engine", href: "#" },
    { label: "CRM & Lead Scoring", href: "#" },
    { label: "Distributor Tools", href: "#" },
    { label: "Enterprise", href: "#pricing" },
  ],
  Company: [
    { label: "About SURYA", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Press", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Resources: [
    { label: "Solar Learning Hub", href: "#" },
    { label: "State Subsidies", href: "#" },
    { label: "Installer Directory", href: "#" },
    { label: "API Docs", href: "#" },
    { label: "System Status", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#040810] relative overflow-hidden">
      {/* Top gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />

      {/* CTA Banner */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-4">
              India&apos;s Solar Intelligence Platform
            </p>
            <h2 className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-6">
              The Future of Solar{" "}
              <br />
              <span className="text-gold-gradient">Starts Here.</span>
            </h2>
            <p className="text-white/50 text-lg max-w-xl mx-auto mb-10">
              Join 12,000+ homeowners and 800+ solar businesses already using
              SURYA to accelerate India&apos;s solar transition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="#calculator"
                whileHover={{ scale: 1.03, boxShadow: "0 20px 40px rgba(245,158,11,0.3)" }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-2xl text-base shadow-lg"
              >
                Get Free Solar Assessment
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#installer"
                whileHover={{ scale: 1.03 }}
                className="flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white font-semibold rounded-2xl text-base hover:bg-white/5 transition-colors"
              >
                For Solar Businesses
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-6 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
                <Sun className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-white font-bold text-xl tracking-widest">S.U.R.Y.A</p>
                <p className="text-amber-400/70 text-[9px] tracking-widest uppercase font-medium">
                  Sun Utilization for Reliable Yield Architecture
                </p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              The intelligence layer for India&apos;s solar economy. Plan, finance, install, and optimize solar — powered by AI.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: X, label: "X / Twitter" },
                { Icon: Code2, label: "GitHub" },
                { Icon: ExternalLink, label: "LinkedIn" },
                { Icon: Mail, label: "Email" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            <div className="mt-8 space-y-3">
              {[
                { icon: MapPin, text: "Bangalore, Karnataka, India" },
                { icon: Mail, text: "hello@surya.energy" },
                { icon: Phone, text: "+91 98765 43210" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-white/40 text-xs">
                  <Icon className="w-3.5 h-3.5 text-amber-400/60 shrink-0" />
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <p className="text-white font-semibold text-sm mb-5">{category}</p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/40 hover:text-white/80 text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © 2025 SURYA Solar Intelligence Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((link) => (
              <a key={link} href="#" className="text-white/30 hover:text-white/60 text-xs transition-colors">
                {link}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 pulse-gold" />
            <p className="text-white/30 text-xs">All systems operational</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

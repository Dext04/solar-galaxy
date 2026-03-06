"use client";

import { motion } from "framer-motion";
import { Sun, Battery, Cpu, BarChart3, Shield, Zap } from "lucide-react";

const features = [
  { icon: Sun, title: "Tier-1 Panels", desc: "Premium LG & SunPower panels with 25-year performance warranty." },
  { icon: Battery, title: "Battery Storage", desc: "Tesla Powerwall integration for 24/7 energy independence." },
  { icon: Cpu, title: "Smart Monitoring", desc: "Real-time AI-powered energy monitoring from your phone." },
  { icon: BarChart3, title: "ROI Analytics", desc: "Track your savings and energy production in real-time." },
  { icon: Shield, title: "10-Year Warranty", desc: "Full workmanship warranty plus manufacturer guarantees." },
  { icon: Zap, title: "Rapid Install", desc: "Most systems installed within 2-3 days. Minimal disruption." },
];

export default function Features() {
  return (
    <section className="py-28 px-6 bg-midnight-light/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-cyan text-xs font-semibold tracking-[0.2em] uppercase mb-4">
            Technology
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Next-Gen <span className="text-cyan">Solar</span> Tech
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group bg-white/[0.02] border border-white/[0.04] rounded-xl p-8 hover:border-cyan/20 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-lg bg-cyan/10 flex items-center justify-center mb-5 group-hover:bg-cyan/20 transition-colors">
                <f.icon className="w-6 h-6 text-cyan" />
              </div>
              <h3 className="text-lg font-bold mb-2">{f.title}</h3>
              <p className="text-white/40 text-sm font-light leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Zap, TrendingDown, Leaf, DollarSign } from "lucide-react";

export default function SavingsCalculator() {
  const [billSize, setBillSize] = useState(2);

  const bills = [
    { label: "$200/qtr", savings: "$1,200/yr", payback: "4.5 yrs", co2: "3.2 tonnes" },
    { label: "$400/qtr", savings: "$2,800/yr", payback: "3.8 yrs", co2: "5.8 tonnes" },
    { label: "$600/qtr", savings: "$4,200/yr", payback: "3.2 yrs", co2: "8.4 tonnes" },
    { label: "$800/qtr", savings: "$5,600/yr", payback: "2.9 yrs", co2: "11.2 tonnes" },
    { label: "$1000+/qtr", savings: "$7,000+/yr", payback: "2.5 yrs", co2: "14+ tonnes" },
  ];

  const selected = bills[billSize];

  return (
    <section id="calculator" className="py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-cyan text-xs font-semibold tracking-[0.2em] uppercase mb-4">
            Energy Independence Calculator
          </p>
          <h2 className="text-4xl md:text-5xl font-bold">
            See Your <span className="text-cyan">Savings</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-midnight-light/80 border border-cyan/10 rounded-2xl p-8 md:p-12"
        >
          <p className="text-white/50 text-sm mb-4 text-center">
            Select your quarterly electricity bill:
          </p>

          {/* Slider */}
          <div className="mb-10">
            <input
              type="range"
              min={0}
              max={4}
              value={billSize}
              onChange={(e) => setBillSize(Number(e.target.value))}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan"
            />
            <div className="flex justify-between mt-2">
              {bills.map((b, i) => (
                <span key={i} className={`text-xs ${i === billSize ? "text-cyan font-medium" : "text-white/20"}`}>
                  {b.label}
                </span>
              ))}
            </div>
          </div>

          {/* Results */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: DollarSign, label: "Annual Savings", value: selected.savings, color: "text-green-400" },
              { icon: TrendingDown, label: "Payback Period", value: selected.payback, color: "text-cyan" },
              { icon: Leaf, label: "CO2 Offset/Year", value: selected.co2, color: "text-emerald-400" },
              { icon: Zap, label: "Energy Freedom", value: "Up to 90%", color: "text-yellow-400" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/[0.03] border border-white/[0.05] rounded-xl p-6 text-center"
              >
                <stat.icon className={`w-6 h-6 ${stat.color} mx-auto mb-3`} />
                <div className={`text-2xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
                <p className="text-white/30 text-xs">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

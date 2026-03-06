"use client";

import { motion } from "framer-motion";
import { Sun, Star, ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-midnight via-midnight-light to-midnight" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,242,255,0.06)_0%,_transparent_50%)]" />

      {/* Tech grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,242,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,242,255,0.2) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan/5 rounded-full blur-[100px] float" />
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-cyan/3 rounded-full blur-[80px] float" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cyan/10 border border-cyan/20 mb-8"
        >
          <Sun className="w-8 h-8 text-cyan" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight mb-8"
        >
          The Future of Sydney
          <br />
          is Powered by the{" "}
          <span className="text-cyan">Sun</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex justify-center items-center gap-2 mb-4"
        >
          {[1, 2, 3, 4, 5].map((s) => (
            <Star key={s} className={`w-5 h-5 ${s <= 4 ? "text-cyan fill-cyan" : "text-cyan fill-cyan opacity-60"}`} />
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-white/40 text-lg font-light mb-12 max-w-2xl mx-auto"
        >
          Join <span className="text-cyan font-medium">1,000+</span> homes orbiting the new energy economy
          with a <span className="text-cyan font-medium">4.7-star</span> reliability rating.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#calculator"
            className="neon-glow inline-flex items-center justify-center gap-3 bg-cyan text-midnight font-bold px-10 py-5 rounded-lg text-lg hover:bg-cyan-dark transition-colors"
          >
            Calculate Your Savings
          </a>
          <a
            href="tel:+61XXXXXXXXX"
            className="inline-flex items-center justify-center gap-3 border border-cyan/20 text-cyan font-medium px-10 py-5 rounded-lg hover:bg-cyan/5 transition-colors"
          >
            Free Consultation
          </a>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <ArrowDown className="w-5 h-5 text-cyan/30" />
      </motion.div>
    </section>
  );
}

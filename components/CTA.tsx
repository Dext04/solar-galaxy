"use client";

import { motion } from "framer-motion";
import { Phone, CheckCircle } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-midnight-light to-midnight border border-cyan/15 rounded-2xl p-12 md:p-16 text-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(0,242,255,0.08)_0%,_transparent_50%)]" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Go Solar <span className="text-cyan">Today</span>
            </h2>
            <p className="text-white/30 text-lg mb-8 max-w-lg mx-auto font-light">
              Free site assessment and custom system design for your Sydney home.
            </p>
            <div className="flex flex-wrap justify-center gap-6 mb-10 text-sm text-white/40">
              {["Free Assessment", "$0 Upfront Options", "Gov Rebate Assistance"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-cyan" />
                  {item}
                </div>
              ))}
            </div>
            <a
              href="tel:+61XXXXXXXXX"
              className="neon-glow inline-flex items-center gap-3 bg-cyan text-midnight font-bold text-xl px-12 py-5 rounded-lg hover:bg-cyan-dark transition-colors"
            >
              <Phone className="w-6 h-6" />
              Get Free Quote
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

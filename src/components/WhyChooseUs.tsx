"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Award, TrendingUp } from "lucide-react";

export function WhyChooseUs() {
  const features = [
    {
      icon: <Award className="w-8 h-8 text-[var(--color-accent)]" />,
      title: "Unrivaled Expertise",
      description: "With over two decades in luxury real estate, our agents provide unparalleled market insights."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-[var(--color-accent)]" />,
      title: "Absolute Discretion",
      description: "We handle high-profile transactions with the utmost confidentiality and private precision."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-[var(--color-accent)]" />,
      title: "Global Reach",
      description: "Our portfolio spans the globe, offering access to off-market properties worldwide."
    }
  ];

  return (
    <section id="about" className="py-32 bg-[var(--color-bg-secondary)] border-y border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-20">
        
        <div className="flex-1 w-full lg:w-1/2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative h-[600px] w-full"
          >
            <div className="absolute inset-0 bg-[var(--color-primary)] dark:bg-[var(--color-secondary)] translate-x-4 translate-y-4"></div>
            <div 
              className="absolute inset-0 bg-cover bg-center z-10"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')" }}
            ></div>
          </motion.div>
        </div>

        <div className="flex-1 lg:w-1/2 flex flex-col">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.4em] text-[var(--color-text-secondary)] font-semibold mb-4 block"
          >
            Our Legacy
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-serif text-4xl md:text-5xl text-[var(--color-text-primary)] mb-8"
          >
            A Tradition of Trust & Excellence
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-[var(--color-text-secondary)] font-light leading-relaxed mb-12"
          >
            At Elite Estates, we don't just sell homes; we curate lifestyles. Guided by a steadfast commitment to discretion, integrity, and exceptional service, we connect discerning clients with the world's most extraordinary properties.
          </motion.p>

          <div className="flex flex-col gap-8">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + (idx * 0.1), duration: 0.6 }}
                className="flex items-start gap-6"
              >
                <div className="mt-1">{feature.icon}</div>
                <div>
                  <h4 className="font-serif text-xl font-medium text-[var(--color-text-primary)] mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Send, Phone } from "lucide-react";

export function ContactSection() {
  const whatsappNumber = "+1234567890"; // Placeholder
  const whatsappMessage = encodeURIComponent("Hello Elite Estates, I am interested in exploring your exclusive property portfolio.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section id="contact" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-20">
        
        <div className="flex-1">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.4em] text-[var(--color-text-secondary)] font-semibold mb-4 block"
          >
            Private Inquiries
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-serif text-4xl md:text-5xl text-[var(--color-text-primary)] mb-8 leading-tight"
          >
            Connect With Our <br/> Dedicated Advisors
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-[var(--color-text-secondary)] font-light leading-relaxed mb-12 max-w-lg"
          >
            Whether you are looking to acquire a new legacy property or discreetly list your estate, our experts are at your service.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col gap-6"
          >
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-4 px-8 py-4 bg-[var(--color-primary)] text-[var(--color-bg-secondary)] dark:bg-[var(--color-secondary)] dark:text-[var(--color-primary)] hover:bg-[var(--color-accent)] dark:hover:bg-[var(--color-accent)] dark:hover:text-white transition-all duration-300 w-fit uppercase tracking-widest text-xs font-semibold group"
            >
              <Phone size={18} />
              Chat via WhatsApp
            </a>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 glass bg-[var(--color-bg-secondary)]/50 p-8 md:p-10 border border-[var(--color-border)]"
        >
          <form className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-xs uppercase tracking-widest text-[var(--color-text-secondary)] font-semibold">Full Name</label>
              <input type="text" id="name" className="bg-transparent border-b border-[var(--color-border)] py-3 text-[var(--color-text-primary)] font-serif text-xl outline-none focus:border-[var(--color-primary)] dark:focus:border-[var(--color-secondary)] transition-colors" placeholder="John Doe" />
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-xs uppercase tracking-widest text-[var(--color-text-secondary)] font-semibold">Email Address</label>
              <input type="email" id="email" className="bg-transparent border-b border-[var(--color-border)] py-3 text-[var(--color-text-primary)] font-serif text-xl outline-none focus:border-[var(--color-primary)] dark:focus:border-[var(--color-secondary)] transition-colors" placeholder="john@example.com" />
            </div>

            <div className="flex flex-col gap-2 mt-4">
              <label htmlFor="message" className="text-xs uppercase tracking-widest text-[var(--color-text-secondary)] font-semibold">Inquiry Details</label>
              <textarea id="message" rows={4} className="bg-transparent border-b border-[var(--color-border)] py-3 text-[var(--color-text-primary)] font-serif text-xl outline-none focus:border-[var(--color-primary)] dark:focus:border-[var(--color-secondary)] transition-colors resize-none" placeholder="I am interested in..." />
            </div>

            <button type="button" className="mt-8 flex items-center justify-between px-8 py-4 border border-[var(--color-primary)] text-[var(--color-primary)] dark:border-[var(--color-secondary)] dark:text-[var(--color-secondary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-bg-secondary)] dark:hover:bg-[var(--color-secondary)] dark:hover:text-[var(--color-primary)] transition-all duration-300 uppercase tracking-widest text-xs font-semibold group">
              Submit Inquiry
              <Send size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}

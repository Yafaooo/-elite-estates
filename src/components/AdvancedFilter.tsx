"use client";

import { motion } from "framer-motion";
import { Search, MapPin, DollarSign, Home } from "lucide-react";

export function AdvancedFilter() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative z-20 -mt-16 max-w-5xl mx-auto px-6"
    >
      <div className="glass bg-[var(--color-bg-primary)]/80 dark:bg-[var(--color-bg-secondary)]/80 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
        
        {/* Location Dropdown */}
        <div className="flex-1 w-full flex items-center gap-4 border-b md:border-b-0 md:border-r border-[var(--color-border)] pb-4 md:pb-0 md:pr-6 group cursor-pointer">
          <div className="p-3 bg-[var(--color-bg-secondary)] dark:bg-[var(--color-bg-primary)] rounded-full group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-bg-secondary)] transition-colors">
            <MapPin size={22} className="transition-colors" />
          </div>
          <div className="flex flex-col flex-1">
            <span className="text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)] font-bold mb-1">Location</span>
            <select className="bg-transparent text-[var(--color-text-primary)] font-serif text-lg md:text-xl outline-none appearance-none cursor-pointer w-full">
              <option>Beverly Hills, CA</option>
              <option>Manhattan, NY</option>
              <option>Dubai, UAE</option>
              <option>London, UK</option>
            </select>
          </div>
        </div>

        {/* Property Type */}
        <div className="flex-1 w-full flex items-center gap-4 border-b md:border-b-0 md:border-r border-[var(--color-border)] pb-4 md:pb-0 md:pr-6 md:pl-2 group cursor-pointer">
          <div className="p-3 bg-[var(--color-bg-secondary)] dark:bg-[var(--color-bg-primary)] rounded-full group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-bg-secondary)] transition-colors">
            <Home size={22} className="transition-colors" />
          </div>
          <div className="flex flex-col flex-1">
            <span className="text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)] font-bold mb-1">Property Type</span>
            <select className="bg-transparent text-[var(--color-text-primary)] font-serif text-lg md:text-xl outline-none appearance-none cursor-pointer w-full">
              <option>Luxury Mansion</option>
              <option>Penthouse Suite</option>
              <option>Private Villa</option>
              <option>Estate</option>
            </select>
          </div>
        </div>

        {/* Price Range */}
        <div className="flex-1 w-full flex items-center gap-4 pb-4 md:pb-0 md:pl-2 group cursor-pointer">
          <div className="p-3 bg-[var(--color-bg-secondary)] dark:bg-[var(--color-bg-primary)] rounded-full group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-bg-secondary)] transition-colors">
            <DollarSign size={22} className="transition-colors" />
          </div>
          <div className="flex flex-col flex-1">
            <span className="text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)] font-bold mb-1">Price Range</span>
            <select className="bg-transparent text-[var(--color-text-primary)] font-serif text-lg md:text-xl outline-none appearance-none cursor-pointer w-full">
              <option>$5M - $10M</option>
              <option>$10M - $25M</option>
              <option>$25M - $50M</option>
              <option>$50M+</option>
            </select>
          </div>
        </div>

        {/* Search Button */}
        <button className="w-full md:w-auto mt-2 md:mt-0 p-5 bg-[var(--color-primary)] text-[var(--color-bg-secondary)] dark:bg-[var(--color-secondary)] dark:text-[var(--color-primary)] hover:bg-[var(--color-accent)] dark:hover:bg-[var(--color-accent)] dark:hover:text-white transition-all duration-300 flex items-center justify-center">
          <Search size={24} />
        </button>

      </div>
    </motion.div>
  );
}

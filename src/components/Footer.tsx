"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[var(--color-primary)] dark:bg-[#0A0F1D] text-[var(--color-bg-secondary)] pt-20 pb-10 border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          
          <div className="flex-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm">
                <span className="font-serif text-xl text-[var(--color-primary)] font-bold">E</span>
              </div>
              <span className="font-serif text-2xl font-semibold tracking-wide text-white">
                Elite Estates
              </span>
            </Link>
            <p className="text-white/60 text-sm font-light max-w-sm leading-relaxed">
              Curators of the world's most exceptional properties. Discretion and excellence in every transaction.
            </p>
          </div>

          <div className="flex gap-16">
            <div className="flex flex-col gap-4">
              <span className="text-xs uppercase tracking-widest font-semibold text-white/40 mb-2">Company</span>
              <Link href="#about" className="text-sm text-white/80 hover:text-[var(--color-accent)] transition-colors">About Us</Link>
              <Link href="#properties" className="text-sm text-white/80 hover:text-[var(--color-accent)] transition-colors">Portfolio</Link>
              <Link href="#contact" className="text-sm text-white/80 hover:text-[var(--color-accent)] transition-colors">Contact</Link>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-xs uppercase tracking-widest font-semibold text-white/40 mb-2">Legal</span>
              <a href="#" className="text-sm text-white/80 hover:text-[var(--color-accent)] transition-colors">Privacy Policy</a>
              <a href="#" className="text-sm text-white/80 hover:text-[var(--color-accent)] transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40 tracking-wider">
            &copy; {new Date().getFullYear()} Elite Estates. All rights reserved.
          </p>
          <p className="text-xs text-white/30 tracking-widest font-light text-center md:text-right">
            Crafted with Precision by <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline decoration-white/20 underline-offset-4">Yafao Mabe Lamboe, S.Kom</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

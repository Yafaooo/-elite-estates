"use client";

import { motion } from "framer-motion";
import { Bed, Bath, Square, MapPin } from "lucide-react";

interface Property {
  id: string;
  title: string;
  image: string;
  price: string;
  location: string;
  beds: number;
  baths: number;
  sqft: string;
}

const properties: Property[] = [
  {
    id: "1",
    title: "The Bel Air Estate",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: "$35,000,000",
    location: "Beverly Hills, CA",
    beds: 7,
    baths: 9,
    sqft: "12,500",
  },
  {
    id: "2",
    title: "Manhattan Penthouse",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: "$28,500,000",
    location: "New York City, NY",
    beds: 5,
    baths: 6,
    sqft: "8,200",
  },
  {
    id: "3",
    title: "Palm Jumeirah Villa",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    price: "$42,000,000",
    location: "Dubai, UAE",
    beds: 8,
    baths: 10,
    sqft: "15,000",
  },
];

function PropertyCard({ property, index }: { property: Property; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
      className="group bg-[var(--color-bg-secondary)] border border-[var(--color-border)] overflow-hidden cursor-pointer"
    >
      <div className="relative h-80 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
          style={{ backgroundImage: `url(${property.image})` }}
        />
        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-4 py-2 text-white font-semibold tracking-wider text-sm shadow-lg">
          {property.price}
        </div>
      </div>
      
      <div className="p-8">
        <div className="flex items-center gap-2 text-[var(--color-accent)] mb-3">
          <MapPin size={16} />
          <span className="text-xs uppercase tracking-widest font-semibold">{property.location}</span>
        </div>
        <h3 className="font-serif text-3xl font-medium text-[var(--color-text-primary)] mb-6 group-hover:text-[var(--color-accent)] transition-colors">
          {property.title}
        </h3>
        
        <div className="flex items-center justify-between pt-6 border-t border-[var(--color-border)] text-[var(--color-text-secondary)]">
          <div className="flex items-center gap-2">
            <Bed size={18} />
            <span className="text-sm font-medium">{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-2">
            <Bath size={18} />
            <span className="text-sm font-medium">{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-2">
            <Square size={18} />
            <span className="text-sm font-medium">{property.sqft} SqFt</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function PropertyGrid() {
  return (
    <section id="properties" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="mb-20 text-center flex flex-col items-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-[0.4em] text-[var(--color-text-secondary)] font-semibold mb-4 block"
        >
          Exclusive Portfolio
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="font-serif text-4xl md:text-5xl text-[var(--color-text-primary)]"
        >
          Featured Residences
        </motion.h2>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: "80px" }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="h-[1px] bg-[var(--color-primary)] dark:bg-[var(--color-secondary)] mt-8"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {properties.map((property, index) => (
          <PropertyCard key={property.id} property={property} index={index} />
        ))}
      </div>
      
      <div className="mt-20 text-center">
        <a href="#" className="inline-block border-b border-[var(--color-text-primary)] text-[var(--color-text-primary)] uppercase tracking-widest text-xs font-semibold pb-2 hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors">
          View All Properties
        </a>
      </div>
    </section>
  );
}

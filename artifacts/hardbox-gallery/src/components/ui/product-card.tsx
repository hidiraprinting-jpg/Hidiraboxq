import { motion } from "framer-motion";
import { MessageCircle, CheckCircle2 } from "lucide-react";

export interface ProductProps {
  id: string;
  title: string;
  price: string;
  description: string;
  features: string[];
  imageSrc: string;
  waText: string;
}

export function ProductCard({ title, price, description, features, imageSrc, waText }: ProductProps) {
  const waUrl = `https://wa.me/6283844148293?text=${encodeURIComponent(waText)}`;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative bg-card rounded-2xl border border-white/5 overflow-hidden shadow-xl shadow-black/20 hover:border-primary/30 transition-colors duration-500 flex flex-col h-full"
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/0 via-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={imageSrc}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-80" />
      </div>

      {/* Content Container */}
      <div className="relative p-6 flex flex-col flex-grow z-10 -mt-12">
        <div className="bg-background/80 backdrop-blur-md border border-white/10 rounded-xl p-4 mb-4 shadow-lg flex justify-between items-end">
          <div>
            <h3 className="font-display text-xl font-bold text-foreground mb-1">{title}</h3>
            <p className="text-primary font-semibold tracking-wide">{price}</p>
          </div>
        </div>

        <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
          {description}
        </p>

        <ul className="space-y-2 mb-8">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-foreground/80">
              <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Action Button */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-4 rounded-xl font-semibold bg-gradient-to-r from-primary to-amber-500 text-primary-foreground hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2"
        >
          <MessageCircle className="w-5 h-5" />
          Pesan via WA
        </a>
      </div>
    </motion.div>
  );
}

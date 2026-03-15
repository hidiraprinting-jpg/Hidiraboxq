import { motion } from "framer-motion";
import { Package } from "lucide-react";
import { Link } from "wouter";

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer group">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:bg-primary/20 transition-colors duration-300">
              <Package className="w-5 h-5 text-primary" />
            </div>
            <span className="font-display font-bold text-xl tracking-wide text-foreground">
              Hardbox <span className="text-primary italic font-normal">Premium</span>
            </span>
          </div>

          {/* Nav Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#products" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Koleksi
            </Link>
            <Link href="#about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Tentang Kami
            </Link>
            <a 
              href="https://wa.me/6283844148293?text=Halo,%20saya%20mau%20tanya%20tentang%20Hardbox%20Custom"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20"
            >
              Hubungi Kami
            </a>
          </nav>
        </div>
      </div>
    </motion.header>
  );
}

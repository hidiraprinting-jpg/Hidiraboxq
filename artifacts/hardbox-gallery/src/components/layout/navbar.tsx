import { motion } from "framer-motion";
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
          <div className="flex-shrink-0 flex items-center gap-2.5 cursor-pointer group">
            <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 ring-1 ring-white/10 group-hover:ring-white/25 transition-all duration-300">
              <img
                src={`${import.meta.env.BASE_URL}images/logo-hidirabox.png`}
                alt="Hidirabox"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                draggable={false}
              />
            </div>
            <span className="font-display font-bold text-xl tracking-wide text-foreground">
              Hidirabox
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

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle } from "lucide-react";

export function PromoPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const waUrl =
    "https://wa.me/6283844148293?text=Halo%20Hidirabox%2C%20saya%20mau%20pesan%20Box%20Idul%20Fitri%20%F0%9F%8C%99";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          {/* Popup */}
          <motion.div
            key="popup"
            initial={{ opacity: 0, scale: 0.85, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="relative w-full max-w-md rounded-3xl overflow-hidden shadow-2xl pointer-events-auto"
              style={{ background: "linear-gradient(160deg, #0d3324 0%, #1a5c3a 50%, #0d3324 100%)" }}
            >
              {/* Close button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/30 text-white/80 hover:bg-black/50 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Decorative top border */}
              <div className="h-1 w-full" style={{ background: "linear-gradient(90deg, #b8972a, #f0d060, #b8972a)" }} />

              {/* Image */}
              <div className="relative w-full aspect-video overflow-hidden">
                <img
                  src={`${import.meta.env.BASE_URL}images/promo-idul-fitri.png`}
                  alt="Promo Idul Fitri Hidirabox"
                  className="w-full h-full object-cover"
                />
                {/* Gold overlay gradient at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d3324]/90 via-transparent to-transparent" />

                {/* Badge */}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase"
                  style={{ background: "linear-gradient(90deg, #b8972a, #f0d060)", color: "#0d3324" }}
                >
                  🌙 Promo Idul Fitri
                </div>
              </div>

              {/* Content */}
              <div className="px-6 pt-5 pb-6 text-center">
                {/* Ornamental divider */}
                <div className="flex items-center justify-center gap-2 mb-4">
                  <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, transparent, #b8972a)" }} />
                  <span className="text-lg" style={{ color: "#f0d060" }}>✦</span>
                  <div className="h-px flex-1" style={{ background: "linear-gradient(90deg, #b8972a, transparent)" }} />
                </div>

                <h2 className="text-xl sm:text-2xl font-display font-bold mb-3 leading-snug"
                  style={{ color: "#f0d060" }}
                >
                  Biar Hari Raya Semakin Bermakna!
                </h2>
                <p className="text-sm sm:text-base leading-relaxed mb-6"
                  style={{ color: "rgba(255,255,255,0.85)" }}
                >
                  Promo khusus buat box Idul Fitri — pesan sekarang dan buat momen lebaran jadi lebih istimewa! 🎁
                </p>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl font-bold text-sm sm:text-base transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg"
                  style={{
                    background: "linear-gradient(135deg, #25d366, #1da851)",
                    color: "white",
                    boxShadow: "0 4px 20px rgba(37,211,102,0.35)"
                  }}
                >
                  <MessageCircle className="w-5 h-5" />
                  Pesan Via WhatsApp
                </a>

                <button
                  onClick={() => setIsOpen(false)}
                  className="mt-3 text-xs transition-colors"
                  style={{ color: "rgba(255,255,255,0.45)" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
                >
                  Tutup
                </button>
              </div>

              {/* Decorative bottom border */}
              <div className="h-1 w-full" style={{ background: "linear-gradient(90deg, #b8972a, #f0d060, #b8972a)" }} />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
